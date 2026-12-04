# 普火科技 · 3D 互动数字宣传册

沉浸式空间 × 数字翻页作品集：从暗色桌面场景中翻开一本品牌手册，像翻阅高端案例集一样浏览公司内容。

## 运行

```bash
npm install        # 已安装可跳过
npm run serve      # http://localhost:3000（进程内启动，兼容受限环境）
# 或常规方式
npm run dev
```

> 本机沙箱限制 `next dev` 的子进程 fork，因此提供 `server.mjs` 进程内启动方案；本地正常环境下两种方式等效。

## 技术栈

- **Next.js 14（App Router）+ React 18 + TypeScript（strict）**
- **Tailwind CSS**（深色场景 + 纸张页面双主题）
- **Framer Motion**（翻页弹簧动画 / 渐入 / 数字滚动 / 路径动画）
- **React Three Fiber + drei**（桌面场景、书本、摄像机、接触阴影、粒子）
- **GSAP**（开书时间轴：摄像机推进 + 封面翻开）

## 体验流程

1. **桌面场景（R3F）**：暗色木纹桌面 + 闭合的品牌手册，摄像机缓慢漂移 + 鼠标视差，尘埃粒子悬浮。
2. **点击封面**：手册 hover 微放大发光 → GSAP 时间轴（镜头推进 1.7s + 封面绕书脊翻开 1.5s）→ 转场进入翻页模式。
3. **翻页模式**：双页跨页阅读，滚轮 / 拖拽 / 方向键 / 底部圆点 / 前后按钮翻页；移动端自动切换单页模式。
4. **合上手册**：回到桌面场景，可再次打开。

## 项目架构

```
src/
├── app/                      Next.js App Router
│   ├── layout.tsx            元信息 / 全局样式
│   ├── page.tsx              入口 → BrochureApp
│   └── globals.css           手册舞台 / 纸张 / 书脊阴影 / 移动端适配
├── components/
│   ├── BrochureApp.tsx       阶段状态机（desk ↔ book）+ 场景转场黑幕
│   ├── experience/
│   │   └── DeskScene.tsx     R3F 场景：桌面 / 书本 / 灯光 / 摄像机 Rig / HUD
│   ├── book/
│   │   ├── BookViewer.tsx    翻页引擎：sheet 状态 / 滚轮 / 拖拽 / 键盘 / 圆点
│   │   ├── FlippablePage.tsx 单张纸：双面内容 + 弹簧翻转 + 受光面 + 纸页厚度
│   │   ├── BookChrome.tsx    顶栏（品牌/合上）+ 底栏（翻页控制/进度）
│   │   └── PageShell.tsx     内页排版基元（页眉/标题/内容区/页脚）
│   ├── fx/                   动效组件：Reveal / CountUp / TiltCard / FlowDiagram / StatBlock / Sparkline
│   └── pages/                9 个内容页 + 封底
└── content/book.ts           ★ 全部文案数据（替换真实内容只改这里）
```

## 页面结构（跨页）

| 跨页 | 左页 | 右页 |
|---|---|---|
| 01 | 内封 | 目录 |
| 02 | 品牌介绍 | 产品矩阵 |
| 03 | AI 客服 | AI 获客 |
| 04 | AI 漫剧·内容 | 案例集 |
| 05 | 服务流程 | 联系/预约 |
| 06 | 封底 | — |

## 关键实现

### 翻页动画
- 每张纸 = 一个 `preserve-3d` 容器，`transform-origin: left center`，Framer Motion 弹簧驱动 `rotateY: 0 → -180°`。
- 双面内容用 `backface-visibility: hidden` 的正反两个 face。
- 翻转期间叠加「受光面」渐变（透明度关键帧 0→0.5→0），模拟纸张受光变化。
- 书脊阴影（正反两面内侧渐变）+ 纸页厚度边缘（`.edge` 条纹）增强实体感。
- z-index 规则：未翻 `N-i`，已翻 `i`，保证堆叠正确。

### 桌面 + 开书（Three.js）
- 封面材质：Canvas 程序绘制（深空蓝底 + 网格 + 青色边框角标 + Logo + 标题），贴到 BoxGeometry 顶面。
- 封面绕书脊（pivot group）用 GSAP 旋转 `z: 0 → π×0.98`，同时镜头 `z 4.0 → 2.4` 推进。
- 摄像机 Rig：`useFrame` 内做漂移 + 鼠标视差 + GSAP 目标值阻尼插值。

### 页内动效
- `Reveal`：进入视口渐入上移；`CountUp`：数字滚动；
- `TiltCard`：鼠标位置 3D 倾斜 + 流动高光；
- `FlowDiagram`：流程线虚线流动（SVG animate）；
- `Sparkline`：路径 `pathLength` 描画 + 面积渐显。

## 替换真实内容

1. **文案**：全部在 `src/content/book.ts`。
2. **页数增减**：在 `BookViewer.tsx` 的 `sheets` 数组中增删页面组件，并同步 `spreadLabels`。
3. **封面设计**：`DeskScene.tsx → useCoverTexture()` 中的 Canvas 绘制逻辑。
4. **Logo**：替换 `public/logo-white.png`（白底透明 PNG 最佳）。
5. **真实视频/图片**：在对应页面组件中替换占位块为 `<video autoplay muted loop playsinline />` 或 `next/image`。

## 后续建议

- 表单目前为前端演示，接入后端 / 三方表单即可商用。
- 案例页数据含示例行业案例，投放前请替换为授权真实数据。
- 可选增强：页面内嵌真实视频预览、目录点击直达跨页、`next build` 静态导出部署。
