"""Websocket commands used by the panel, the card and the editor."""

from __future__ import annotations

import copy
import time
from typing import Any

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.loader import async_get_integration
from homeassistant.util import dt as dt_util
import voluptuous as vol

from . import ble
from .const import DOMAIN, SIGNAL_ANNOUNCE, SIGNAL_BUILDING_UPDATED
from .notes import mark_note_done
from .packs import MAX_PACK_SIZE, PackError, parse_pack, validate_payload
from .schema import BUILDING_SCHEMA, IMAGE_DATA, validate_ibeacon
from .storage import NextFloorData, complete

_IMAGE_ID = vol.All(str, vol.Length(min=1, max=64), vol.Match(r"^[A-Za-z0-9_\-.]+$"))


@callback
def async_register_commands(hass: HomeAssistant) -> None:
    """Register all websocket commands."""
    for command in (
        ws_get_building,
        ws_save_building,
        ws_note_done,
        ws_subscribe_building,
        ws_subscribe_announcements,
        ws_get_image,
        ws_set_image,
        ws_delete_image,
        ws_history_list,
        ws_history_snapshot,
        ws_history_restore,
        ws_history_get,
        ws_history_delete,
        ws_packs_list,
        ws_packs_import,
        ws_packs_remove,
        ws_backup_export,
        ws_backup_import,
        ws_ble_devices,
        ws_ble_scan,
    ):
        websocket_api.async_register_command(hass, command)


def _data(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict) -> NextFloorData | None:
    data: NextFloorData | None = hass.data.get(DOMAIN)
    if data is None:
        connection.send_error(msg["id"], "not_loaded", "NextFloor is not set up")
    return data


@websocket_api.websocket_command({vol.Required("type"): "nextfloor/building/get"})
@websocket_api.async_response
async def ws_get_building(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Return the building, its revision and the running integration version.

    The frontend compares the version with its own: after an update the new frontend files are served
    at once, but the backend (and its validation) only changes with a restart.
    """
    if (data := _data(hass, connection, msg)) is None:
        return
    integration = await async_get_integration(hass, DOMAIN)
    connection.send_result(
        msg["id"], {"building": data.building, "revision": data.revision, "version": str(integration.version)}
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "nextfloor/building/save",
        vol.Required("building"): BUILDING_SCHEMA,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save_building(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Replace the building."""
    if (data := _data(hass, connection, msg)) is None:
        return
    async with data.save_lock:
        revision = await data.async_save_building(msg["building"])
    connection.send_result(msg["id"], {"revision": revision})


@websocket_api.websocket_command(
    {vol.Required("type"): "nextfloor/note/done", vol.Required("note_id"): vol.All(str, vol.Length(min=1, max=64))}
)
@websocket_api.async_response
async def ws_note_done(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Mark a note as done; any user may, it changes nothing but the note's own due day (#113)."""
    if (data := _data(hass, connection, msg)) is None:
        return
    # the copy is taken, changed and saved under the lock, so a save of someone else in between is not overwritten
    async with data.save_lock:
        building = copy.deepcopy(data.building)
        result = mark_note_done(building, msg["note_id"], dt_util.now().date())
        if result is None:
            connection.send_error(msg["id"], "not_found", "No such note")
            return
        await data.async_save_building(building)
    connection.send_result(msg["id"], result)


@websocket_api.websocket_command({vol.Required("type"): "nextfloor/building/subscribe"})
@callback
def ws_subscribe_building(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Send the new revision whenever the building changes."""

    @callback
    def forward(revision: int) -> None:
        connection.send_message(websocket_api.event_message(msg["id"], {"revision": revision}))

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(hass, SIGNAL_BUILDING_UPDATED, forward)
    connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): "nextfloor/announcements/subscribe"})
@callback
def ws_subscribe_announcements(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Send every announcement to the screen (any user: wall tablets often sign in as one without admin rights)."""

    @callback
    def forward(payload: dict[str, Any]) -> None:
        connection.send_message(websocket_api.event_message(msg["id"], payload))

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(hass, SIGNAL_ANNOUNCE, forward)
    connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): "nextfloor/image/get", vol.Required("image_id"): _IMAGE_ID})
@callback
def ws_get_image(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Return a background image as data URL."""
    if (data := _data(hass, connection, msg)) is None:
        return
    image = data.get_image(msg["image_id"])
    if image is None:
        connection.send_error(msg["id"], "not_found", "Image not found")
        return
    connection.send_result(msg["id"], {"data": image})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "nextfloor/image/set",
        vol.Required("image_id"): _IMAGE_ID,
        vol.Required("data"): IMAGE_DATA,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_set_image(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Store a background image."""
    if (data := _data(hass, connection, msg)) is None:
        return
    await data.async_set_image(msg["image_id"], msg["data"])
    connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): "nextfloor/image/delete", vol.Required("image_id"): _IMAGE_ID})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_delete_image(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Remove a background image."""
    if (data := _data(hass, connection, msg)) is None:
        return
    await data.async_delete_image(msg["image_id"])
    connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): "nextfloor/history/list"})
@websocket_api.require_admin
@callback
def ws_history_list(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """List the restore points (newest first)."""
    if (data := _data(hass, connection, msg)) is None:
        return
    connection.send_result(msg["id"], {"snapshots": data.history()})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "nextfloor/history/snapshot",
        vol.Optional("name"): vol.All(str, vol.Strip, vol.Length(max=60)),
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_history_snapshot(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Keep the current building as a restore point (e.g. before an import), or as a named version."""
    if (data := _data(hass, connection, msg)) is None:
        return
    snapshot_id = await data.async_snapshot(msg.get("name") or None)
    connection.send_result(msg["id"], {"id": snapshot_id})


@websocket_api.websocket_command(
    {vol.Required("type"): "nextfloor/history/get", vol.Required("snapshot_id"): _IMAGE_ID}
)
@websocket_api.require_admin
@callback
def ws_history_get(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """The building of a restore point, to compare it with the plan."""
    if (data := _data(hass, connection, msg)) is None:
        return
    building = data.snapshot(msg["snapshot_id"])
    if building is None:
        connection.send_error(msg["id"], "not_found", "Restore point not found")
        return
    connection.send_result(msg["id"], {"building": complete(building)})


@websocket_api.websocket_command(
    {vol.Required("type"): "nextfloor/history/delete", vol.Required("snapshot_id"): _IMAGE_ID}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_history_delete(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Remove a restore point (a version that is no longer needed)."""
    if (data := _data(hass, connection, msg)) is None:
        return
    if not await data.async_delete_snapshot(msg["snapshot_id"]):
        connection.send_error(msg["id"], "not_found", "Restore point not found")
        return
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {vol.Required("type"): "nextfloor/history/restore", vol.Required("snapshot_id"): _IMAGE_ID}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_history_restore(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Go back to a restore point; the current state becomes a restore point itself."""
    if (data := _data(hass, connection, msg)) is None:
        return
    building = data.snapshot(msg["snapshot_id"])
    if building is None:
        connection.send_error(msg["id"], "not_found", "Restore point not found")
        return
    await data.async_snapshot()
    revision = await data.async_save_building(complete(building))
    connection.send_result(msg["id"], {"revision": revision})


@websocket_api.websocket_command({vol.Required("type"): "nextfloor/packs/list"})
@callback
def ws_packs_list(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Return the built-in and the imported furniture packs (every user needs them to see the furniture)."""
    if (data := _data(hass, connection, msg)) is None:
        return
    connection.send_result(msg["id"], {"packs": data.all_packs})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "nextfloor/packs/import",
        vol.Required("pack"): vol.All(str, vol.Length(max=MAX_PACK_SIZE)),
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_packs_import(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Check a pack file's content, then keep it."""
    if (data := _data(hass, connection, msg)) is None:
        return
    try:
        payload = parse_pack(msg["pack"])
    except PackError as err:
        connection.send_error(msg["id"], err.code, err.detail or err.code)
        return
    if any(p["id"] == payload["id"] for p in data.builtin_packs):
        connection.send_error(msg["id"], "builtin", "a pack that comes with NextFloor has this id")
        return
    await data.async_add_pack(payload)
    connection.send_result(
        msg["id"],
        {
            "id": payload["id"],
            "name": payload["name"],
            "publisher": payload["publisher"],
            "items": len(payload["items"]),
        },
    )


@websocket_api.websocket_command(
    {vol.Required("type"): "nextfloor/packs/remove", vol.Required("pack_id"): vol.All(str, vol.Length(max=64))}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_packs_remove(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Remove an imported pack."""
    if (data := _data(hass, connection, msg)) is None:
        return
    if not await data.async_remove_pack(msg["pack_id"]):
        connection.send_error(msg["id"], "not_found", "Pack not found")
        return
    connection.send_result(msg["id"])


# ---------------------------------------------------------------------------- backup

BACKUP_FORMAT = "nextfloor-backup"


@websocket_api.websocket_command({vol.Required("type"): "nextfloor/backup/export"})
@websocket_api.require_admin
@callback
def ws_backup_export(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """The plan and the packs for a backup file (the frontend adds the images one by one)."""
    if (data := _data(hass, connection, msg)) is None:
        return
    connection.send_result(
        msg["id"], {"format": BACKUP_FORMAT, "version": 1, "building": data.building, "packs": data.packs}
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "nextfloor/backup/import",
        vol.Required("building"): dict,
        vol.Optional("packs", default=[]): [dict],
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_backup_import(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Replace the plan and the imported packs from a backup. Packs are checked again; ones that do not
    pass (or that come with NextFloor anyway) are reported as skipped. The state before becomes a restore point."""
    if (data := _data(hass, connection, msg)) is None:
        return
    try:
        building = BUILDING_SCHEMA(msg["building"])
    except vol.Invalid as err:
        connection.send_error(msg["id"], "invalid_format", str(err))
        return
    builtin = {p["id"] for p in data.builtin_packs}
    packs: list[dict[str, Any]] = []
    skipped: list[dict[str, str]] = []
    for entry in msg["packs"]:
        name = str(entry.get("id") or "?")
        if name in builtin:
            continue
        # backups of older versions kept the pack as signed ("source"); the content is the same
        content = entry.get("source") if isinstance(entry.get("source"), dict) else entry
        content = {k: v for k, v in content.items() if k not in ("imported_at", "source", "builtin")}
        try:
            clean = validate_payload(content)
        except PackError as err:
            skipped.append({"id": name, "reason": err.code})
            continue
        packs.append({**clean, "imported_at": time.time()})
    revision = await data.async_restore(complete(building), packs)
    connection.send_result(
        msg["id"],
        {
            "revision": revision,
            "building": data.building,
            "packs": len(packs),
            "skipped": skipped,
        },
    )


@websocket_api.websocket_command({vol.Required("type"): "nextfloor/ble/devices"})
@websocket_api.require_admin
@callback
def ws_ble_devices(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """The Bluetooth scanners Home Assistant has and the devices they hear, for choosing a tag in the editor."""
    connection.send_result(msg["id"], ble.discovered(hass))


@websocket_api.websocket_command(
    {
        vol.Required("type"): "nextfloor/ble/scan",
        vol.Exclusive("ibeacon", "tag"): validate_ibeacon,
        vol.Exclusive("address", "tag"): vol.All(str, vol.Match(r"^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$")),
        vol.Exclusive("entity", "tag"): vol.All(str, vol.Match(r"^device_tracker\.[a-z0-9_]+$")),
    }
)
@websocket_api.require_admin
@callback
def ws_ble_scan(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """What every scanner hears of a tag right now (the editor polls this while you walk through a room)."""
    address, readings = ble.scan(hass, msg)
    connection.send_result(
        msg["id"],
        {
            "address": address,
            "available": ble.available(hass),
            "readings": {src: {"name": name, "rssi": rssi} for src, (name, rssi) in readings.items()},
        },
    )
