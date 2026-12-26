# 编写 NextFloor 插件

插件可以在不修改 NextFloor 代码的情况下给它添加功能：你自己的灯光动画、对 NextFloor 不认识的实体的支持，以及房间面板里的小卡片。一个插件就是一个 JavaScript 文件（ES 模块），调用 `window.NextFloor.register({...})`。

> **信任：** 插件在你的浏览器里运行，拥有和 NextFloor 及 Home Assistant 前端相同的权限。只安装你信任其源代码的插件。

## 安装插件

**从商店安装：** 打开**扩展 → 插件 → 打开插件商店**，点击**安装**。商店列出经过审核、通过向
[NextFloor-Plugins](https://github.com/therealMRBK/NextFloor-Plugins) 提交 PR 加入的插件，在那里也能找到如何提交你自己的插件。
每个条目都固定到某一个提交，并带有文件的 SHA-256，NextFloor 会在插件运行前校验它。插件有新版本时，商店里会显示**更新**。商店里的插件必须是单个自包含文件，因为校验后它们从内存中运行。

**你自己的文件：**

1. 把文件放进 Home Assistant 的 `www` 文件夹，例如 `/config/www/nextfloor/my-plugin.js`。
2. 在 NextFloor 里打开**扩展 → 插件**，输入 `/local/nextfloor/my-plugin.js`，点击**添加**。
3. 插件会立即加载。关闭或移除插件在重新加载页面后生效。

允许的地址：`/local/…`（`www` 文件夹）、`/hacsfiles/…`（由 HACS 安装）和 `https://…`，都必须以 `.js` 或 `.mjs` 结尾。最多 20 个插件。

插件也可以作为**仪表盘资源**加载（设置 → 仪表盘 → 资源，类型选 JavaScript 模块），HACS 就是这样安装前端插件的。它之后会在扩展页面显示为"由仪表盘资源注册"。资源只在仪表盘加载时加载，所以要让侧边栏面板也能用，还需要在扩展页面再添加一次插件。

## API（版本 1）

```js
const plugin = {
  id: "my-plugin",        // 必填：字母、数字、'.'、'_'、'-'；相同 id 会替换旧插件
  name: "My plugin",      // 显示在扩展页面和房间区块标题上
  version: "1.0.0",
  apiVersion: 1,          // 必填：必须是 1

  lightAnimations: { … },
  devices: [ … ],
  roomSections: [ … ],
};

// 无论 NextFloor 先加载还是你的脚本先加载都能用
if (window.NextFloor) window.NextFloor.register(plugin);
else (window.__nextfloorPlugins ??= []).push(plugin);
```

插件无效时 `register` 会抛错（`apiVersion` 不对、缺少函数、使用了内置动画名称）。你的函数之后抛出的错误会被捕获；NextFloor 会继续工作，并在扩展页面的插件旁边显示错误。

### `lightAnimations`

一个从动画名称到函数 `(glow, seconds) => glow` 的映射。`glow` 是
`{ color: [r, g, b], level }`，每个值都在 0 到 1 之间，已经应用了灯的亮度；`seconds` 在页面打开期间持续累加。返回一个新的 glow；数值会被限制在 0–1。

这些名称会出现在灯的**效果**设置里，和内置的彩虹、脉动、闪烁排在一起，所以你可以把例如 WLED 的效果"Fireworks"映射到你的 `"strobe"`。`none`、`rainbow`、`pulse` 和 `flicker` 已被占用。函数要尽量轻：它会对每盏亮着的灯每一帧运行一次。

```js
lightAnimations: {
  strobe: (glow, seconds) => ({ ...glow, level: seconds % 0.5 < 0.25 ? glow.level : 0 }),
},
```

### `devices`

每个条目处理其 `match(entityId, state)` 返回 `true` 的实体：

| 字段 | 作用 |
|---|---|
| `match(entityId, state)` | 必填。对每个已放置的实体运行，所以要尽量轻。 |
| `kind` | 用于 NextFloor 不认识的领域的实体（`vacuum`、`lawn_mower`、`todo`……）：NextFloor 会按这种类型显示它们（`light`、`switch`、`fan`、`cover`、`climate`、`media`、`lock`、`sensor`、`binary`、`scene`、`script`；默认 `sensor`）。 |
| `marker({ hass, entityId, state })` | 返回要在设备标记上修改的内容：`icon`（`"mdi:name"` 或内联 SVG）、`text`（最多 60 个字符）、`active`（像"开启"设备一样高亮）。省略字段则保留 NextFloor 的值。在平面图里选的图标优先于插件的。 |
| `watch({ hass, entityId, state })` | 更多实体 id，它们变化时重绘此设备（例如摄像头的移动传感器决定它的扇形颜色）。3D 视图只会为它监视的实体重绘。 |
| `settings` | 编辑器里设备表单的额外字段（见下文）。值会随放置一起保存，并传给 `floorWedge` 和 `tap`。 |
| `floorWedge({ hass, entityId, state, placement, settings })` | 从设备开始平铺在地面上、遇到墙停止的视野或范围。返回 `{ angle, reach, near?, color?, opacity?, tapThrough? }` 或 `null`：`angle` 为角度（360 为全向），`reach` 和 `near` 为米，`color` 为 `"#rrggbb"`，`opacity` 为 0–1。它指向设备被旋转的方向（编辑器里设备前方的手柄）。点击扇形会点击设备，除非 `tapThrough` 为真。 |
| `tap({ hass, entityId, state, placement, settings, showWindow, moreInfo })` | 点击设备的标记或扇形。如果你处理了就返回 `true`；否则 NextFloor 执行它通常的行为。`showWindow(node, { title })` 在 3D 视图右下角的小窗口里显示一个节点（`null` 关闭；带 `hass` 属性的节点会收到每个新的 hass 对象）。`moreInfo(entityId?)` 打开 Home Assistant 的对话框。 |

`placement` 是设备所在的位置：`floorId`、`roomId`、`x`、`z`、`y`（离地高度）和 `rotation`（角度）。

```js
devices: [{
  match: (id) => id.startsWith("vacuum."),
  kind: "switch",
  marker: ({ state }) => ({ icon: "mdi:robot-vacuum", text: state.state, active: state.state === "cleaning" }),
}],
```

#### 设备设置

`settings` 的每个条目会在设备表单里、以插件名称下方添加一个字段：

```js
settings: [
  { key: "fov", label: { en: "Field of view (°)", de: "Blickwinkel (°)" }, type: "number", default: 90, min: 20, max: 180, step: 5 },
  { key: "mount", label: "Mount", type: "select", default: "wall", options: [["wall", "Wall"], ["dome", "Ceiling"]] },
  { key: "wedge", label: "Show the wedge", type: "boolean", default: true, hint: "Shown when hovering" },
],
```

`key` 是 1–32 个字母、数字或 `_`；`type` 是 `number`、`select`、`boolean` 或 `entity`（实体选择器；`domains: ["binary_sensor"]` 限制可选范围，值为实体 id，`""` 表示无）。`marker` 和 `watch` 也会收到设置（`ctx.settings`）。标签、提示和选项标签是纯文本，或按语言代码给出的文本（英文是回退）。你的函数收到的 `settings` 会填满每个键：能放进字段时用保存的值，否则用默认值。

包含以上所有内容的完整插件：[NextFloor Cameras](https://github.com/therealMRBK/NextFloor-Plugins/blob/main/plugins/cameras/nextfloor-cameras.js)
（视野扇形、检测时变红、角落的实时画面、报警面板）。

### `roomSections`

房间面板末尾的额外区块，标题为插件名称。`render({ hass, room, entities })`
会收到房间（`id`、`name`、`area_id`）和面板列出的实体；返回一个 DOM 节点、字符串，或 `null` 表示在这个房间不显示任何内容。每当 Home Assistant 的状态变化时它都会重新运行，所以每次都要重新构建内容并保持轻量。

```js
roomSections: [{
  id: "open-windows",
  render: ({ hass, entities }) => {
    const open = entities.filter((id) => hass.states[id]?.attributes.device_class === "window" && hass.states[id]?.state === "on");
    return open.length ? `🪟 ${open.length} window(s) open` : null;
  },
}],
```

包含以上三部分的完整示例：[`docs/examples/nextfloor-plugin-example.js`](examples/nextfloor-plugin-example.js)。

## 兼容性

API 版本只在某些改动会破坏现有插件时才变化；新的可选字段可以在任何版本里加入。为其他 API 版本编写的插件会被拒绝，并在扩展页面上给出提示，而不是半途而废地工作。
