"""3D models (binary glTF) you own, kept on your Home Assistant and shown in place of a pack item's simple shape.

NextFloor ships none of them. A pack item names a model with `mesh`; when a file with that id exists in
`<config>/nextfloor_meshes/`, the 3D view draws it, otherwise the item's own parts. Admins upload them (see
docs/models.md); everyone logged in can read them.
"""

from __future__ import annotations

from http import HTTPStatus
import os
from pathlib import Path
import re
from tempfile import TemporaryDirectory

from aiohttp import hdrs, web
from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant

from .const import DOMAIN

MESH_DIR = "nextfloor_meshes"
MAX_BYTES = 12 * 1024 * 1024
_CONTENT_TYPE = "model/gltf-binary"
_ID = re.compile(r"^[a-z0-9_]{1,48}$")
_REGISTERED = f"{DOMAIN}_mesh_view"


def _path(hass: HomeAssistant, mesh_id: str) -> Path | None:
    if not _ID.match(mesh_id):
        return None
    return Path(hass.config.path(MESH_DIR)) / f"{mesh_id}.glb"


class MeshView(HomeAssistantView):
    """Read, upload (admin) or remove (admin) one model."""

    url = "/api/nextfloor/mesh/{mesh_id}"
    name = "api:nextfloor:mesh"
    requires_auth = True

    async def get(self, request: web.Request, mesh_id: str) -> web.Response:
        hass: HomeAssistant = request.app["hass"]
        path = _path(hass, mesh_id)
        if path is None:
            return web.Response(status=HTTPStatus.BAD_REQUEST)
        validators = {tag.value for tag in request.if_none_match or ()}
        wildcard = request.headers.get(hdrs.IF_NONE_MATCH, "").strip() == "*"
        send_body = request.method == hdrs.METH_GET

        def snapshot() -> tuple[str, int, bool, bytes | None] | None:
            if not path.is_file():
                return None
            try:
                # The validator and body describe the same open file during an upload or delete.
                with path.open("rb") as model:
                    stat = os.fstat(model.fileno())
                    etag = f"{stat.st_ino:x}-{stat.st_mtime_ns:x}-{stat.st_size:x}"
                    unchanged = wildcard or etag in validators
                    body = model.read() if send_body and not unchanged else None
                    return etag, stat.st_size, unchanged, body
            except (FileNotFoundError, IsADirectoryError):
                return None

        result = await hass.async_add_executor_job(snapshot)
        if result is None:
            return web.Response(status=HTTPStatus.NOT_FOUND, content_type=None if send_body else _CONTENT_TYPE)
        etag, size, unchanged, body = result
        headers = {"Cache-Control": "private, max-age=3600"}
        if unchanged:
            response = web.Response(status=HTTPStatus.NOT_MODIFIED, headers=headers)
        else:
            if not send_body:
                headers["Content-Length"] = str(size)
            response = web.Response(body=body, content_type=_CONTENT_TYPE, headers=headers)
        response.etag = etag
        return response

    async def head(self, request: web.Request, mesh_id: str) -> web.Response:
        """Check model availability and cache metadata without reading the body."""
        return await self.get(request, mesh_id)

    async def post(self, request: web.Request, mesh_id: str) -> web.Response:
        hass: HomeAssistant = request.app["hass"]
        if not request["hass_user"].is_admin:
            return web.Response(status=HTTPStatus.UNAUTHORIZED)
        path = _path(hass, mesh_id)
        if path is None:
            return web.Response(status=HTTPStatus.BAD_REQUEST)
        data = await request.read()
        if len(data) > MAX_BYTES:
            return web.Response(status=HTTPStatus.REQUEST_ENTITY_TOO_LARGE)
        if data[:4] != b"glTF":
            return web.Response(status=HTTPStatus.BAD_REQUEST, text="not a binary glTF (.glb) file")

        def write() -> None:
            path.parent.mkdir(parents=True, exist_ok=True)
            # Publish the complete model at once so concurrent reads keep a consistent snapshot.
            with TemporaryDirectory(dir=path.parent) as folder:
                temp = Path(folder) / path.name
                temp.write_bytes(data)
                temp.replace(path)

        await hass.async_add_executor_job(write)
        return web.Response(status=HTTPStatus.CREATED)

    async def delete(self, request: web.Request, mesh_id: str) -> web.Response:
        hass: HomeAssistant = request.app["hass"]
        if not request["hass_user"].is_admin:
            return web.Response(status=HTTPStatus.UNAUTHORIZED)
        path = _path(hass, mesh_id)
        if path is None:
            return web.Response(status=HTTPStatus.BAD_REQUEST)
        await hass.async_add_executor_job(lambda: path.unlink(missing_ok=True))
        return web.Response(status=HTTPStatus.NO_CONTENT)


class MeshListView(HomeAssistantView):
    """The ids of every model on this Home Assistant, for the picker of an own 3D model (#144)."""

    url = "/api/nextfloor/meshes"
    name = "api:nextfloor:meshes"
    requires_auth = True

    async def get(self, request: web.Request) -> web.Response:
        hass: HomeAssistant = request.app["hass"]
        folder = Path(hass.config.path(MESH_DIR))

        def ids() -> list[str]:
            if not folder.is_dir():
                return []
            return sorted(p.stem for p in folder.glob("*.glb") if p.is_file() and _ID.match(p.stem))

        return self.json({"meshes": await hass.async_add_executor_job(ids)})


def async_register_mesh_view(hass: HomeAssistant) -> None:
    """Register the model endpoints once."""
    if hass.data.get(_REGISTERED):
        return
    hass.data[_REGISTERED] = True
    hass.http.register_view(MeshView())
    hass.http.register_view(MeshListView())
