"""Schema details: start views of the house, a floor and a room (#206, #282), the map, sub-meters, plugins."""

import pytest
import voluptuous as vol

from custom_components.nextfloor.schema import (
    ENERGY_SCHEMA,
    FURNITURE_SCHEMA,
    MAP_SCHEMA,
    OPENING_SCHEMA,
    PLACEMENT_SCHEMA,
    PLUGIN_SCHEMA,
    ROOM_SCHEMA,
    SETTINGS_SCHEMA,
    START_VIEW_SCHEMA,
    image_ids,
)

ROOM = {"id": "r1", "name": "Bad", "area_id": None, "points": [[0, 0], [2, 0], [2, 2]], "floor_material": "tiles"}


def test_start_view_keeps_its_target() -> None:
    view = START_VIEW_SCHEMA({"theta": 1, "phi": 0.8, "radius": 9, "target": {"x": 1, "y": 0.5, "z": -2}})
    assert view["target"] == {"x": 1.0, "y": 0.5, "z": -2.0}


def test_start_view_without_target() -> None:
    assert "target" not in START_VIEW_SCHEMA({"theta": 1, "phi": 0.8, "radius": 9})


def test_room_start_view() -> None:
    assert ROOM_SCHEMA(ROOM)["start_view"] is None
    view = {"theta": 0.5, "phi": 0.9, "radius": 4, "target": {"x": 1, "y": 0.3, "z": 1}}
    room = ROOM_SCHEMA({**ROOM, "start_view": view})
    assert room["start_view"]["radius"] == 4.0


def test_floor_heating_with_several_circuits() -> None:
    """A large room with one thermostat per heating circuit; a room with one keeps floor_heating alone, as before."""
    one = ROOM_SCHEMA({**ROOM, "floor_heating": "climate.living_a"})
    assert one["floor_heating"] == "climate.living_a"
    assert "floor_heating_more" not in one
    more = ["climate.living_b", "valve.living_c"]
    room = ROOM_SCHEMA({**ROOM, "floor_heating": "climate.living_a", "floor_heating_more": more})
    assert room["floor_heating_more"] == more
    assert ROOM_SCHEMA({**ROOM, "floor_heating_more": None})["floor_heating_more"] is None
    with pytest.raises(vol.Invalid):
        ROOM_SCHEMA({**ROOM, "floor_heating_more": [f"climate.c{i}" for i in range(13)]})
    with pytest.raises(vol.Invalid):
        ROOM_SCHEMA({**ROOM, "floor_heating_more": "climate.living_b"})


def test_map_defaults_and_limits() -> None:
    result = MAP_SCHEMA({"on": True, "lat": 50.1, "lon": 8.6})
    assert (result["zoom"], result["opacity"], result["url"]) == (18, 0.5, None)
    for bad in ({"lat": 99}, {"zoom": 25}, {"url": "http://tiles.example/{z}/{x}/{y}.png"}):
        with pytest.raises(vol.Invalid):
            MAP_SCHEMA({"on": True, "lat": 50.1, "lon": 8.6, **bad})


def test_sub_meter_fields_are_optional() -> None:
    meter = {"id": "m2", "type": "meter", "x": 1, "z": 1, "rotation": 0, "w": 0.5, "d": 0.2, "h": 0.8, "variant": None}
    plain = FURNITURE_SCHEMA(meter)
    assert not {"parent_meter", "meter_invert", "meter_floors"} & plain.keys()
    sub = FURNITURE_SCHEMA({**meter, "parent_meter": "m1", "meter_invert": True, "meter_floors": ["og", "dg"]})
    assert (sub["parent_meter"], sub["meter_invert"], sub["meter_floors"]) == ("m1", True, ["og", "dg"])
    with pytest.raises(vol.Invalid):
        FURNITURE_SCHEMA({**meter, "meter_floors": "og"})


def test_advanced_energy_mode_is_optional() -> None:
    assert "advanced" not in ENERGY_SCHEMA({})
    assert ENERGY_SCHEMA({"advanced": True})["advanced"] is True
    assert "show_unmetered" not in ENERGY_SCHEMA({"advanced": True})
    assert ENERGY_SCHEMA({"show_unmetered": True})["show_unmetered"] is True
    with pytest.raises(vol.Invalid):
        ENERGY_SCHEMA({"advanced": "yes"})


def test_flow_min_w_is_optional_and_bounded() -> None:
    assert "flow_min_w" not in ENERGY_SCHEMA({})
    for value in (0, 0.5, 15, 1_000_000):
        assert ENERGY_SCHEMA({"flow_min_w": value})["flow_min_w"] == value
    for invalid in (-1, 1_000_001, "bad"):
        with pytest.raises(vol.Invalid):
            ENERGY_SCHEMA({"flow_min_w": invalid})


def test_energy_routes() -> None:
    assert "routes" not in ENERGY_SCHEMA({})
    route = {"key": "solar:f1", "points": [{"floor_id": "eg", "x": 1, "z": 2}, {"floor_id": "kg", "x": 1, "z": 2}]}
    result = ENERGY_SCHEMA({"routes": [route, {**route, "key": "grid", "cable": True}]})
    assert result["routes"][0]["points"][1] == {"floor_id": "kg", "x": 1.0, "z": 2.0}
    assert result["routes"][1]["cable"] is True
    for bad in ({**route, "points": [{"floor_id": "eg", "x": 1}]}, {**route, "points": [route["points"][0]] * 31}):
        with pytest.raises(vol.Invalid):
            ENERGY_SCHEMA({"routes": [bad]})


SETTINGS = {"wall_exterior": 0.3, "wall_interior": 0.1, "grid": 0.1, "roof": {}}


def test_plugin_urls() -> None:
    for url in ("/local/nf/glow.js", "/hacsfiles/nf-post/post.mjs", "https://example.org/p.js?v=2"):
        assert PLUGIN_SCHEMA({"url": url, "enabled": True})["url"] == url
    for url in ("http://example.org/p.js", "/config/secrets.js", "javascript:alert(1)", "/local/readme.txt"):
        with pytest.raises(vol.Invalid):
            PLUGIN_SCHEMA({"url": url, "enabled": True})
    with pytest.raises(vol.Invalid):
        PLUGIN_SCHEMA({"url": "/local/a.js", "enabled": True, "code": "alert(1)"})


def test_plugins_are_optional_and_limited() -> None:
    assert "plugins" not in SETTINGS_SCHEMA(SETTINGS)
    many = [{"url": f"/local/p{i}.js", "enabled": True} for i in range(21)]
    with pytest.raises(vol.Invalid):
        SETTINGS_SCHEMA({**SETTINGS, "plugins": many})
    assert len(SETTINGS_SCHEMA({**SETTINGS, "plugins": many[:20]})["plugins"]) == 20


def test_furniture_screen_sources() -> None:
    item = {"id": "f", "type": "desk", "x": 1, "z": 1, "rotation": 0, "w": 1, "d": 1, "h": 1, "variant": None}
    assert FURNITURE_SCHEMA(item)["screen_device"] is None
    assert "screen_sources" not in FURNITURE_SCHEMA(item)
    linked = FURNITURE_SCHEMA({**item, "screen_device": "media_player.x", "screen_sources": ["binary_sensor.a"]})
    assert linked["screen_sources"] == ["binary_sensor.a"]
    with pytest.raises(vol.Invalid):
        FURNITURE_SCHEMA({**item, "screen_sources": ["binary_sensor.a"] * 5})


def test_furniture_robot_map_camera() -> None:
    item = {"id": "f", "type": "robot_vacuum", "x": 1, "z": 1, "rotation": 0, "w": 1, "d": 1, "h": 1, "variant": None}
    assert FURNITURE_SCHEMA(item)["map_camera"] is None
    assert FURNITURE_SCHEMA({**item, "map_camera": "camera.map"})["map_camera"] == "camera.map"
    assert FURNITURE_SCHEMA(item)["map_dock"] is None
    assert FURNITURE_SCHEMA({**item, "map_dock": [5120, 3300]})["map_dock"] == [5120.0, 3300.0]
    with pytest.raises(vol.Invalid):
        FURNITURE_SCHEMA({**item, "map_dock": [1]})
    assert FURNITURE_SCHEMA(item)["vacuum_map"] is None
    cal = {"a": [1, 1], "ga": [0, 0], "b": [3, 1], "gb": [100, 0]}
    assert FURNITURE_SCHEMA({**item, "vacuum_map": cal})["vacuum_map"]["gb"] == [100, 0]


def test_furniture_tap_action() -> None:
    item = {"id": "f1", "type": "table", "x": 1, "z": 1, "rotation": 0, "w": 0.5, "d": 0.5, "h": 0.8, "variant": None}
    assert FURNITURE_SCHEMA(item)["tap"] is None
    tap = FURNITURE_SCHEMA({**item, "tap": {"action": "more_info", "target": "sensor.pills"}})["tap"]
    assert tap == {"action": "more_info", "target": "sensor.pills", "data": None}
    popup = {"action": "fire_dom_event", "data": {"browser_mod": {"service": "browser_mod.popup"}}}
    assert FURNITURE_SCHEMA({**item, "tap": popup})["tap"]["data"] == popup["data"]
    with pytest.raises(vol.Invalid):
        FURNITURE_SCHEMA({**item, "tap": {"action": "explode"}})


def test_furniture_double_tap_and_hold_actions() -> None:
    item = {"id": "f1", "type": "table", "x": 1, "z": 1, "rotation": 0, "w": 0.5, "d": 0.5, "h": 0.8, "variant": None}
    out = FURNITURE_SCHEMA(item)
    assert out["double_tap"] is None
    assert out["hold"] is None
    out = FURNITURE_SCHEMA({**item, "double_tap": {"action": "toggle"}, "hold": {"action": "none"}})
    assert out["double_tap"] == {"action": "toggle", "target": None, "data": None}
    assert out["hold"]["action"] == "none"
    with pytest.raises(vol.Invalid):
        FURNITURE_SCHEMA({**item, "hold": {"action": "explode"}})


def test_light_presets_are_optional_and_checked() -> None:
    assert "light_presets" not in SETTINGS_SCHEMA(SETTINGS)
    good = [{"id": "a", "color": "#ff8000"}, {"id": "b", "kelvin": 3000}, {"id": "c", "effect": "Fire"}]
    assert SETTINGS_SCHEMA({**SETTINGS, "light_presets": good})["light_presets"] == good
    # an effect without a name yet can be saved, the room panel leaves it out
    assert SETTINGS_SCHEMA({**SETTINGS, "light_presets": [{"id": "a", "effect": ""}]})["light_presets"]
    for bad in (
        {"id": "a", "color": "red"},
        {"id": "a", "kelvin": 900},
        {"id": "a", "effect": "x" * 256},
        {"kelvin": 3000},
        {"id": "a"},
        {"id": "a", "color": "#ff8000", "kelvin": 3000},
        {"id": "a", "kelvin": 3000, "effect": "Fire"},
    ):
        with pytest.raises(vol.Invalid):
            SETTINGS_SCHEMA({**SETTINGS, "light_presets": [bad]})
    with pytest.raises(vol.Invalid):
        SETTINGS_SCHEMA({**SETTINGS, "light_presets": [{"id": str(i), "kelvin": 3000} for i in range(21)]})


def test_placement_plugin_settings() -> None:
    placed = {"entity_id": "camera.hall", "x": 1, "z": 2, "y": None}
    assert PLACEMENT_SCHEMA(placed)["plugin"] is None
    data = {"cameras": {"fov": 90, "dome": False, "detect": "person"}}
    assert PLACEMENT_SCHEMA({**placed, "plugin": data})["plugin"] == data
    with pytest.raises(vol.Invalid):
        PLACEMENT_SCHEMA({**placed, "plugin": {"cameras": {"bad key": 1}}})
    with pytest.raises(vol.Invalid):
        PLACEMENT_SCHEMA({**placed, "plugin": {"cameras": {"nested": {"a": 1}}}})


def test_lamp_light_colour_is_optional_and_limited() -> None:
    placed = {"entity_id": "light.a", "x": 1, "z": 2, "y": None}
    item = {"id": "f", "type": "lamp", "x": 1, "z": 1, "rotation": 0, "w": 1, "d": 1, "h": 1, "variant": None}
    assert PLACEMENT_SCHEMA(placed)["light_kelvin"] is None
    assert FURNITURE_SCHEMA(item)["light_kelvin"] is None
    assert PLACEMENT_SCHEMA({**placed, "light_kelvin": 6000})["light_kelvin"] == 6000
    assert FURNITURE_SCHEMA({**item, "light_kelvin": 2700})["light_kelvin"] == 2700
    for bad in (1500, 9000):
        with pytest.raises(vol.Invalid):
            PLACEMENT_SCHEMA({**placed, "light_kelvin": bad})
        with pytest.raises(vol.Invalid):
            FURNITURE_SCHEMA({**item, "light_kelvin": bad})


STAIRS = {"id": "s1", "type": "stairs", "x": 1, "z": 2, "rotation": 0, "w": 2.2, "d": 2.8, "h": 2.8, "variant": None}


def test_shaped_stair_round_trips() -> None:
    stair = {
        "shape": "l",
        "turn": "left",
        "build": "mono",
        "risers": False,
        "steps": 15,
        "run_width": 1.0,
        "down": False,
        "rail": "both",
    }
    assert FURNITURE_SCHEMA({**STAIRS, "stair": stair})["stair"] == stair
    assert "stair" not in FURNITURE_SCHEMA(STAIRS)


def test_every_stair_shape_of_the_editor_is_accepted() -> None:
    for shape in ("straight", "quarter", "l", "half", "u", "spiral", "three_quarter"):
        assert FURNITURE_SCHEMA({**STAIRS, "stair": {"shape": shape}})["stair"]["shape"] == shape


def test_shaped_stair_rejects_unknown_shapes() -> None:
    for bad in ({"shape": "zigzag"}, {"steps": 99}, {"rail": "middle"}, {"build": "rope"}, {"opening": "wide"}):
        with pytest.raises(vol.Invalid):
            FURNITURE_SCHEMA({**STAIRS, "stair": bad})


FURN = {"id": "f1", "type": "plant", "x": 0, "z": 0, "rotation": 0, "w": 1, "d": 1, "h": 1, "variant": None}


def test_furniture_show_when() -> None:
    assert "show_when" not in FURNITURE_SCHEMA(FURN)
    cond = {"entity": "input_boolean.xmas", "state": "on, home", "invert": True}
    assert FURNITURE_SCHEMA({**FURN, "show_when": cond})["show_when"] == cond
    assert FURNITURE_SCHEMA({**FURN, "show_when": None})["show_when"] is None
    with pytest.raises(vol.Invalid):
        FURNITURE_SCHEMA({**FURN, "show_when": {"state": "on"}})


def test_picture_frames() -> None:
    frame = FURNITURE_SCHEMA({**FURN, "picture": "image:img_7", "picture_border": 12, "picture_fit": "contain"})
    assert frame["picture_border"] == 12.0
    with pytest.raises(vol.Invalid):
        FURNITURE_SCHEMA({**FURN, "picture_fit": "stretch"})
    floors = [{"background": None, "furniture": [frame, {**FURN, "id": "f2", "picture": "/local/a.jpg"}]}]
    assert image_ids({"floors": floors}) == {"img_7"}


def test_opening_blinds() -> None:
    base = {
        "id": "o1",
        "room_id": "r1",
        "edge": 0,
        "offset": 1,
        "width": 1.2,
        "type": "window",
        "sill": 0.9,
        "height": 1.3,
    }
    base.update(
        {"hinge": "left", "leaves": 1, "swing": "in", "contact2": None, "cover": None, "contact": None, "tilt": None}
    )
    o = OPENING_SCHEMA({**base, "cover2": "cover.right", "blind": "venetian", "my_position": 40})
    assert (o["cover2"], o["blind"], o["my_position"]) == ("cover.right", "venetian", 40)
    with pytest.raises(vol.Invalid):
        OPENING_SCHEMA({**base, "blind": "curtain"})


def test_a_glass_pane_over_several_edges_and_its_pane_count() -> None:
    """A glass wall can say how many panes it has, and a pane over several edges names its pieces."""
    base = {
        "id": "o1",
        "room_id": "r1",
        "edge": 0,
        "offset": 0.5,
        "width": 1.0,
        "type": "window",
        "sill": 0,
        "height": 2.4,
    }
    plain = OPENING_SCHEMA(base)
    assert plain["panes"] is None and plain["front"] is None
    one = OPENING_SCHEMA({**base, "panes": 0})
    assert one["panes"] == 0
    front = OPENING_SCHEMA({**base, "panes": 0, "front": "front_ab"})
    assert front["front"] == "front_ab"
    for bad in ({"panes": 41}, {"panes": -1}, {"front": "x" * 65}):
        with pytest.raises(vol.Invalid):
            OPENING_SCHEMA({**base, **bad})


def test_leaf_layout_of_doors_and_windows() -> None:
    """Panes per leaf, a transom bar and unequal leaves are optional and default to the old look (#271)."""
    base = {
        "id": "o1",
        "room_id": "r1",
        "edge": 0,
        "offset": 0.5,
        "width": 1.2,
        "type": "window",
        "sill": 0.9,
        "height": 1.3,
    }
    plain = OPENING_SCHEMA(base)
    assert plain["rows"] is None and plain["transom"] is None and plain["split"] is None
    got = OPENING_SCHEMA({**base, "leaves": 2, "rows": 3, "transom": 0.7, "split": 0.6})
    assert (got["rows"], got["transom"], got["split"]) == (3, 0.7, 0.6)
    for bad in ({"rows": 0}, {"rows": 9}, {"transom": 0.05}, {"transom": 1}, {"split": 0.1}, {"split": 0.9}):
        with pytest.raises(vol.Invalid):
            OPENING_SCHEMA({**base, **bad})


def test_triangle_window_is_optional() -> None:
    """A triangular window and the place of its tip default to the rectangle (#219)."""
    base = {
        "id": "o1",
        "room_id": "r1",
        "edge": 0,
        "offset": 0.5,
        "width": 1.2,
        "type": "window",
        "sill": 0.9,
        "height": 1.3,
    }
    plain = OPENING_SCHEMA(base)
    assert plain["shape"] is None and plain["apex"] is None
    got = OPENING_SCHEMA({**base, "shape": "triangle", "apex": 0})
    assert (got["shape"], got["apex"]) == ("triangle", 0)
    for bad in ({"shape": "round"}, {"apex": -0.1}, {"apex": 1.1}):
        with pytest.raises(vol.Invalid):
            OPENING_SCHEMA({**base, **bad})


def test_pin_offsets() -> None:
    placed = PLACEMENT_SCHEMA({"entity_id": "light.a", "x": 1, "z": 1, "y": None, "pin_offset": {"x": 0.4, "y": -0.2}})
    assert placed["pin_offset"] == {"x": 0.4, "y": -0.2}
    assert FURNITURE_SCHEMA({**FURN, "pin_offset": {"z": 1}})["pin_offset"] == {"z": 1.0}
    with pytest.raises(vol.Invalid):
        PLACEMENT_SCHEMA({"entity_id": "light.a", "x": 1, "z": 1, "y": None, "pin_offset": {"x": 9}})


def test_card_templates_accept_names_and_limit_them() -> None:
    settings = {
        "wall_exterior": 0.24,
        "wall_interior": 0.12,
        "grid": 0.05,
        "north": 0,
        "roof": {"type": "none", "pitch": 35, "overhang": 0.4},
    }
    ok = SETTINGS_SCHEMA({**settings, "card_templates": {"kitchen_tablet": {"height": 520, "readable": True}}})
    assert ok["card_templates"] == {"kitchen_tablet": {"height": 520, "readable": True}}
    assert SETTINGS_SCHEMA(settings)["card_templates"] is None
    with pytest.raises(vol.Invalid):
        SETTINGS_SCHEMA({**settings, "card_templates": {"Küche Tablet!": {}}})
    with pytest.raises(vol.Invalid):
        SETTINGS_SCHEMA({**settings, "card_templates": {f"t{i}": {} for i in range(21)}})


def test_fence_gates_and_sloping_walls_and_roof_overhang_per_side() -> None:
    from custom_components.nextfloor.schema import FENCE_GATE_SCHEMA, FREE_WALL_SCHEMA

    gate = FENCE_GATE_SCHEMA(
        {"id": "g", "edge": 1, "offset": 2.5, "width": 1.2, "kind": "sliding", "entity": "cover.tor"}
    )
    assert gate["contact"] is None and gate["kind"] == "sliding"
    with pytest.raises(vol.Invalid):
        FENCE_GATE_SCHEMA({"id": "g", "edge": 1, "offset": 2.5, "width": 1.2, "kind": "teleport"})
    wall = FREE_WALL_SCHEMA({"id": "w", "a": [0, 0], "b": [2, 0], "height": 2.4, "height_end": 1.0})
    assert wall["height_end"] == 1.0
    assert FREE_WALL_SCHEMA({"id": "w", "a": [0, 0], "b": [2, 0]})["height_end"] is None


def test_a_roof_section_with_a_list_for_overhang_per_side_still_saves() -> None:
    """A saved plan held a list there (#128): it is dropped instead of blocking every save."""
    from custom_components.nextfloor.schema import ROOF_SECTION_SCHEMA

    base = {"id": "r", "x0": 0, "z0": 0, "x1": 4, "z1": 3, "eave_a": 2.5, "eave_b": 2.5, "base": 2.5}
    assert ROOF_SECTION_SCHEMA({**base, "overhang_sides": [0, 0, 0.05, 0]})["overhang_sides"] is None
    assert ROOF_SECTION_SCHEMA({**base, "overhang_sides": {"a": 0.05}})["overhang_sides"] == {"a": 0.05}


def test_a_chimney_takes_every_shape_and_no_other() -> None:
    """A metal-clad chimney head ("clad") saves like the other shapes; no shape means the brick one."""
    from custom_components.nextfloor.schema import ROOF_CHIMNEY_SCHEMA

    base = {"id": "c", "face": "main:a", "u": 1.5, "v": 2.0}
    assert ROOF_CHIMNEY_SCHEMA(base)["shape"] is None
    for shape in ("brick", "round", "wide", "steel", "clad"):
        assert ROOF_CHIMNEY_SCHEMA({**base, "shape": shape})["shape"] == shape
    with pytest.raises(vol.Invalid):
        ROOF_CHIMNEY_SCHEMA({**base, "shape": "plastic"})


def test_outdoor_area_opacity() -> None:
    from custom_components.nextfloor.schema import OUTDOOR_SCHEMA

    base = {"id": "a", "type": "driveway", "points": [[0, 0], [4, 0], [4, 3]]}
    assert OUTDOOR_SCHEMA(base)["opacity"] is None
    assert OUTDOOR_SCHEMA({**base, "opacity": 0.4})["opacity"] == 0.4
    for bad in (0, 0.05, 1.5):
        with pytest.raises(vol.Invalid):
            OUTDOOR_SCHEMA({**base, "opacity": bad})


def test_a_fence_line_has_two_points_other_areas_three() -> None:
    """A linear fence (#268) is a fence of two points; any other area still needs a surface."""
    from custom_components.nextfloor.schema import OUTDOOR_SCHEMA

    gate = {"id": "g", "edge": 0, "offset": 2, "width": 1, "kind": "single"}
    line = {"id": "f", "type": "fence", "points": [[0, 0], [4, 0]], "gates": [gate]}
    assert len(OUTDOOR_SCHEMA(line)["points"]) == 2
    with pytest.raises(vol.Invalid):
        OUTDOOR_SCHEMA({**line, "type": "lawn"})
    with pytest.raises(vol.Invalid):
        OUTDOOR_SCHEMA({**line, "points": [[0, 0]]})


def test_a_device_takes_up_to_six_named_temperatures() -> None:
    """A boiler's flow and return on its pin (#118)."""
    base = {"id": "k", "type": "inverter", "x": 1, "z": 1, "rotation": 0, "w": 0.5, "d": 0.2, "h": 0.8, "variant": None}
    ok = FURNITURE_SCHEMA(
        {**base, "temps": [{"label": "Vorlauf", "entity": "sensor.flow"}, {"label": "", "entity": "sensor.ret"}]}
    )
    assert [x["label"] for x in ok["temps"]] == ["Vorlauf", ""]
    too_many = [{"label": str(i), "entity": f"sensor.t{i}"} for i in range(7)]
    with pytest.raises(vol.Invalid):
        FURNITURE_SCHEMA({**base, "temps": too_many})
    # a row with a label and no sensor yet stays while it is filled in; refusing it blocked every save
    half = FURNITURE_SCHEMA({**base, "temps": [{"label": "x", "entity": ""}]})
    assert half["temps"][0]["entity"] == ""


def test_energy_pipes_have_a_kind_and_an_optional_entity() -> None:
    """Heating and water pipes (#118): a route under `pipe:<id>` plus the pipe itself."""
    from custom_components.nextfloor.schema import ENERGY_SCHEMA

    base = {"grid": None, "battery": None, "solar": None, "consumption": None, "tariff": None}
    ok = ENERGY_SCHEMA(
        {
            **base,
            "pipes": [
                {"id": "a", "name": "Vorlauf", "kind": "supply", "entity": "switch.pump"},
                {"id": "b", "name": "R", "kind": "return"},
            ],
        }
    )
    assert [p["kind"] for p in ok["pipes"]] == ["supply", "return"]
    with pytest.raises(vol.Invalid):
        ENERGY_SCHEMA({**base, "pipes": [{"id": "a", "name": "x", "kind": "steam"}]})


def test_a_roof_on_floors_at_altitude_is_accepted() -> None:
    """Floor elevations up to 500 m make roof heights above 200 m (#123)."""
    from custom_components.nextfloor.schema import _HEIGHT

    assert _HEIGHT(502.4) == 502.4
    with pytest.raises(vol.Invalid):
        _HEIGHT(601)


def test_room_floor_gloss_is_matte_glossy_or_none() -> None:
    """The floor gloss of the realistic look (#298) is optional; anything else is rejected."""
    assert "floor_gloss" not in ROOM_SCHEMA(ROOM)
    for ok in (None, "matte", "glossy"):
        assert ROOM_SCHEMA({**ROOM, "floor_gloss": ok})["floor_gloss"] == ok
    for bad in ("shiny", 1, 0.5, ""):
        with pytest.raises(vol.Invalid):
            ROOM_SCHEMA({**ROOM, "floor_gloss": bad})


def test_room_floor_direction_is_optional_and_bounded() -> None:
    assert "floor_direction" not in ROOM_SCHEMA(ROOM)
    for ok in (None, 0, 45.25, 90, 360):
        assert ROOM_SCHEMA({**ROOM, "floor_direction": ok})["floor_direction"] == ok
    for bad in (-1, 361, "east"):
        with pytest.raises(vol.Invalid):
            ROOM_SCHEMA({**ROOM, "floor_direction": bad})
