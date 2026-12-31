"""Stable iBeacon identities for the Companion App and passive HA Bluetooth scanners."""

from __future__ import annotations

from collections.abc import Iterable, Mapping
from time import monotonic
from typing import Any
from uuid import UUID

from homeassistant.core import HomeAssistant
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


def _timestamps(scanner: Any) -> Mapping[str, float]:
    """Read the public timestamp map once per scanner, including older snapshot-only proxies."""
    times = getattr(scanner, "discovered_device_timestamps", None)
    if times is not None:
        return times
    snapshot = getattr(scanner, "serialize_discovered_devices", None)
    return snapshot().discovered_device_timestamps if callable(snapshot) else {}


def _measurements(
    hass: HomeAssistant, infos: Iterable[Any], wanted: str | None = None
) -> dict[tuple[str, str], tuple[float, str, int]]:
    """Newest (time, name, RSSI) per (beacon, receiver), across address changes."""
    from homeassistant.components import bluetooth

    cutoff = monotonic() - MAX_AGE
    timestamps: dict[str, Mapping[str, float]] = {}
    latest: dict[tuple[str, str], tuple[float, str, int]] = {}
    for info in infos:
        # Discovery selects a preferred signal. A weaker receiver may have heard it more recently.
        key = identity(info.manufacturer_data)
        if key is None or (wanted is not None and key != wanted):
            continue
        for device in bluetooth.async_scanner_devices_by_address(hass, info.address, False):
            adv = device.advertisement
            if adv.rssi is None or adv.rssi <= -127 or identity(adv.manufacturer_data) != key:
                continue
            scanner = device.scanner
            source = scanner.source
            if source not in timestamps:
                timestamps[source] = _timestamps(scanner)
            times = timestamps[source]
            heard = times.get(info.address)
            # Local Bleak scanners can inherit an empty map. Discovery only dates its own source.
            if not times and source == info.source:
                heard = info.time
            if heard is None or heard < cutoff:
                continue
            pair = (key, source)
            if pair not in latest or heard > latest[pair][0]:
                latest[pair] = (heard, scanner.name, adv.rssi)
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
