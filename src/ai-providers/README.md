# 普火双模型适配层

本项目生产系统**只允许两个模型**：

| 模型 | 职责 | 通道 |
|---|---|---|
| `glm-5.3` | 唯一文本/代码模型：文案、页面代码、任务规划 | 智谱直连（无降级、无备用模型） |
| `MiniMax-H3` | 唯一视频模型：文生视频/图生视频 | `api.minimaxi.com /v2/video_generation`（异步任务） |

## 硬性规则
1. 禁止接入 DeepSeek、CogView 或任何第三模型。
2. 任一模型失败 → 停止任务并报告，**不得切换其他模型**。
3. 密钥只从服务端环境变量读取（`GLM_API_KEY` / `MINIMAX_API_KEY`），禁止进前端包、禁止进 Git。
4. MiniMax 付费生成默认关闭，必须显式授权（`authorizePaidVideo()`）。
5. 视频任务幂等：同一 prompt_hash 只允许提交一次，重跑只恢复轮询。

## 静态图片策略
两模型均无已验证的图片生成能力 → 静态视觉资产走：
已有企业素材 / Blender 渲染 / SVG / CSS / Canvas / MiniMax 视频关键帧提取。
详见 `E:\puhuowork\two\docs\ai-production\STATIC_ASSET_STRATEGY.md`。
