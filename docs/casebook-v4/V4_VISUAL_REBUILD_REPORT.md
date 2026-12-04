# 普火科技动态案例画册 V4 · 视觉重构验收报告

执行时间：2026-11-18  
运行地址：`http://localhost:3000/?view=cases-v4`  
验收视口：1440 × 900，Edge headless，生产构建

## 1. 工程审计结论

- 任务书指定的 `E:\puhuowork\two` 是资产、文档与配置主库，该目录没有 `package.json`，也不是 Git 仓库。
- `E:\puhuowork\two\README.md` 明确记录当前 Next.js 原型位于 `C:\Users\Administrator\Documents\Codex\2026-10-30\new-chat\outputs\puhuo-brochure`。本轮因此接管该真实运行工程，未另建项目。
- V4 旧实现只有 `BookStageV4.tsx`、`SpreadVideoPageV4.tsx`、`pageDataV4.ts`、`styles-v4.css` 四个文件；任务书提到的 BookShell / Camera / StateMachine / TurnController / Overlay 组件当时并不存在。
- 旧打开态问题来源确认：视频是 DOM 双页中的右侧小矩形；左页没有视频；Three.js 只渲染底部书壳；DOM 页面与 Three.js 场景没有摄影级空间绑定；后续页存在斜纹占位和英文开发提示。

## 2. 实际使用的资产

| 用途 | 实际路径 |
|---|---|
| AI 私域客服视频 | `public/assets/case-videos/ai-service-left.mp4` |
| MiniMax 原始资产 | `E:\puhuowork\two\assets\generated\casebook-v2\ai-service-left.mp4` |
| 历史任务编号 | `464406558519924` |
| 视频规格实测 | 1344 × 768，6.583333 秒，readyState=4 |
| 封面氛围视频 | `public/assets/v4/ambient.mp4` |
| 桌面摄影纹理 | `public/assets/photography/desk_walnut_placeholder.jpg` |

本轮没有发起任何新的付费视频生成任务。

## 3. Three.js 架构调整

- 新增 `BookShellV4.ts`：统一构建桌面、接触阴影、硬封面板、纸芯厚度、层叠纸边、中央书脊、曲面书页和视频页材质。
- 新增 `BookCameraV4.ts`：按视口比例动态计算距离与镜头，打开态视频页实测横向占视口 81.62%、纵向 78.78%，满足任务书 78%～88% / 65%～80% 的构图要求。
- 新增 `BookTurnControllerV4.ts`：使用阻尼动画驱动封面打开与合书，避免线性补间的机械感。
- 新增 `BookStateMachineV4.ts`：收敛 CLOSED / HOVER_PREVIEW / FOCUSED / OPENING / OPENED / CLOSING 状态。
- 视频不再放在 CSS 卡片内，而是通过 `THREE.VideoTexture` 绑定到连续曲面双页网格；根据视频原始比例和书页比例裁切 UV，不拉伸。
- 中央装订、纸边受光和页面弯曲由曲率几何与光照遮罩完成，不是两张独立矩形贴图。
- 中文浮层使用 Three.js 官方 `CSS3DRenderer`，与同一 PerspectiveCamera 同步渲染，保留 DOM 文字独立动画能力。

## 4. 视频生命周期

- 视频元素隐藏于布局外，仅作为 VideoTexture 的解码源，页面上不存在可见 HTML video 卡片。
- OPENING 阶段挂载并预载，OPENED 后自动播放；默认静音、循环、playsInline。
- CLOSING 开始立即暂停；CLOSED 后卸载 `.v4-source-video`，实测数量为 0。
- 封面氛围视频与案例视频互斥：打开过程暂停封面视频，合书完成后恢复封面视频。
- 生产构建实测同一时刻可见 video 元素数量为 1。

## 5. Playwright 验收结果

| 项目 | 结果 |
|---|---|
| CLOSED | 通过 |
| HOVER_PREVIEW | 通过 |
| FOCUSED | 通过 |
| OPENING | 通过 |
| OPENED | 通过 |
| 视频 currentTime | 3.148726s → 5.274191s，持续增长 |
| WebGL 画面帧 | 两个采样哈希不同，VideoTexture 真实更新 |
| 合书 / 翻回封面 | CLOSING 中视频 paused=true |
| 视频资源释放 | `.v4-source-video` 数量 0 |
| 重新打开并恢复播放 | 1.279856s → 3.138151s，通过 |
| Console error | 0 |
| Page error | 0 |
| 失败网络请求 | 0 |
| 视频请求 | `ai-service-left.mp4` 206 |
| 桌面纹理请求 | `desk_walnut_placeholder.jpg` 200 |
| 禁用文案检测 | 无 LOADING / PENDING / VIDEO ERROR / 待批量 / 占位 |

生产构建：`npm run build` 通过。  
TypeScript：`npm run typecheck` 通过。  
旧路由回归：`?view=book`、`?view=m1`、`?view=cases-v2` 均返回 200、无 Application error、无 Console/Page error；`?view=cases-v3` 与 V4 也通过。机器可读结果见 `evidence/route-regression.json`。

## 6. 验收截图

截图目录：`docs/casebook-v4/evidence/`

| 文件 | 内容 |
|---|---|
| `01-cover.png` | 封面 |
| `02-hover.png` | 悬停轻启 |
| `03-focused.png` | 点击聚焦 |
| `04-opening.png` | 开书过程 |
| `05-service-video.png` | AI 私域客服全幅动态页 |
| `06-video-playing.png` | 视频播放中 |
| `07-page-turn-closing.png` | 翻回封面 / 合书过程 |
| `08-closed-after-turn.png` | 回到封面 |
| `09-reopened-and-resumed.png` | 重新打开并恢复播放 |
| `v4-visual-acceptance.json` | 完整机器可读验收数据 |
| `route-regression.json` | 旧路由与 V4 路由回归数据 |
| `video-asset-meta.json` | AI 客服视频分辨率、时长与解码状态 |

## 7. 与旧版视觉差异

- 打开态不再是大面积纯黑背景加两个悬浮深蓝矩形。
- 视频从右侧半页 DOM 卡片变为横跨双页的 Three.js 曲面书页主体。
- 书本、纸边、装订、阴影与胡桃木桌面处于同一摄影空间。
- 中文标题、副标题、说明、品牌与页码成为独立 CSS3D 图层，并按章节、主标题、副标题、说明依次入场。
- 后续案例的斜纹占位、LOADING / FILM PENDING、待批量提示全部移除。
- 导航如实显示只有案例 01 已完成；下一页禁用，上一页返回封面，不伪造 8 个成品案例。

## 8. 仍需注意

- 本轮按任务纪律只完成 AI 私域客服样页；其他案例仍需真实 MiniMax 视频授权与生成后再接入。
- 现有 AI 客服视频是 1344×768（1.75:1）资产，当前通过中心裁切适配约 1.53:1 双页比例，未拉伸；后续如需要更完整的双页构图，可授权生成专门比例视频。
- `E:\puhuowork\two` 与实际运行工程分离的问题仍建议后续整理：要么把 Next.js 工程迁回主库，要么在主库 README 中固定运行工程路径与本轮一致。

## 9. 实际修改文件

真实运行工程：`C:\Users\Administrator\Documents\Codex\2026-10-30\new-chat\outputs\puhuo-brochure`

- 新增 / 重构：`src/components/casebook-v4/BookStageV4.tsx`
- 新增：`src/components/casebook-v4/BookShellV4.ts`
- 新增：`src/components/casebook-v4/BookCameraV4.ts`
- 新增：`src/components/casebook-v4/BookStateMachineV4.ts`
- 新增：`src/components/casebook-v4/BookTurnControllerV4.ts`
- 新增：`src/components/casebook-v4/SpreadRendererV4.tsx`
- 新增：`src/components/casebook-v4/SpreadOverlayV4.tsx`
- 重写：`src/components/casebook-v4/pageDataV4.ts`
- 重写：`src/components/casebook-v4/styles-v4.css`
- 移除旧 V4 子组件：`src/components/casebook-v4/SpreadVideoPageV4.tsx`（其职责由 VideoTexture 渲染器与 CSS3D 浮层替代）
- 新增类型声明：`src/types/three-css3d.d.ts`
- 新增图标：`src/app/icon.svg`
- 新增测试：`scripts/pw-casebook-v4-visual.js`、`scripts/pw-route-regression.js`
- 新增报告：`docs/casebook-v4/V4_VISUAL_REBUILD_REPORT.md`

为避免 E 盘主库缺少代码记录，本轮变更源码已镜像到：

`E:\puhuowork\two\_incoming\casebook-v4-visual-rebuild\`

该目录不是可运行工程，仅作变更留档；真实运行仍使用上文的原 Next.js 工程路径。
