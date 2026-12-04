# PUHUO V8 代码补丁

本补丁基于用户上传的 `puhuo-brochure` 源码制作。

## 集成方式
将本补丁中的目录结构合并到 Next.js 项目根目录（即包含 `package.json` 的目录）。

详细步骤见：
`docs/V8_CODEX_INTEGRATION.md`

## 主要变化
- 新增 M1StageV8 与 16 张中文宣传册页面。
- 默认首页、`/m1`、`?view=book` 切换到 V8。
- 保留旧版 M1 组件作为回滚路径。
- 更新 PageFlip 的页数、严格模式重建、视频按当前跨页播放/离页暂停。
- 使用已有 MiniMax 视频作为环境与局部动态资产，并附带视频抽帧 poster。
- 新增独立 V8 CSS，不需要增加 npm 依赖。

## 注意
本补丁不包含 node_modules，不包含用户原视频，也不包含新的付费生成资产。
V8 采用 HTML/CSS 构建封面和打开书本结构；它不会把当前占位 PNG 冒充真实摄影资产。
