# PART 1 · 素材清单（ASSET MANIFEST）

> 状态：全部 ❌ 缺失。现有 `public/assets/photography/` 4 张程序占位将在 PART 2 交付后退役。

## scenes/ —— 统一场景状态帧（Blender 渲染）

| 文件 | 状态 | 分辨率 | 用途 |
---|---|---|---|
| `state_A_closed.jpg` | 闭合 | 2560×1600 + 1920×1080 + 1440×900 | S0 初始 |
| `state_B_cracked.jpg` | 封面抬起 10° | 同上 | S1 Hover |
| `state_C_half.jpg` | 封面 90° | 同上 | 开书中途校验 |
| `state_D_open.jpg` | 全开瞬间 | 同上 | S4 末帧 |
| `state_E_reading.jpg` | 稳定双页（空纸面） | 同上 | S5 阅读底座 |
| `seq_hover/####.webp` | A↔B 24–36 帧 | 1440×900 | 可逆 Hover |
| `seq_open/####.webp` | B→E 60–90 帧 | 1440×900 | 开书时间轴 |

## book/ —— 书本部件

| 文件 | 说明 |
|---|---|
| `cover_front.png` | 封面正面（透明底，压印 logo） |
| `cover_back.png` | 封底 |
| `spine.png` | 书脊立面向 |
| `page_edge.png` | 纸页边缘层叠条 |

## textures/ —— PBR 纹理

| 文件 | 通道 |
---|---|
| `walnut_diffuse / roughness / normal` | 桌面胡桃木三件套 |
| `cloth_cover_diffuse / roughness / normal` | 封面布纹三件套 |
| `paper_fiber.jpg` | 纸张纤维（可平铺） |
| `paper_dark.jpg` | 深炭灰内页纸（参考视频色调） |

## shadows/

| 文件 | 说明 |
|---|---|
| `contact_closed.png` | 闭合态接触阴影（透明底） |
| `contact_open.png` | 打开态接触阴影 |
| `page_cast.png` | 翻页投影贴片 |

## 生产路线（三选一，待你决策）

| 路线 | 前置条件 | 我能否独立完成 | 质量预期 |
---|---|---|---|
| **A. Blender 统一场景**（总控首选） | 下载便携版 Blender ≈300MB（网络已授权） | ✅ 可独立完成（建模/材质/布光/Cycles 渲染/出帧全脚本化） | ★★★★★ 摄影级、状态绝对一致 |
| B. AI 图像生成 | 你配置 OPENAI_API_KEY | ✅（key 到位后） | ★★★★ 静帧极佳，序列一致性难保证 |
| C. 实拍素材 | 你提供按 MANIFEST 规格拍摄的照片 | ❌ 依赖拍摄 | ★★★★★（取决于摄影师） |
