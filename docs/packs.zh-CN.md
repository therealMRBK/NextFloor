# 家具包

家具包为 NextFloor 带来额外的家具。它们和内置家具一样由方块、圆柱和放样体（loft）构成，
因此在性能较弱的平板上也同样流畅。

一个家具包就是一个简单的 JSON 文件。任何人都可以自己制作、分享和导入家具包。

## 家具搭建器与社区家具

最简单的方法是在浏览器里使用**[家具搭建器](https://therealmrbk.github.io/NextFloor/builder/)**：
添加部件、以厘米为单位输入尺寸、选择颜色——3D 预览会像 NextFloor 一样精确地绘制这件家具。
搭建器会像导入时一样检查家具包，把它保存为文件，并可以通过一个按钮分享到
**社区商店**（[NextFloor-Plugins](https://github.com/therealMRBK/NextFloor-Plugins#community-furniture)）。分享的
家具包之后会出现在 NextFloor 的**扩展 → 社区家具**中，可以直接安装。

## 随集成自带的家具包

集成自带 43 个家具包（`custom_components/nextfloor/packs/nextfloor.*.json`），始终可用；
总览见[指南](anleitung.md#71-mitgelieferte-packs)。它们由 `python3 tools/build_packs.py`
从 `tools/` 里的定义生成（`build_packs.py` 和 `area_*.py` 模块）；修改定义后重新运行脚本，
用 `python3 tools/check_packs.py` 检查，并把 JSON 文件一起提交。自带的家具包不能删除，
导入的家具包也不能和它们使用相同的 ID。

## 自己的家具包

1. 编写家具包（JSON，格式见下文）。`id` 最好以你的名字开头（`meinname.kueche`），
   以免和别人冲突；`nextfloor.*` 保留给自带的家具包。
2. 在 Home Assistant 里导入：**扩展 → 家具包**，用**导入家具包文件……**
   （可以一次选多个文件），或者把 JSON 粘贴到文本框里再点**导入 JSON**。
   在这里也可以删除自己导入的家具包。
3. 使用相同 `id` 的较新版本会替换旧版本；平面图里的家具会保留。家具包被移除后，
   它的家具会在平面图里保留为简单的方块，重新导入后就会恢复。

## 格式

```json
{
  "format": "nfpack",
  "version": 1,
  "id": "meinname.kueche",
  "name": "Küchen-Pack",
  "publisher": "Mein Name",
  "description": "optional",
  "items": [
    {
      "id": "retro_fridge",
      "name": { "de": "Retro-Kühlschrank", "en": "Retro fridge" },
      "size": [0.6, 0.65, 1.5],
      "electric": true,
      "parts": [{ "shape": "box", "x": 0, "z": 0, "w": 1, "d": 1, "y": 0, "h": 1, "color": "white", "edges": true }],
      "symbol": [{ "shape": "rect", "x": 0, "z": 0, "w": 1, "d": 1 }]
    }
  ]
}
```

- `size`：默认尺寸，单位为米（宽、深、高）。在平面图里每件家具之后都可以自由缩放。
  缩放时，距离两端 22 cm 以内的部件会保持真实尺寸以及与边缘的距离
  （扶手、桌腿、台面、拉手），只有中间部分被拉伸。家具上的 `"stretch": true` 会让所有部件
  等比缩放；车辆始终等比缩放。
- `parts`（最多 60 个）：`box`、`cyl`、`loft` 或 `sweep`。所有尺寸都是**家具尺寸的比例**：`x`/`z`
  为中心（−0.5 … 0.5，前方为 +z），`w`/`d` 为宽/深（0 … 1），`y` 为底边、`h` 为高度（0 … 1
  乘以家具高度）。圆柱以 `w` 和 `d` 中较小的值作为直径；加上 `axis: "x"` 或
  `"z"` 后它横放（轮子、滚轮——长度是沿轴向的延伸，直径是横向延伸和 `h` 中较小的值）。
  `loft` 是一个顶面为另一个矩形的方块（`tx`/`tz` 中心，`tw`/`td` 尺寸；默认值如下）——
  用于引擎盖、挡风玻璃或灯罩这类斜面。用 `"capFront": false` 和/或 `"capBack": false`
  可以让 +z（前）或 −z（后）一端保持敞开，用于屋顶、敞开的山墙或框架；不写时两端都是封闭的。
  同样，`"capLeft": false` 和 `"capRight": false` 可以让 −x（左）或 +x（右）一侧敞开，
  `"capBottom": false` 会去掉底面。
  带 `rot`（度）的部件会绕自己的中心沿竖直轴旋转——用于螺旋楼梯
  或斜撑；一个顶面偏移的窄 `loft` 可以形成斜杆（扶手）。
- `sweep`（平滑体）：沿深度（z）方向排列的截面，表皮张在截面之间——用于
  汽车、船或轮拱这类圆润的东西。`stations` 是一个 `[z, 底, 顶, 宽]` 的列表：`z` 为截面中心
  （−0.5 … 0.5），`底` 和 `顶` 是高度的比例，`宽` 是宽度的比例。`x` 让整个物体
  横向偏移。`exp` 决定截面的形状（2 = 椭圆，值越大越有棱角，默认 2.6），`n` 是周围
  点的数量（6 … 32，默认 16）。"车辆"包里的车就是这样做的，见
  `tools/build_packs.py`。
- `color`：`#rrggbb` 或内置调色板中的角色（`body`、`fabric`、`cushion`、`wood`、
  `white`、`metal`、`dark`、`glass`、`plant`、`pot`、`accent`）——角色会跟随外观变化。`top` 为顶面
  设置单独的颜色，`edges` 绘制发光的边缘（`true`：柔和蓝色，
  `"glow"`：和墙一样的青色，`"faint"`：非常微弱）。
- `symbol`（可选，最多 40 个）：平面图里的俯视符号，由 `rect`（`fill` 表示填充）、`circle`（`r` 为
  较小边的比例）和 `line`（`x1`、`z1`、`x2`、`z2`）组成。没有符号时，平面图会从上方绘制
  各个部件。
- `electric`：该家具可以关联一个开关和功率传感器。
- `climate`：把家具标记为空调设备（例如空调或热泵）。
  它可以关联一个 `climate` 实体，以及可选的功率传感器。
  自动分配会在房间对应的 Home Assistant 区域里查找匹配的 `climate` 实体。
  恒温器制热时家具发橙光，制冷时发蓝光。
- `air`：只要关联的实体在运行，家具就会显示空气流动：`up` 把空气吸入
  开口（排风），`down` 斜向下吹向地面（分体机），`out` 水平吹出。3D 中用
  细条纹显示。任何开/关实体都可以（`fan`、`switch`、`light`），`fan` 按 `percentage`；
  `climate` 实体吹出冷风（`cooling`）、热风（`heating`）或自然风（`fan`），
  强度按 `fan_mode`，空闲或除湿时不吹。
- `mount`：家具的安装位置——`floor`（默认）、`surface`（在下方家具上，例如
  咖啡机放在台面上）、`wall`（底边在 `wall_y` 米处，例如充电桩）或
  `ceiling`（从天花板悬挂，例如抽油烟机、吊灯）。
- `surface`：顶面可以放置其他家具（桌子、厨房岛台、工作台）。
- `hole`：一段楼梯——如果它通到上层，会在上层地板切出楼梯洞口
  （和内置楼梯一样）；台阶从前缘（+z）向后升高。
- `light`：家具是灯具，关联一个灯（或开关）。值表示
  灯光如何照亮房间（`ceiling`、`pendant`、`floor`、`table`、`wall`、`spot`、`garden` ……）。
  带 `"glow": true` 的部件会用灯光的颜色和亮度发光。
- `screen`：带 `"screen": true` 的部件是屏幕（电视、显示器）。家具之后可以
  关联一个媒体播放器；正面（+z）显示正在运行的应用的颜色和
  画面，和内置电视一样。
