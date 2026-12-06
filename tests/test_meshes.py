"""Own 3D models: the list of uploaded files and the safety of their ids (#144)."""

from __future__ import annotations

from http import HTTPStatus
from pathlib import Path
import shutil

from homeassistant.core import HomeAssistant
from homeassistant.setup import async_setup_component
import pytest

from custom_components.nextfloor.meshes import MESH_DIR, async_register_mesh_view

GLB = b"glTF" + b"\x02\x00\x00\x00" + b"\x00" * 12


@pytest.fixture
async def mesh_dir(hass: HomeAssistant):
    await async_setup_component(hass, "http", {})
    async_register_mesh_view(hass)
    path = Path(hass.config.path(MESH_DIR))
    yield path
    shutil.rmtree(path, ignore_errors=True)


async def test_list_is_empty_without_the_folder(hass: HomeAssistant, hass_client, mesh_dir: Path) -> None:
    client = await hass_client()
    resp = await client.get("/api/nextfloor/meshes")
    assert resp.status == HTTPStatus.OK
    assert await resp.json() == {"meshes": []}


async def test_list_names_only_valid_model_files(hass: HomeAssistant, hass_client, mesh_dir: Path) -> None:
    mesh_dir.mkdir(parents=True)
    for name in ["own_phone_abc123.glb", "tesla_model_y.glb", "Bad.glb", "notes.txt", "own_x.glb.bak"]:
        (mesh_dir / name).write_bytes(GLB)
    (mesh_dir / "folder.glb").mkdir()
    client = await hass_client()
    resp = await client.get("/api/nextfloor/meshes")
    assert await resp.json() == {"meshes": ["own_phone_abc123", "tesla_model_y"]}


async def test_upload_then_listed_and_read(hass: HomeAssistant, hass_client, mesh_dir: Path) -> None:
    client = await hass_client()
    assert (await client.post("/api/nextfloor/mesh/own_phone_abc123", data=GLB)).status == HTTPStatus.CREATED
    assert (await (await client.get("/api/nextfloor/meshes")).json())["meshes"] == ["own_phone_abc123"]
    resp = await client.get("/api/nextfloor/mesh/own_phone_abc123")
    assert resp.status == HTTPStatus.OK
    assert await resp.read() == GLB


@pytest.mark.parametrize("bad", ["..%2Fsecrets", "Own_Phone", "a.b", "x" * 49, "own-phone"])
async def test_odd_ids_never_reach_the_disk(hass: HomeAssistant, hass_client, mesh_dir: Path, bad: str) -> None:
    client = await hass_client()
    for method in ("get", "post", "delete"):
        resp = await getattr(client, method)(f"/api/nextfloor/mesh/{bad}", data=GLB if method == "post" else None)
        assert resp.status in (HTTPStatus.BAD_REQUEST, HTTPStatus.NOT_FOUND), (method, bad)
    assert not mesh_dir.exists() or not any(mesh_dir.iterdir())


async def test_only_admins_upload(
    hass: HomeAssistant, hass_client, hass_read_only_access_token, mesh_dir: Path
) -> None:
    client = await hass_client(hass_read_only_access_token)
    assert (await client.post("/api/nextfloor/mesh/own_phone_abc123", data=GLB)).status == HTTPStatus.UNAUTHORIZED
    # everyone logged in may read the list
    assert (await client.get("/api/nextfloor/meshes")).status == HTTPStatus.OK
    assert not mesh_dir.exists()
