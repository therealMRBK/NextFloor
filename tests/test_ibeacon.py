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


def report(address, age=0, data=DATA):
    return SimpleNamespace(address=address, time=monotonic() - age, manufacturer_data=data, rssi=-60, name=address)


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
