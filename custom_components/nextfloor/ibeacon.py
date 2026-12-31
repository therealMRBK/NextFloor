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


def recent(infos: Iterable[Any]) -> Iterable[tuple[str, Any]]:
    """Only live advertisements, including those from non-connectable proxies."""
    cutoff = monotonic() - MAX_AGE
    for info in infos:
        if info.time >= cutoff and (key := identity(info.manufacturer_data)):
            yield key, info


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
    for key, info in recent(infos):
        if info.rssi > -127:
            signals[key] = max(info.rssi, signals.get(key, -127))
    keys = sorted(names.keys() | signals.keys(), key=lambda k: (k not in names, -signals.get(k, -127), k))
    return [{"id": k, "name": names.get(k, "iBeacon"), "rssi": signals.get(k)} for k in keys]


def readings(hass: HomeAssistant, key: str) -> dict[str, tuple[str, float]]:
    """Use each receiver's own RSSI. Prefer the newer address during overlap, never sum duplicates."""
    from homeassistant.components import bluetooth

    found: dict[str, tuple[str, float]] = {}
    cutoff = monotonic() - MAX_AGE
    latest: dict[str, float] = {}
    timestamps: dict[str, Mapping[str, float]] = {}
    matches = [i for k, i in recent(bluetooth.async_discovered_service_info(hass, False)) if k == key]
    for info in matches:
        for device in bluetooth.async_scanner_devices_by_address(hass, info.address, False):
            adv = device.advertisement
            if adv.rssi is None or adv.rssi <= -127 or identity(adv.manufacturer_data) != key:
                continue
            scanner = device.scanner
            source = scanner.source
            # A fresh packet on one proxy must not revive another proxy's cached RSSI.
            # Remote scanners expose a snapshot. Local scanners may only have the HA address time.
            snapshot = getattr(scanner, "serialize_discovered_devices", None)
            if source not in timestamps and callable(snapshot):
                timestamps[source] = snapshot().discovered_device_timestamps
            heard = timestamps[source].get(info.address) if source in timestamps else info.time
            if heard is None or heard < cutoff or heard <= latest.get(source, 0):
                continue
            latest[source] = heard
            found[source] = (scanner.name, float(adv.rssi))
    return found
