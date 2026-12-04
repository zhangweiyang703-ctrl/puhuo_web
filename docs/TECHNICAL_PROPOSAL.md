# PART 1 · 技术方案（TECHNICAL PROPOSAL）

## 总原则

技术选型服务视觉效果：**真实感来自预渲染资产，交互感来自 GSAP + 翻页引擎**，网页端不做实时书本建模。

## 1. 场景层（PART 2–3）

**Blender 统一场景**（同一文件、同一光照、同一材质）输出：

| 资产 | 用途 | 驱动方式 |
---|---|---|
| 状态静帧 A–E（闭合/微开/半开/全开/稳定阅读） | S0/S1/S5 关键帧 | CSS/GSAP 图层切换 |
| `seq_hover` 24–36 帧（A↔B 可逆） | Hover 微开/回落 | GSAP 逐帧 scrub（可暂停、可逆向） |
| `seq_open` 60–90 帧（B→E） | 聚焦开书 | GSAP 逐帧 scrub 或 WebM |
| 接触阴影 alpha 序列 | 叠加在桌面层 | GSAP 同步 |

- 一次性过渡可评估 WebM（体积小、不能逆向）；**需要鼠标控制进度的必须用帧序列**
- 阅读状态下的左右双页在 Blender 中只渲染「空纸面」，产品内容用 HTML 叠加（保证可编辑）

## 2. 阅读层（PART 4）

- 先测 StPageFlip（10 项测试清单见总控指令）
- 不达标 → Three.js 弯曲纸面：细分网格 + 非线性弯曲 + 双面 UV + 动态阴影
- 输出 `FLIP_ENGINE_BENCHMARK.md` 对比报告后选型

## 3. 状态机（PART 5）

`INTRO_CLOSED → INTRO_HOVER ⇄ → FOCUSING → OPENING → READING ⇄ FLIPPING → CLOSING → INTRO_CLOSED`

每个状态定义进入/退出条件、允许操作、时长、完成态；冲突防护按总控清单逐条实现（防重复触发、防误合书、视频切页暂停、失焦暂停、reduced-motion）。

## 4. 性能与交付（PART 6–7）

- 素材 WebP/AVIF + srcset（1440/1920/2560）
- 帧序列懒加载：仅 INTRO 状态预载 hover 序列，开书序列在 FOCUSING 时预载
- 移动端竖屏单页模式（非缩放）

## 5. 风险与对策

| 风险 | 对策 |
---|---|
| Cycles CPU 渲染慢 | 先小样定机位 → 分辨率分段渲染；夜间批量出图 |
| page-flip 弯曲上限 | PART 4 提前验证，备选 WebGL 曲面 |
| 沙箱无法录屏 | 验收用页面内置「帧序列导出」+ 你手动录屏（Win+G） |
| 帧序列体积 | 720p WebP 序列起步，关键状态出 1080p |
