# 使用自己的 3D 模型

NextFloor 用简单几何体来画家具和车辆。它也可以在两个地方显示真实的 3D 模型，
**前提是你拥有该模型并把它放在你自己的 Home Assistant 上**：

- **车辆：** 少数物品（目前是特斯拉车型）可以带自己的模型。没有你的模型时，物品的样子和以前一样。
- **自有家具：** 家具类型 **自有 3D 模型**（在素材库的*客厅*分类下）可以代表你拥有的任意 `.glb`，例如手机或特殊电器。像普通家具一样放置，然后在它的设置里选择
  **上传新模型……** 或挑选一个已经在你 Home Assistant 上的模型。该家具会采用模型的尺寸，也可以像其他家具一样拉伸；在文件加载完成之前（或文件缺失时）它会显示为一个普通方块。
  家具的颜色会涂在标记为漆面的材质上。只有管理员可以上传。

NextFloor 本身不带任何这些模型文件。

## 工作原理

- 家具包里的物品可以指定一个模型（`"mesh": "tesla_model_y"`）。当文件 `tesla_model_y.glb` 存在于你 Home Assistant 配置目录的
  `nextfloor_meshes` 文件夹中时，3D 视图会绘制它，并拉伸到该物品的尺寸。
  只有登录到 Home Assistant 的人能读取它，其他人不能。
- 模型的车身漆面会跟随你在编辑器里选的颜色（物品设置下方的圆形色点）。这适用于材质被标记为漆面的部件（见下文）。
- 模型中不是漆面的部件（玻璃、轮胎、饰条）保持原样。

## 把模型放到你的 Home Assistant 上

**简单的方法：** 以管理员身份打开 NextFloor 的扩展页面。每个可以使用模型的物品都会列出来，带一个"添加模型"按钮。选择你的 `.glb`，把车头转向观察者，确认哪个材质是车身漆面（NextFloor 会猜测），选择细节级别并查看预览。"保存到 Home Assistant"会完成其余工作；之后重新加载面板。

**手动方式：**

1. 准备一个你有权使用的模型，格式为二进制 glTF（`.glb`），例如购买的模型。检查它的许可证：必须允许你在自己的安装中使用。
2. 处理它（减面、车头朝 +z、标记漆面），见下文。
3. 把结果复制到 `<config>/nextfloor_meshes/<id>.glb`，其中 `<id>` 取自下表；**或者**以管理员身份上传：

   ```
   curl -X POST -H "Authorization: Bearer <long-lived access token>" \
        --data-binary @tesla_model_y.glb http://homeassistant.local:8123/api/nextfloor/mesh/tesla_model_y
   ```

4. 重新加载 NextFloor 面板。

| 物品 | 模型 ID |
| --- | --- |
| Tesla Model 3 | `tesla_model_3` |
| Tesla Model 3 (2024) | `tesla_model_3_2024` |
| Tesla Model 3 Performance (2024) | `tesla_model_3_2024_performance` |
| Tesla Model S | `tesla_model_s` |
| Tesla Model S Plaid | `tesla_model_s_plaid` |
| Tesla Model X | `tesla_model_x` |
| Tesla Model Y | `tesla_model_y` |
| Tesla Model Y Standard (2025) | `tesla_model_y_2025` |
| Tesla Model Y Premium (2025) | `tesla_model_y_2025_premium` |
| Tesla Model Y Performance (2025) | `tesla_model_y_2025_performance` |
| Tesla Model Y L | `tesla_model_y_l` |
| Tesla Cybertruck | `tesla_cybertruck` |

## 手动处理模型

扩展页面会在浏览器里完成这些工作。如果你更喜欢命令行：

3D 视图读取不带 Draco 压缩、不带贴图的普通二进制 glTF；一个 20 万三角面的模型对平板来说太重了。`tools/prepare-model.mjs` 负责这些工作：

```
npm install @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions draco3dgltf meshoptimizer
node tools/prepare-model.mjs original.glb tesla_model_y.glb --ratio=0.35 --rear=^Charge --paint=^Paint --drop-materials="Fade|^Light$" --drop="^(Fade|Underhood_Piece)"
```

`--front`（或 `--rear`，用于车尾的部件，例如充电口）是一个部件名称的模式，用来判断哪一端是哪一端，让车头指向 +z；`--drop-materials` 去掉半透明的渐变层和会在车周围漂浮的光束；`--paint` 是车身漆面材质名称的模式。这两者都取决于你的模型作者怎么命名；在 glTF 查看器里打开文件看看。
比例取 0.35 时，一辆 Model Y 大约有 7 万个三角面、1 MB。

## 许可证说明

模型文件属于你，留在你的 Home Assistant 上。不要把它们放进公开仓库，也不要通过家具包分享。
车辆名称是其所有者的商标；NextFloor 只用来指明是哪个车型。
