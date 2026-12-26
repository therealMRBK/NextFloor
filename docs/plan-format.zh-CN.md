# 平面图格式（以及如何让 AI 画你的平面图）

NextFloor 把房子存成一个 JSON 文档。*编辑器 → 备份 → 导入*会读取它，所以你可以手写平面图、从其他程序转换，或者让 AI 把你户型图的照片变成平面图。本页列出平面图需要什么；导入时所有省略的字段都会得到合理的默认值。

## 最小的平面图

```json
{
  "floors": [
    {
      "name": "Ground floor",
      "elevation": 0,
      "height": 2.5,
      "rooms": [
        { "id": "living", "name": "Living room", "points": [[0, 0], [5, 0], [5, 4], [0, 4]] },
        { "id": "garage", "name": "Garage", "points": [[5, 0], [11, 0], [11, 4], [5, 4]] }
      ],
      "openings": [
        { "room_id": "living", "edge": 0, "offset": 2.5, "type": "door", "style": "front" },
        { "room_id": "living", "edge": 2, "offset": 2.0, "type": "window", "width": 1.6, "leaves": 2 },
        { "room_id": "garage", "edge": 2, "offset": 3.0, "type": "garage" }
      ]
    }
  ]
}
```

- **单位是米。** `points` 是房间的角点 `[x, z]`，从上方看：x 向右增长，z 在平面图中向下增长。可以沿任一方向绕房间一圈；末尾不要重复第一个角点。
- **相邻房间共用墙体。** 相邻房间在共用边上使用完全相同的角点坐标，NextFloor 会在它们之间建一面墙。
- **id** 是可选的。缺失或重复的 id 会在导入时被替换，但门窗需要在其 `room_id` 里使用房间的 `id`，所以有门窗的房间请给它一个 id。

## 楼层

| 字段 | 含义 | 默认值 |
|---|---|---|
| `name` | 显示在楼层栏里 | "Floor 1"、"Floor 2"…… |
| `elevation` | 楼层相对地面的高度，单位 m（地下室为负） | 每层 2.8 m |
| `height` | 层高，单位 m | 2.5 |
| `rooms`, `openings`, `furniture`, `outdoor`, `walls` | 列表，见下文 | 空 |

## 房间

| 字段 | 含义 | 默认值 |
|---|---|---|
| `id` | 任意短文本，同一楼层内唯一 | 自动生成 |
| `name` | 房间名 | 空 |
| `points` | 角点 `[x, z]`，单位 m | 必填 |
| `area_id` | Home Assistant 区域（其 id，例如 `living_room`），让房间找到它的设备 | 无 |
| `floor_material` | `wood`、`oak`、`tiles`、`carpet`、`stone` 或 `concrete` | `wood` |
| `ceiling` | 自己的层高，单位 m | 楼层高度 |
| `floor_heating` | 地暖：房间地暖的温控器（`climate.…`）、阀门或开关；供暖时地面在 3D 中发暖光 | 无 |
| `floor_heating_more` | 同一房间的更多供暖回路，最多 12 个实体的列表，格式同 `floor_heating`（`["climate.living_b", "climate.living_c"]`）；只要其中任意一个或 `floor_heating` 在供暖，地面就发光 | 无 |

## 门窗（`openings`）

一个门窗位于房间的一条边上：边 `0` 从第一个角点到第二个角点，边 `1` 从第二个到第三个，依此类推；最后一条边回到第一个角点。

| 字段 | 含义 | 默认值 |
|---|---|---|
| `room_id` | 它所在的房间 | 必填 |
| `edge` | 该边的索引 | 0 |
| `offset` | 门窗**中心**到该边第一个角点的距离，单位 m | 0.5 |
| `type` | `door`、`window` 或 `garage` | `door` |
| `width`, `height` | 单位 m | 门 0.9 × 2.05，窗 1.2 × 1.3，车库门 2.5 × 2.1 |
| `sill` | 窗底距地面的高度，单位 m（0 = 阳台门） | 窗 0.9，其余 0 |
| `leaves` | `1` 或 `2`（双开门、法式窗） | 1 |
| `style` | 门：`front`、`interior`；窗：`glass_wall` | 自动 |
| `to_roof` | 玻璃墙：`true` 让玻璃顶部跟随上方的屋顶斜面或斜墙，而不是在 `height` 处结束 | 关 |

其余属性（合页侧、开启方向、门磁、卷帘）之后在编辑器里设置最方便：选中门窗，在表单顶部选择它的类型。

## 家具、独立墙、室外区域与设备

这些都是楼层上的可选列表。

**`furniture`**：素材库或家具包里的一件家具。

| 字段 | 含义 |
|---|---|
| `id` | 短的唯一 id |
| `type` | 内置类型，如 `sofa`、`bed`、`table`、`chair`、`desk`、`wardrobe`、`kitchen`、`fridge`、`bathtub`、`wc`、`washbasin`、`plant`、`rug`、`tv_board`，或 `pack:<pack id>:<item id>` |
| `x`, `z` | 中心坐标，单位 m，与房间使用同一套平面图坐标 |
| `w`, `d`, `h` | 宽、深、高，单位 m |
| `rotation` | 绕竖直轴的旋转角度（0 = 正面朝 +z） |
| `variant` | `null` |
| `entity` | 关联的 Home Assistant 实体，或 `null`（自动） |

**`walls`**（独立墙，用于房间内的隔断）：`{ "id": "w1", "a": [x, z], "b": [x, z], "thickness": 0.1, "height": null }`。房间的墙由房间的边生成，不要再重复画。

**`outdoor`**（草坪、露台、小径、车道、泳池、花坛、绿篱、围栏、凉棚）：`{ "id": "o1", "type": "terrace", "points": [[x, z], …] }`，位于房间之外。

**`placements`**（平面图上的 Home Assistant 设备）：`{ "entity_id": "light.kitchen", "x": 2.0, "z": 3.0, "y": null }`。

坐标单位是米，x 向右，z 在平面图中**向下**（房子的左上角大约是 `[0, 0]`）。AI 漏掉的任何东西都可以在编辑器里补上；未知字段在读取平面图时会被忽略。

## 其他导入方式

除了 NextFloor 平面图，导入还支持 Sweet Home 3D（`.sh3d`）、DXF、IFC，以及 Apple **RoomPlan** 扫描的 JSON（带 LiDAR 的 iPhone 或 iPad，用能导出 RoomPlan JSON 的应用扫描）：墙、门和窗会被导入，一些物体会变成家具。

## 让 AI 来画

把户型图的照片和这段提示词交给 AI：

> Turn this floor plan into a NextFloor plan, as JSON following https://github.com/therealMRBK/NextFloor/blob/main/docs/plan-format.md. Use metres; read the scale from the dimensions in the picture. One floor object per storey. Rooms as polygons of their inner corners, touching rooms must share exact coordinates. Give every room a short id. Put every door, window and garage door into `openings` with its room, edge index and the distance of its middle from the edge's first corner. Output only the JSON.

然后*编辑器 → 备份 → 导入*，在编辑器里检查结果，修正 AI 弄错的地方。对小房子来说，直接在图片上描（*底图*）往往一样快。
