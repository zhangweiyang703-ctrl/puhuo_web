# 素材生产提示词包（AI 写实摄影版）

> 本环境暂无图像生成通道（未配置 `OPENAI_API_KEY`）。
> 以下提示词按《素材生产任务书》逐项整理，可直接粘贴到 Midjourney / 即梦 / GPT-4o / Flux 等工具生成写实摄影版素材。
> 生成后按文件名放入 `public/assets/`，替换影棚导出的程序渲染版。

## 统一风格前缀（每条提示词前加）

```
高端写实静物摄影，电影感布光，深色高级场景，材质真实，奢华但克制，样册/作品集/lookbook 气质，editorial photography，photorealistic —— 
```

## 统一负面提示（每条后加）

```
不要扁平插画，不要廉价 3D 模型感，不要普通网页截图感，不要拼贴海报感，不要电商主图感，不要夸张霓虹科技感，不要卡通感，不要低清晰度，不要假材质，不要廉价 mockup 质感，不要过度饱和，不要杂乱背景 --ar 16:9
```

---

## 1. hero_closed_book_01 / 02 / 03 · 首页闭合封面

```
一本闭合状态的高端品牌宣传册/作品集画册放在深色木质桌面中央，镜头为略微俯视的静物摄影视角。画册封面极简，深色封面材质高级，有细腻纹理和压印品牌 logo 预留区域。场景具有电影感和精品品牌调性，桌面安静克制有空间感，轻微景深，周围少量点缀咖啡杯、钢笔或柔和灯光但不杂乱。重点表现高端封面材质、深色桌面真实木纹、自然阴影和高级品牌摄影感。premium hardcover booklet, luxury brand brochure, closed portfolio on dark wooden desk, moody cinematic lighting, editorial still life, minimal luxury composition
```

备选视角：02 斜侧 45°；03 更近距离特写。

## 2. hero_open_book_top_01 / 02 · 打开俯视空白跨页

```
一本文艺高级的精装宣传册正处于翻开摊平状态，放在深色木质桌面上，镜头为正上方 90° 俯视，画册位于画面中央，构图简洁克制。封面与内页纸张有真实厚度，边缘细节清晰，书脊结构自然，内页为低干扰深灰黑色调留白，页面有细腻纸张质感。环境低照度、安静，光线柔和，有自然阴影与轻微高光。photorealistic, premium editorial photography, open portfolio book, top-down composition, dark wooden desk, cinematic lighting
```

02 为更近版本（画册占画面 85%）。

## 3. hero_open_book_angle_01 / 02 · 斜侧氛围主视觉

```
一册翻开的高端品牌宣传册放在深色桌面上，镜头为略微俯视的斜侧视角。画册有真实厚度、书页层次、装订结构和自然翻页弧度，像奢侈品牌 lookbook 或高端建筑作品集。内页呈现深色高级排版，嵌入大幅摄影图片，有杂志式留白与高级版式。周围少量克制氛围道具：蜡烛、咖啡杯、柔和灯光。luxury editorial book, cinematic still life photography, realistic paper texture, warm moody lighting, elegant composition, photorealistic
```

## 4. page_turn_01 / 02 / 03 · 翻页过程三阶段

统一提示 + 阶段描述：

```
一本精装品牌画册正在进行翻页动作，重点表现页面真实弯曲、纸张厚度、背页、书脊结构、阴影变化和运动中的动态感。深色桌面，低照度电影感，像真实摄影棚拍摄。photorealistic flipbook, realistic page turn, luxury brochure turning pages, editorial product photography, moody lighting, dark desk
```

- 01：页面刚掀起 30°，指尖将离开纸角
- 02：翻到中段 90°，纸张呈明显弧度，背页显现
- 03：即将落下 150°，阴影拉长，下一页隐约可见

## 5. spread_*_01 · 四类空白跨页模板

统一提示 + 版式侧重：

```
写实高端的双页跨页宣传册画面，书本打开展示完整左右双页，页面结构清晰适合嵌入品牌内容。高端杂志/品牌画册风格，真实纸张纹理、轻微弯曲、自然阴影、高质量印刷质感。背景深色桌面，光线柔和克制。open spread brochure, editorial magazine spread, realistic luxury booklet, premium layout template, photorealistic printed pages
```

- `spread_brand_intro_01`：左页大标题+品牌故事区，右页图像区+价值主张
- `spread_product_01`：左页产品大图，右页功能列表+参数区
- `spread_case_study_01`：左页案例数据大数字，右页效果对比图
- `spread_workflow_01`：跨页横向流程时间轴，5 个节点区

## 6. 已嵌入内容的三组产品页样稿

### spread_ai_customer_service_01 · AI 客服

```
高端品牌宣传册双页样稿，主题 AI Customer Service（提升响应效率与转化率）。左页：大标题+副标题+大幅客服场景摄影+意图识别说明；右页：功能列表（客服自动化/意图识别/7×24 响应/多渠道接入）+数据可视化区（响应率 92% / 满意度 4.8）。深色高级调性，克制留白，电影感，像精品品牌作品集而不是 PPT。photorealistic editorial spread, luxury tech brochure, high-end layout
```

### spread_ai_growth_01 · AI 获客

```
高端品牌宣传册双页样稿，主题 AI Growth Engine（用 AI 重构线索获取与销售转化）。左页：大标题+获客漏斗可视化（公域流量→语义筛选→高意向→私域承接）；右页：自动筛选、高意向识别、线索管理说明+数据区（高意向占比 15% / 获客成本 5 元）。深色高级调性，电影感。photorealistic editorial spread, luxury tech brochure
```

### spread_ai_story_01 · AI 漫剧

```
高端品牌宣传册双页样稿，主题 AI Story Studio（从脚本到分镜到视频的一体化生成）。左页：大标题+漫剧分镜故事板式图像序列；右页：剧本/角色/分镜/镜头/生成流程步骤+数据区（产能 10× / 成本 -70%）。深色高级调性，电影感。photorealistic editorial spread, luxury tech brochure
```

## 7. detail_* · 细节特写

```
高端写实静物特写，聚焦品牌宣传册材质细节，深色桌面背景，柔和侧光，真实阴影与材质反射，像奢侈品牌产品摄影。macro editorial product photography, premium book detail, luxury still life
```

- `detail_spine_01`：书脊装订结构、线装纹理、烫印文字
- `detail_page_edge_01`：纸页边缘层次、纸张横截面、克重质感
- `detail_emboss_01`：封面 logo 压印特写、材质凹陷光影

---

## 首轮不理想时的修正指令

```
请重做。当前效果过于平面、像普通 mockup、质感廉价、不像真实高端样册摄影。请重点强化：精装书厚度、页面自然弯曲、真实书脊与装订结构、深色桌面材质、低照度暖光/电影级布光、真实接触阴影、高端 editorial product photography 气质。目标风格：像奢侈品牌 lookbook、建筑作品集、精品出版物摄影，而不是普通科技素材。
```

## 验收自查

1. 一眼像「高端品牌画册摄影」，不是模板站素材
2. 能看清：纸张厚度 / 页面层次 / 书脊结构 / 页面弯曲 / 桌面材质
3. 有电影感光影、阴影过渡、柔和高光、低照度氛围
4. 构图克制，有高级留白，不杂乱
5. 双页模板真的能放内容（有明确标题区/正文区/图像区）
