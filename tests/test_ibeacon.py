"""Companion App identifiers, address rotation and independent scanner readings."""

from time import monotonic
from types import SimpleNamespace
from unittest.mock import patch
from uuid import UUID

import pytest
import voluptuous as vol

from custom_components.nextfloor import ble, ibeacon
from custom_components.nextfloor.schema import BLE_TAG_SCHEMA, validate_ibeacon

UUID_TEXT = "12345678-1234-4abc-8123-123456789abc"
KEY = f"{UUID_TEXT}_100_40004"
DATA = {76: b"\x02\x15" + UUID(UUID_TEXT).bytes + bytes.fromhex("00649c44c5")}
TAG = {"id": "test", "name": "Phone", "ibeacon": KEY}


def test_identity_and_validation():
    assert ibeacon.identity(DATA) == KEY
    assert ibeacon.identity({76: DATA[76][:-1]}) is None
    assert ibeacon.identity({76: b"\x03" + DATA[76][1:]}) is None
    assert ibeacon.identity({42: DATA[76]}) is None
    assert BLE_TAG_SCHEMA({**TAG, "ibeacon": KEY.upper()})["ibeacon"] == KEY
    assert validate_ibeacon(f"{UUID_TEXT}_0_65535") == f"{UUID_TEXT}_0_65535"
    for bad in [None, "", UUID_TEXT, f"{UUID_TEXT}_1_65536", f"{UUID_TEXT}_-1_0"]:
        with pytest.raises(vol.Invalid):
            BLE_TAG_SCHEMA({**TAG, "ibeacon": bad})
    with pytest.raises(vol.Invalid):
        BLE_TAG_SCHEMA({**TAG, "address": "00:11:22:33:44:55"})


def report(address, age=0, data=DATA, source="local"):
    return SimpleNamespace(
        address=address, source=source, time=monotonic() - age, manufacturer_data=data, rssi=-60, name=address
    )


def receiver(source, rssi, data=DATA):
    return SimpleNamespace(
        scanner=SimpleNamespace(source=source, name=source),
        advertisement=SimpleNamespace(rssi=rssi, manufacturer_data=data),
    )


async def test_rotation_and_stale_reports(hass):
    bluetooth = SimpleNamespace()
    hass.config.components.add("bluetooth")
    infos = [report("old", 8), report("new"), report("expired", 90), report("other", data={})]
    devices = {
        "old": [receiver("a", -40), receiver("b", -59)],
        "new": [receiver("a", -70), receiver("c", -63), receiver("d", -127), receiver("e", -45, {})],
    }
    for rows in devices.values():
        for row in rows:
            row.scanner.discovered_device_timestamps = {i.address: i.time for i in infos}
    devices["expired"] = [receiver("local", -45)]
    devices["other"] = []
    with (
        patch("homeassistant.components.bluetooth", bluetooth, create=True),
        patch.object(bluetooth, "async_discovered_service_info", return_value=infos, create=True),
        patch.object(
            bluetooth, "async_scanner_devices_by_address", side_effect=lambda h, a, c: devices[a], create=True
        ),
    ):
        assert ble.scan(hass, TAG) == (None, {"a": ("a", -70), "b": ("b", -59), "c": ("c", -63)})
        infos[:] = [report("expired", 90)]
        assert ble.scan(hass, TAG) == (None, {})


async def test_names_and_deduplication(hass):
    bluetooth = SimpleNamespace(async_scanner_devices_by_address=lambda *_: [receiver("local", -60)])
    with patch("homeassistant.components.bluetooth", bluetooth, create=True):
        hass.states.async_set("device_tracker.phone", "home", {"uuid": UUID_TEXT, "major": 100, "minor": 40004})
        assert ibeacon.choices(hass, [])[0]["rssi"] is None
        hass.states.async_set("sensor.phone", "Transmitting", {"id": KEY, "friendly_name": "My Phone"})
        assert ibeacon.choices(hass, [report("a"), report("b")]) == [{"id": KEY, "name": "My Phone", "rssi": -60}]


async def test_proxy_freshness_is_per_receiver(hass):
    now = monotonic()
    times = {"a": {"old": now - 2, "new": now - 10}, "b": {"new": now - 60}}
    devices = {"old": [receiver("a", -63)], "new": [receiver("a", -45), receiver("b", -40)]}
    for rows in devices.values():
        for row in rows:
            row.scanner.serialize_discovered_devices = lambda s=row.scanner.source: SimpleNamespace(
                discovered_device_timestamps=times[s]
            )
    bluetooth = SimpleNamespace(
        async_discovered_service_info=lambda *_: [report("new"), report("old", 2)],
        async_scanner_devices_by_address=lambda h, a, c: devices[a],
    )
    with patch("homeassistant.components.bluetooth", bluetooth, create=True):
        assert ibeacon.readings(hass, KEY) == {"a": ("a", -63)}
        times["a"]["new"] = now
        assert ibeacon.readings(hass, KEY) == {"a": ("a", -45)}
        times["a"].clear()
        assert ibeacon.readings(hass, KEY) == {}


async def test_existing_mac_and_private_tracker_follow_the_original_scan_path(hass):
    first, second = "AA:BB:CC:DD:EE:FF", "11:22:33:44:55:66"
    tracker = "device_tracker.phone"
    with patch.object(ble, "scanner_readings", return_value={"a": ("Hall", -50)}) as read:
        assert ble.scan(hass, {"address": first.lower()}) == (first, read.return_value)
        for address in (first, second):
            hass.states.async_set(tracker, "home", {"current_address": address.lower()})
            assert ble.scan(hass, {"entity": tracker}) == (address, read.return_value)
            read.assert_called_with(hass, address)
        hass.states.async_set(tracker, "not_home", {})
        assert ble.scan(hass, {"entity": tracker}) == (None, {})
        assert read.call_count == 3


async def test_local_scanner_with_empty_inherited_snapshot(hass):
    info = report("phone")
    local = receiver("local", -60)
    other = receiver("other", -35)
    for row in (local, other):
        row.scanner.discovered_device_timestamps = {}
        row.scanner.serialize_discovered_devices = lambda: SimpleNamespace(discovered_device_timestamps={})
    bluetooth = SimpleNamespace(
        async_discovered_service_info=lambda *_: [info],
        async_scanner_devices_by_address=lambda *_: [local, other],
    )
    with patch("homeassistant.components.bluetooth", bluetooth, create=True):
        # Only the reporting adapter can use the discovery timestamp.
        assert ibeacon.readings(hass, KEY) == {"local": ("local", -60)}
        info.time -= 40
        assert ibeacon.readings(hass, KEY) == {}


async def test_stale_preferred_address_does_not_hide_fresh_proxy(hass):
    info = report("phone", 40, source="strong")
    info.rssi = -40
    strong = receiver("strong", -40)
    weak = receiver("weak", -82)
    strong.scanner.discovered_device_timestamps = {"phone": info.time}
    weak.scanner.discovered_device_timestamps = {"phone": monotonic()}
    bluetooth = SimpleNamespace(
        async_discovered_service_info=lambda *_: [info],
        async_scanner_devices_by_address=lambda *_: [strong, weak],
    )
    with patch("homeassistant.components.bluetooth", bluetooth, create=True):
        assert ibeacon.readings(hass, KEY) == {"weak": ("weak", -82)}
        assert ibeacon.choices(hass, [info]) == [{"id": KEY, "name": "iBeacon", "rssi": -82}]
        weak.scanner.discovered_device_timestamps["phone"] -= 40
        assert ibeacon.readings(hass, KEY) == {}
        assert ibeacon.choices(hass, [info]) == []


@pytest.mark.parametrize("preferred_data", [DATA, {}, {76: DATA[76][:-3] + bytes.fromhex("0001c5")}])
async def test_weaker_local_scanner_uses_its_own_identity_and_connectable_report(hass, preferred_data):
    info = report("phone", data=preferred_data, source="proxy")
    info.rssi = -40
    local = report("phone")
    local.rssi = -82
    adapter = receiver("local", -82)
    adapter.scanner.discovered_device_timestamps = {}
    proxy = receiver("proxy", -40, preferred_data)
    proxy.scanner.discovered_device_timestamps = {"phone": info.time}
    bluetooth = SimpleNamespace(
        async_discovered_service_info=lambda *_: [info],
        async_last_service_info=lambda h, address, connectable: local if connectable else info,
        async_scanner_devices_by_address=lambda *_: [proxy, adapter],
    )
    with patch("homeassistant.components.bluetooth", bluetooth, create=True):
        expected = {"proxy": ("proxy", -40)} if preferred_data == DATA else {}
        assert ibeacon.readings(hass, KEY) == {**expected, "local": ("local", -82)}
        choices = {row["id"]: row["rssi"] for row in ibeacon.choices(hass, [info])}
        assert choices[KEY] == (-40 if expected else -82)
        if preferred_data and not expected:
            assert choices[f"{UUID_TEXT}_100_1"] == -40
        local.time -= 40
        assert ibeacon.readings(hass, KEY) == expected
        local.time = monotonic()
        local.manufacturer_data = {}
        assert ibeacon.readings(hass, KEY) == expected


async def test_undated_adapter_waits_for_own_packet_and_releases_listener(hass):
    info = report("phone", data={}, source="proxy")
    callbacks = {}

    def register(host, receive, address):
        assert address not in callbacks
        callbacks[address] = receive
        return lambda: callbacks.pop(address)

    bluetooth = SimpleNamespace(
        async_discovered_service_info=lambda *_: [info],
        async_last_service_info=lambda *_: info,
        async_scanner_devices_by_address=lambda *_: [receiver("local", -82)],
        async_register_advertisement_callback=register,
    )
    with patch("homeassistant.components.bluetooth", bluetooth, create=True):
        try:
            assert ibeacon.readings(hass, KEY) == {}
            receive = callbacks["phone"]
            receive(report("different"))
            receive(report("phone", source="proxy"))
            assert ibeacon.readings(hass, KEY) == {}
            packet = report("phone")
            packet.rssi = -83
            receive(packet)
            receive(report("phone", 9))
            assert ibeacon.readings(hass, KEY) == {"local": ("local", -83)}
            with patch.object(ibeacon, "monotonic", return_value=packet.time + 31):
                assert ibeacon.readings(hass, KEY) == {}
            receive(report("phone", data={}))
            assert ibeacon.readings(hass, KEY) == {}
        finally:
            ibeacon.clear_watches(hass)
        assert not callbacks


async def test_address_listener_expires_after_polling_stops(hass):
    info = report("phone")
    active = {}

    def register(host, receive, address):
        active[address] = receive
        return lambda: active.pop(address)

    bluetooth = SimpleNamespace(
        async_discovered_service_info=lambda *_: [info],
        async_scanner_devices_by_address=lambda *_: [receiver("other", -82)],
        async_register_advertisement_callback=register,
    )
    with (
        patch("homeassistant.components.bluetooth", bluetooth, create=True),
        patch.object(hass.loop, "call_later") as later,
    ):
        assert ibeacon.readings(hass, KEY) == {}
        assert "phone" in active
        seconds, expire = later.call_args.args
        assert seconds == ibeacon.MAX_AGE
        expire()
        assert not active
        ibeacon.clear_watches(hass)


RAW = bytes.fromhex("0201061aff4c00") + DATA[76]
OTHER = bytes.fromhex("04ff060001")


@pytest.mark.parametrize("modern", [False, True])
@pytest.mark.parametrize("age, payload", [(0, DATA), (40, DATA), (0, {})])
async def test_connectable_proxy_wins_both_histories(hass, modern, age, payload):
    """Undated local data needs an independent report even when the proxy is unusable."""
    preferred = report("phone", age, payload, "proxy")
    preferred.rssi = -40
    proxy = receiver("proxy", -40, payload)
    proxy.scanner.discovered_device_timestamps = {"phone": preferred.time}
    local = receiver("local", -82)
    local.scanner.discovered_device_timestamps = {}
    callbacks = {}

    def register(host, receive, address):
        callbacks[address] = receive
        return lambda: callbacks.pop(address)

    api = SimpleNamespace(
        async_discovered_service_info=lambda *_: [preferred],
        async_last_service_info=lambda *_: preferred,
        async_scanner_devices_by_address=lambda *_: [proxy, local],
    )
    if modern:
        api.async_register_advertisement_callback = register

    def check(expected):
        assert ibeacon.readings(hass, KEY) == {s: (s, r) for s, r in expected.items()}
        assert {b["id"]: b["rssi"] for b in ibeacon.choices(hass, [preferred])} == (
            {KEY: max(expected.values())} if expected else {}
        )

    with patch("homeassistant.components.bluetooth", api, create=True):
        try:
            expected = {"proxy": -40} if payload and age == 0 else {}
            check(expected)
            if modern:
                packet = report("phone")
                packet.rssi = -82
                callbacks["phone"](packet)
                expected["local"] = -82
            check(expected)
        finally:
            ibeacon.clear_watches(hass)
        assert not callbacks


@pytest.mark.parametrize("modern", [False, True])
@pytest.mark.parametrize("raw", [OTHER, b"", RAW[:-1], bytes.fromhex("0416aafe01"), None, RAW])
async def test_expired_apple_data_cannot_inherit_another_packets_rssi(hass, modern, raw):
    info = report("phone", 40, source="proxy")
    row = receiver("proxy", -70)
    snapshot = SimpleNamespace(discovered_device_timestamps={"phone": info.time}, discovered_device_raw={"phone": RAW})
    row.scanner.serialize_discovered_devices = lambda: snapshot
    row.scanner.discovered_device_timestamps = snapshot.discovered_device_timestamps
    handlers = {}

    def register(host, receive, address):
        handlers[address] = receive
        return lambda: handlers.pop(address)

    api = SimpleNamespace(
        async_discovered_service_info=lambda *_: [info],
        async_scanner_devices_by_address=lambda *_: [row],
        async_register_advertisement_callback=register if modern else None,
    )
    with patch("homeassistant.components.bluetooth", api, create=True):
        try:
            assert ibeacon.readings(hass, KEY) == {}
            info.time = snapshot.discovered_device_timestamps["phone"] = monotonic()
            info.raw = snapshot.discovered_device_raw["phone"] = raw
            info.manufacturer_data = row.advertisement.manufacturer_data = {**DATA, 6: b"x"}
            info.rssi = row.advertisement.rssi = -51
            if modern:
                handlers["phone"](info)
            assert ibeacon.readings(hass, KEY) == ({"proxy": ("proxy", -51)} if raw == RAW else {})
            assert [b["rssi"] for b in ibeacon.choices(hass, [info])] == ([-51] if raw == RAW else [])
        finally:
            ibeacon.clear_watches(hass)


async def test_callback_raw_overrides_merged_identity_and_blocks_older_history(hass):
    info = report("phone", 2)
    row = receiver("local", -60)
    handlers = {}

    def register(host, receive, address):
        handlers[address] = receive
        return lambda: handlers.pop(address)

    api = SimpleNamespace(
        async_discovered_service_info=lambda *_: [info],
        async_scanner_devices_by_address=lambda *_: [row],
        async_register_advertisement_callback=register,
    )
    with patch("homeassistant.components.bluetooth", api, create=True):
        try:
            assert ibeacon.readings(hass, KEY)
            packet = report("phone", 1)
            packet.raw = OTHER
            handlers["phone"](packet)
            handlers["phone"](info)
            assert ibeacon.readings(hass, KEY) == {}
            assert not ibeacon.choices(hass, [info])
            packet.time = monotonic()
            packet.raw = RAW
            packet.rssi = -66
            handlers["phone"](packet)
            assert ibeacon.readings(hass, KEY) == {"local": ("local", -66)}
        finally:
            ibeacon.clear_watches(hass)


@pytest.mark.parametrize("age, valid", [(30, True), (30.001, False), (-5, False)])
async def test_packet_time_boundary_and_receiver_isolation(hass, age, valid):
    info = report("phone", data={}, source="other")
    info.raw = OTHER
    info.time = 100 - age
    row = receiver("local", -80)
    row.scanner.discovered_device_timestamps = {"phone": info.time}
    api = SimpleNamespace(
        async_discovered_service_info=lambda *_: [info],
        async_scanner_devices_by_address=lambda *_: [row],
    )
    with (
        patch("homeassistant.components.bluetooth", api, create=True),
        patch.object(ibeacon, "monotonic", return_value=100),
    ):
        assert bool(ibeacon.readings(hass, KEY)) == valid
        info.source = "local"
        assert not ibeacon.readings(hass, KEY)


@pytest.mark.parametrize("field", ["service_data", "service_uuids"])
async def test_ambiguous_decoded_updates_without_raw_bytes(hass, field):
    row = receiver("proxy", -51)
    row.scanner.discovered_device_timestamps = {"phone": monotonic()}
    setattr(row.advertisement, field, {"other": b"x"} if field == "service_data" else ["other"])
    api = SimpleNamespace(
        async_discovered_service_info=lambda *_: [report("phone")],
        async_scanner_devices_by_address=lambda *_: [row],
    )
    with patch("homeassistant.components.bluetooth", api, create=True):
        assert not ibeacon.readings(hass, KEY)
