# PUHUO V8 源码与视觉资产审计

审计对象：用户上传的 `puhuo-brochure-源码-20261111.zip`

## 1. 项目结构

- Next.js 14.2.15
- React 18.3.1
- TypeScript 5.6.3
- GSAP 3.12.5
- PageFlip 2.0.7
- Playwright 1.65

首页默认进入 `M1Stage`，`/m1` 也进入同一页面。

## 2. 当前视觉基底问题

以下资源在 `src/lib/photo-assets.ts` 中全部标记为 `placeholder`：

- `desk_walnut_placeholder.jpg`
- `book_closed_placeholder.png`
- `book_open_base_placeholder.png`
- `paper_texture_placeholder.jpg`

其中：
- 桌面纹理是程序合成的重复木纹；
- 合书封面是程序绘制的灰色封面，并带有 PF 占位标识；
- 打开书底座是程序合成的空白双页；
- 纸张纹理是高密度随机斑点。

这些资源不应继续作为正式视觉基底。

## 3. 已有视频资产检查

| 文件 | 时长 | 抽帧观察 | V8 用途 |
|---|---:|---|---|
| `m1-desk.mp4` | 约 4.46 秒 | 胡桃木桌面与桌面物件 | 环境动态背景 |
| `m1-spark.mp4` | 约 4.46 秒 | 蓝色空间中的火种意象 | 品牌章节 |
| `ai-service-flow.mp4` | 约 4.46 秒 | 蓝色抽象图标与节点 | AI 客服局部动态示意 |
| `lead-gen.mp4` | 约 4.46 秒 | 桌面手机与触达视觉 | AI 获客局部动态示意 |
| `drama-demo.mp4` | 约 30.47 秒 | 房产展示空间中的人物 | 与 AI 漫剧主题不匹配，V8 不使用 |

## 4. V8 的视觉实现边界

V8 采用：
- 现有 MiniMax 桌面视频作为动态环境；
- HTML/CSS 构建封面、书脊、纸页层级；
- PageFlip 负责双页翻阅；
- HTML/CSS 负责中文排版和产品示意；
- 现有合适的视频只作为页面局部动态影像。

V8 不会把程序渐变或噪点宣称为真实摄影材质。当前上传包没有真正的合书摄影和打开书摄影资产；如果后续需要达到完全摄影级的实体书质感，仍需补充真实摄影或统一场景渲染资产。
