# V4 · 用户提供的实体书 GLB 接入验收报告

执行时间：2026-11-18  
运行地址：`http://localhost:3000/?view=cases-v4`  
验收环境：Next.js 生产构建 + Edge headless 1440×900

## 1. 输入资产

| 状态 | 原始输入 | 项目内正式路径 |
|---|---|---|
| 合书 | `D:\Backup\Downloads\puhuo_closed_book_v1.glb` | `public/assets/models/book-v1/puhuo_closed_book_v1.glb` |
| 开书 | `D:\Backup\Downloads\puhuo_open_book_v1.glb` | `public/assets/models/book-v1/puhuo_open_book_v1.glb` |
| 翻页模板 | `D:\Backup\Downloads\puhuo_turning_page_v1.glb` | `public/assets/models/book-v1/puhuo_turning_page_v1.glb` |

三份文件均为 glTF 2.0 GLB，无内置 AnimationClip。关键节点完整：

- 合书：`BOOK_CLOSED_ROOT`、`CLOSED_FRONT_COVER_PIVOT`、`CLOSED_COVER_ART`
- 开书：`BOOK_OPEN_ROOT`、`VIDEO_SURFACE_LEFT`、`VIDEO_SURFACE_RIGHT`、`GUTTER_SHADOW`
- 翻页：`TURNING_PAGE_ROOT`、`TURNING_PAGE_PIVOT`、`TURNING_PAGE_SURFACE`

完整尺寸、Mesh 数、SHA-256 见 `evidence/glb-asset-meta.json`。

## 2. 架构接入方式

- `BookShellV4` 从程序化书壳改为加载三份正式 GLB。
- 合书 GLB 负责初始实体与封面开启；`CLOSED_FRONT_COVER_PIVOT` 按进度绕书脊旋转。
- 开书 GLB 在开启进度 0.62 后接管，保留其封面、书脊、铰链、金色压线、页边层与装订阴影。
- `VIDEO_SURFACE_LEFT` / `VIDEO_SURFACE_RIGHT` 是连续双页视频承接面，二者 UV 分别覆盖 0–0.5 与 0.5–1。
- 同一个 `THREE.VideoTexture` 绑定两个 GLB 视频面，视频横跨双页，不再是两张独立视频卡片。
- 根据 1344×768 源视频与 6.26×4.26 书页比例做中心 UV 裁切，避免拉伸。
- 视频面使用 emissive 映射保留 MiniMax 原始曝光，避免场景主光把深蓝画面洗白。
- 翻页 GLB 在合书过程中显示，`TURNING_PAGE_PIVOT` 从右页绕书脊转向左页。
- CSS3D 中文浮层尺寸改为 6260×4260 后按 0.001 缩放，与两个 GLB 视频面完全对齐。

## 3. 构图实测

- 视频双页横向占视口：78.65%
- 视频双页纵向占视口：79.06%
- `modelsReady`: true
- 三个 GLB 请求均为 200
- 无 Console error、无 Page error、无失败请求

## 4. 视频生命周期实测

- 播放时间：3.409109s → 5.534741s
- WebGL 采样哈希不同：`ac945df3...` → `e8ea55f5...`
- 合书开始：视频 `paused=true`
- 合书完成：`.v4-source-video` 数量 0
- 重新打开：1.279212s → 3.138291s，播放恢复
- 打开态活动播放实例：1
- 页面加载的 video 元素：2（封面氛围视频处于暂停态 + 当前案例视频）
- 案例视频源元素保持隐藏，真正可见内容由 VideoTexture 输出

## 5. 验收截图

截图目录：`docs/casebook-v4/evidence/`

| 文件 | 内容 |
|---|---|
| `01-cover.png` | 合书封面 |
| `02-hover.png` | 悬停轻启 |
| `03-focused.png` | 聚焦 |
| `04-opening.png` | GLB 封面开启 |
| `05-service-video.png` | GLB 双页 + 全幅 AI 客服视频 |
| `06-video-playing.png` | 视频播放中 |
| `07-page-turn-closing.png` | GLB 翻页模板参与合书 |
| `08-closed-after-turn.png` | 回到合书 |
| `09-reopened-and-resumed.png` | 重新打开并恢复播放 |

## 6. 回归结果

- `npm run typecheck` 通过
- `npm run build` 通过
- `?view=book`、`?view=m1`、`?view=cases-v2`、`?view=cases-v3`、`?view=cases-v4` 均 200
- 旧路由无 Application error、无 Console/Page error

## 7. 修改文件

- 重写：`src/components/casebook-v4/BookShellV4.ts`
- 调整：`src/components/casebook-v4/BookCameraV4.ts`
- 更新：`scripts/pw-casebook-v4-visual.js`
- 新增资产：`public/assets/models/book-v1/` 下三份 GLB
- 新增证据：`docs/casebook-v4/evidence/glb-asset-meta.json`
- 新增报告：`docs/casebook-v4/V4_GLB_INTEGRATION_REPORT.md`

## 8. 剩余事项

- 三份 GLB 无内置动画，当前开合与翻页由代码驱动 Pivot，不是播放 GLB AnimationClip。
- 开书 GLB 与合书 GLB 在进度 0.62 处切换；目前生产验收无黑屏或 Console 错误，后续若要求完全连续单一网格，需要 Blender 合并状态或导出带骨骼/形态键的单一资产。
- 当前仍只有 AI 私域客服一个真实案例，不会伪造其他已完成案例。
