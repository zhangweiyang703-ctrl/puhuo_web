# PART 1 · 现有项目审计

## 1. 框架与依赖（保持不动）

| 项 | 版本 | 结论 |
---|---|---|
| Next.js | 14.2.15（App Router） | ✅ 保留 |
| React | 18.3.1 | ✅ 保留 |
| TypeScript | 5.6.3 strict（`tsc --noEmit` 0 错误） | ✅ 保留 |
| GSAP | 3.12.5 | ✅ 保留（镜头/时间轴主控） |
| three / R3F / drei | 0.169 / 8.17 / 9.114 | ⚠️ 待 PART 4 定夺：仅当翻页需要 WebGL 时保留 |
| framer-motion | 11.11.9 | ⚠️ 与 GSAP 职责重叠，PART 5 起建议内容层专用 |
| page-flip (StPageFlip) | 2.0.7 | ✅ 待 PART 4 基准测试 |
| html2canvas | 1.4.1 | ✅ 截图验收用 |

## 2. 运行方式（特殊环境说明）

- 入口：`npm run serve`（`server.mjs` 程序化启动 dev 服务）
  - 原因：沙箱拦截 `next dev/build` 的子进程 fork（spawn EPERM）
  - 端口：**3100**（3000 被本机另一项目「AI 充值平台」占用）
- 视图路由（单路由 + 参数，规避 dev 路由发现问题）：
  - `/` → M1 分层摄影方案（当前默认）
  - `/?view=book` → 旧 Three.js 实时书本（对照保留）
  - `/?view=export` → 素材影棚（WebGL 渲染导出）

## 3. 现有素材 —— 视觉不合格的根本原因

| 素材 | 数量 | 性质 |
---|---|---|
| `public/assets/photography/*` | 4 张 | **程序生成占位**（已烙 PLACEHOLDER 角标） |
| 真实摄影 / 三维渲染资产 | **0 张** | ❌ 全部缺失 |
| logo | 1 张 | 白色版 PH 字标（可用） |

**结论**：当前所有「书本」均为 2D 图层或基础几何体，未达到「真实书本」标准。这不是代码调优能解决的——**必须执行 PART 2 资产制作**。

## 4. 功能现状对照（PART 5 状态机）

| 状态 | 现状 |
---|---|
| INTRO_CLOSED | ✅ M1 已有（闭合书+桌面+视差） |
| INTRO_HOVER（微开） | ❌ 未实现 |
| FOCUSING | ✅ 简化版（GSAP scale + 桌面模糊） |
| OPENING | ⚠️ 为交叉淡化，**非空间连续开书**，不合格 |
| READING | ✅ 双页 + 纸纹理 |
| FLIPPING | ✅ StPageFlip 已接入（未做 PART 4 基准测试） |
| CLOSING | ❌ 未实现 |

## 5. 重复代码 / 架构问题

1. **两套纹理生成**：`experience/textures.ts` 与 `DeskScene.tsx` 内联逻辑重复
2. **三套书本实现并存**：`?view=book`（Three.js）、M1（2D 分层）、export 影棚 —— PART 2 定稿后应删除落选路线
3. **两套翻页引擎**：旧 `book/BookViewer.tsx`（CSS rotateY）与 M1 `PageFlipLayer.tsx`（page-flip）并存
4. `globals.css` 混杂两代样式（.book/.sheet 与 .m1-*）
5. 尚无统一状态机模块

## 6. PART 2 起的清理计划（待你确认后执行）

- 保留：Next/TS/GSAP/page-flip、`m1/` 分层架构（作为 Blender 资产的挂载层）
- 删除：旧 `?view=book` Three.js 路线、旧 CSS 翻页组件（或归档至 `legacy/`）
- 新增：`src/state/bookMachine.ts` 状态机、`public/assets/scenes|book|textures|shadows/`
