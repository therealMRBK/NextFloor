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


async def test_mesh_cache_revalidates_current_authenticated_file(
    hass_client, hass_client_no_auth, mesh_dir: Path
) -> None:
    client = await hass_client()
    url = "/api/nextfloor/mesh/own_phone_abc123"
    assert (await client.post(url, data=GLB)).status == HTTPStatus.CREATED

    baseline = await client.get(url)
    assert baseline.status == HTTPStatus.OK
    assert await baseline.read() == GLB
    assert baseline.content_type == "model/gltf-binary"
    etag = baseline.headers["ETag"]
    cache_control = baseline.headers["Cache-Control"]
    assert cache_control == "private, max-age=3600"

    head = await client.head(url)
    assert head.status == HTTPStatus.OK
    assert head.headers["ETag"] == etag
    assert head.headers["Cache-Control"] == cache_control
    assert head.content_type == baseline.content_type
    assert head.content_length == len(GLB)
    assert await head.read() == b""

    for method, validator in (("GET", etag), ("GET", f'"stale", W/{etag}'), ("HEAD", etag), ("HEAD", "*")):
        cached = await client.request(method, url, headers={"If-None-Match": validator})
        assert cached.status == HTTPStatus.NOT_MODIFIED
        assert cached.headers["ETag"] == etag
        assert cached.headers["Cache-Control"] == cache_control
        assert await cached.read() == b""

    literal = await client.get(url, headers={"If-None-Match": '"*"'})
    assert literal.status == HTTPStatus.OK
    assert await literal.read() == GLB

    updated_glb = GLB[:-1] + b"\x01"
    with (mesh_dir / "own_phone_abc123.glb").open("rb") as in_progress:
        assert (await client.post(url, data=updated_glb)).status == HTTPStatus.CREATED
        assert in_progress.read() == GLB
    updated = await client.get(url, headers={"If-None-Match": etag})
    assert updated.status == HTTPStatus.OK
    assert updated.headers["ETag"] != etag
    assert await updated.read() == updated_glb

    anonymous = await hass_client_no_auth()
    for method in ("GET", "HEAD"):
        response = await anonymous.request(method, url, headers={"If-None-Match": updated.headers["ETag"]})
        assert response.status == HTTPStatus.UNAUTHORIZED

    assert (await client.delete(url)).status == HTTPStatus.NO_CONTENT
    for method in ("GET", "HEAD"):
        response = await client.request(method, url, headers={"If-None-Match": "*"})
        assert response.status == HTTPStatus.NOT_FOUND
        if method == "HEAD":
            assert response.content_type == baseline.content_type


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
