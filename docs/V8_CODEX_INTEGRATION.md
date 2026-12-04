# PUHUO V8 · Codex 集成任务书

项目工作目录：`E:\puhuowork\two`

本补丁由 ChatGPT 根据用户上传的项目源码直接编写。Codex 的职责是**精确集成、解决工程兼容、运行和测试**，不是重新设计。

## 一、集成前检查

1. 在 `E:\puhuowork\two` 下定位实际包含 `package.json` 的 Next.js 项目根目录。
2. 运行 `git status --short`（如果项目使用 Git），记录当前改动。
3. 备份本补丁将覆盖的文件：
   - `src/app/page.tsx`
   - `src/app/layout.tsx`
   - `src/app/m1/page.tsx`
   - `src/components/m1/PageFlipLayer.tsx`
4. 不删除旧版 `M1Stage.tsx`、`ChapterPages.tsx`、`DeskBackground.tsx`、`BookBase.tsx`，保留回滚能力。
5. 不修改 GLM / MiniMax API 配置，不调用任何付费生成接口。

## 二、精确集成

将补丁中的文件按原目录结构复制到项目根目录，允许覆盖上述四个备份文件：

新增：
- `src/components/m1/M1StageV8.tsx`
- `src/components/m1/ChapterPagesV8.tsx`
- `src/app/m1-v8.css`
- `public/assets/photography/v8-desk-poster.jpg`
- `public/assets/photography/v8-spark-poster.jpg`
- `public/assets/photography/v8-service-poster.jpg`
- `public/assets/photography/v8-growth-poster.jpg`

更新：
- `src/components/m1/PageFlipLayer.tsx`
- `src/app/page.tsx`
- `src/app/m1/page.tsx`
- `src/app/layout.tsx`

新增文档：
- `docs/V8_VISUAL_AUDIT.md`
- `docs/V8_ASSET_MANIFEST.md`
- `docs/V8_CODEX_INTEGRATION.md`

## 三、集成纪律

- 不重写 V8 组件。
- 不改动 V8 的颜色、构图、文案和 CSS 设计。
- 不用旧的 `PHOTO_LAYERS` 图片覆盖 V8 新结构。
- 不重新生成程序木纹、随机噪点纸张或 PF 封面。
- 不调用 GLM 生成另一套 UI。
- 不调用 MiniMax 付费视频生成。
- 不删旧版组件。
- 如果编译失败，只修复真实的类型、导入或兼容错误；不要借机改设计。
- 如果浏览器显示异常，先提供截图、控制台和 DOM 证据，再做最小修复。

## 四、运行与验收

在项目根目录执行：

```powershell
npm run typecheck
npm run build
npm run dev
```

使用 Playwright，至少测试：

1. `/` 合书封面。
2. 鼠标悬停封面。
3. 点击打开。
4. 内封与目录。
5. AI 客服跨页。
6. AI 获客跨页。
7. AI 漫剧跨页。
8. 三个案例/行业章节。
9. 左右翻页按钮。
10. 键盘左右方向键。
11. 返回封面。
12. 视频只在当前跨页播放，切页后暂停。

必须验证：
- 页面数量为 16 页 / 8 个双页跨页；
- 页码指示器显示 01 / 08 至 08 / 08；
- 16 张页面都不是空白；
- 视频路径无 404；
- 不出现 `PLACEHOLDER`、`PF` 假标识、旧素材状态 HUD；
- 所有用户可见文字为中文，品牌标识仅保留 `puhuo`；
- 开发环境和生产构建均通过。

可以先执行：

```powershell
node scripts/pw-v8-verify.js
```

脚本默认使用系统 Edge，输出到 `E:/puhuowork/two/docs/final-preview/v8/`。如果项目实际目录不同，可设置 `V8_EVIDENCE` 环境变量。

截图保存到：

`docs/final-preview/v8/`

输出：

`docs/final-preview/V8_INTEGRATION_REPORT.md`

## 五、停止条件

完成集成和测试后停止。

不要继续扩展案例内容，不要擅自生成漫剧视频，不要批量生成其他资产。

把以下内容交给负责人：
- 实际运行地址；
- typecheck/build 结果；
- 1440×900 封面截图；
- AI 客服跨页截图；
- AI 获客跨页截图；
- AI 漫剧跨页截图；
- Playwright 报告。

本轮目标是让 ChatGPT 编写的 V8 代码原样进入项目并真实运行。
