"""Stable iBeacon identities for the Companion App and passive HA Bluetooth scanners."""

from __future__ import annotations

from asyncio import TimerHandle
from collections.abc import Callable, Iterable, Mapping
from time import monotonic
from typing import Any
from uuid import UUID

from homeassistant.core import HomeAssistant, callback
import voluptuous as vol

from .schema import validate_ibeacon

# HA may keep old addresses in discovery for minutes after a phone rotates its address.
MAX_AGE = 30


def identity(data: Mapping[int, bytes]) -> str | None:
    """Apple manufacturer data starts after the company identifier. Ignore measured power."""
    raw = data.get(0x004C)
    if not raw or len(raw) != 23 or raw[:2] != b"\x02\x15":
        return None
    return f"{UUID(bytes=bytes(raw[2:18]))}_{int.from_bytes(raw[18:20], 'big')}_{int.from_bytes(raw[20:22], 'big')}"


def _packet_key(report: Any, raw: bytes | None) -> str | None:
    """Raw GAP data belongs to one packet. Scanner dictionaries can span packets."""
    if raw is not None:
        # Use the same decoder as HA's remote scanners. Bluetooth is optional.
        from bluetooth_data_tools import parse_advertisement_data_bytes

        return identity(parse_advertisement_data_bytes(raw)[3]) if raw else None

    # Bleak and parsed-only backends may have no raw bytes. Do not infer
    # which manufacturer transmitted from a merged record or dict order.
    data = report.manufacturer_data
    if len(data) != 1 or getattr(report, "service_data", None) or getattr(report, "service_uuids", None):
        return None
    return identity(data)


def _snapshot(scanner: Any) -> tuple[Mapping[str, float], Mapping[str, bytes | None]]:
    """Read times and raw payloads together, once per receiver per scan."""
    serialize = getattr(scanner, "serialize_discovered_devices", None)
    if callable(serialize):
        saved = serialize()
        return saved.discovered_device_timestamps, getattr(saved, "discovered_device_raw", {})
    return getattr(scanner, "discovered_device_timestamps", {}), {}


# A negative result also has a timestamp. An older cached discovery report
# must not override a newer packet from the same receiver.
_Sample = tuple[float, str | None, int]
_WATCHES = "nextfloor_ibeacon_watches"


class _Watch:
    """Short-lived listener for one candidate address across all scanners."""

    def __init__(self, hass: HomeAssistant, address: str, register: Callable[..., Any]) -> None:
        self.address = address
        self.samples: dict[str, _Sample] = {}
        self.cancel = register(hass, self.receive, address)
        self.expiry: TimerHandle | None = None

    @callback
    def receive(self, packet: Any) -> None:
        if packet.address != self.address:
            return
        previous = self.samples.get(packet.source)
        if not 0 <= packet.time <= monotonic() or (previous and packet.time < previous[0]):
            return
        key = _packet_key(packet, getattr(packet, "raw", None))
        self.samples[packet.source] = (packet.time, key, packet.rssi)

    def close(self) -> None:
        if self.expiry:
            self.expiry.cancel()
        self.cancel()


def clear_watches(hass: HomeAssistant) -> None:
    """Release address subscriptions when the integration unloads."""
    for watch in hass.data.pop(_WATCHES, {}).values():
        watch.close()


def _observe(hass: HomeAssistant, address: str, register: Callable[..., Any]) -> _Watch:
    watches: dict[str, _Watch] = hass.data.setdefault(_WATCHES, {})
    if address not in watches:
        watches[address] = _Watch(hass, address, register)
    watch = watches[address]

    def expire() -> None:
        watches.pop(address).close()

    if watch.expiry:
        watch.expiry.cancel()
    watch.expiry = hass.loop.call_later(MAX_AGE, expire)
    return watch


def _receiver_sample(
    info: Any, connected: Any, source: str, adv: Any, times: Mapping[str, float], payloads: Mapping[str, bytes | None]
) -> _Sample | None:
    """Never borrow a preferred receiver's timestamp or raw data for another scanner."""
    address = info.address
    reports = [r for r in (info, connected) if r is not None and r.source == source and r.address == address]
    if times:
        if (heard := times.get(address)) is None:
            return None
        raw = payloads.get(address)
        if raw is None:
            # Some adapters expose the bytes only in the corresponding HA report.
            raw = next((r.raw for r in reports if r.time == heard and getattr(r, "raw", None) is not None), None)
        return heard, _packet_key(adv, raw), adv.rssi

    # A local adapter may win the connectable lookup even when a passive proxy wins overall.
    newest = max(reports, key=lambda r: r.time, default=None)
    if newest is None:
        return None
    key = _packet_key(newest, getattr(newest, "raw", None))
    if key != identity(adv.manufacturer_data):
        return None
    return newest.time, key, newest.rssi


def _measurements(
    hass: HomeAssistant, infos: Iterable[Any], wanted: str | None = None
) -> dict[tuple[str, str], tuple[float, str, int]]:
    """Newest (time, name, RSSI) per (beacon, receiver), across address changes."""
    from homeassistant.components import bluetooth

    now = monotonic()
    cutoff = now - MAX_AGE
    snapshots: dict[str, tuple[Mapping[str, float], Mapping[str, bytes | None]]] = {}
    latest: dict[tuple[str, str], tuple[float, str, int]] = {}
    register = getattr(bluetooth, "async_register_advertisement_callback", None)
    last = getattr(bluetooth, "async_last_service_info", None)
    for info in infos:
        address = info.address
        # The preferred advertisement may be stale or have no Apple data.
        devices = bluetooth.async_scanner_devices_by_address(hass, address, False)
        candidates = [
            d
            for d in devices
            if (candidate := identity(d.advertisement.manufacturer_data)) and (wanted is None or candidate == wanted)
        ]
        if not candidates:
            continue
        watch = _observe(hass, address, register) if register else None
        connected = last(hass, address, True) if last else None
        for device in candidates:
            scanner, adv = device.scanner, device.advertisement
            source = scanner.source
            if source not in snapshots:
                snapshots[source] = _snapshot(scanner)
            sample = _receiver_sample(info, connected, source, adv, *snapshots[source])
            # Core 2026.10+ delivers even reports suppressed in both histories.
            event = watch.samples.get(source) if watch else None
            if event and (sample is None or event[0] >= sample[0]):
                sample = event
            if sample is None:
                continue
            stamp, key, rssi = sample
            if key is None or (wanted is not None and key != wanted):
                continue
            if not cutoff <= stamp <= now or rssi is None or rssi <= -127:
                continue
            pair = (key, source)
            if pair not in latest or stamp > latest[pair][0]:
                latest[pair] = (stamp, scanner.name, rssi)
    return latest


def choices(hass: HomeAssistant, infos: Iterable[Any]) -> list[dict[str, Any]]:
    """Prefer Companion names, even before the first scanner report. Keep radio-only tags separate."""
    names: dict[str, str] = {}
    for domain in ("device_tracker", "sensor"):
        for state in hass.states.async_all(domain):
            attrs = state.attributes
            value = attrs.get("id")
            if all(field in attrs for field in ("uuid", "major", "minor")):
                value = f"{attrs['uuid']}_{attrs['major']}_{attrs['minor']}"
            elif not isinstance(value, str) or len(value) < 40:
                continue
            try:
                key = validate_ibeacon(value)
            except vol.Invalid:
                continue
            name = attrs.get("friendly_name") or state.entity_id
            if value == attrs.get("id"):
                names[key] = name
            else:
                names.setdefault(key, name)
    signals: dict[str, int] = {}
    for (key, _), (_, _, rssi) in _measurements(hass, infos).items():
        signals[key] = max(rssi, signals.get(key, -127))
    keys = sorted(names.keys() | signals.keys(), key=lambda k: (k not in names, -signals.get(k, -127), k))
    return [{"id": k, "name": names.get(k, "iBeacon"), "rssi": signals.get(k)} for k in keys]


def readings(hass: HomeAssistant, key: str) -> dict[str, tuple[str, float]]:
    """Use each receiver's own RSSI. Prefer the newer address during overlap, never sum duplicates."""
    from homeassistant.components import bluetooth

    infos = bluetooth.async_discovered_service_info(hass, False)
    return {source: (name, float(rssi)) for (_, source), (_, name, rssi) in _measurements(hass, infos, key).items()}
