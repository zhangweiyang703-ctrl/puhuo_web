import type { CSSProperties } from "react";

const art = "/images/m1/";
const chapters = [
  { name: "序言", title: "把 AI 火种，\n点进真实业务。", copy: "普火科技的产品与实践，从企业每天面对的问题展开。", image: "ember.jpg", palette: "ink", caption: "阅读目录：品牌起点、智能客服、智能获客、AI 漫剧、项目案例、行业方案、内容共创。" },
  { name: "品牌起点", title: "予人以火。", copy: "普火取意于普罗米修斯之火。我们和企业一起寻找具体场景，把技术带进业务，再看它能带来怎样的改变。", image: "dunes.jpg", palette: "sand", caption: "借一束光，传一把火。普火，取意于普罗米修斯之火。" },
  { name: "智能客服", title: "听懂问题，\n接住需求。", copy: "客户用自己的话提问。系统识别意图、检索企业知识，复杂问题带着对话记录交给人工。", image: "sound.jpg", palette: "ink", caption: "LucyAI 客服多轮对话示意：追问订单尾号后回复发货状态。" },
  { name: "智能获客", title: "在信号中，\n找到机会。", copy: "从内容触达到客户对话，识别真实意向，分层培育，再把值得跟进的线索交到业务手中。", image: "terrain.jpg", palette: "forest", caption: "自动采集三条公开评论，识别采购咨询与寄样需求。" },
  { name: "AI 漫剧", title: "让故事，\n走进镜头。", copy: "从剧本拆解、角色设定到镜头编排，创作者掌握题材与叙事节奏。", image: "story.jpg", palette: "sand", caption: "输入雨夜骑楼的镜头提示，一键生成漫剧分镜。" },
  { name: "项目案例", title: "从触达，\n到成交。", copy: "无限极益生菌项目，把大健康产品的公域触达、微信承接与成交放在同一条业务路径里观察。", image: "terrain.jpg", palette: "forest", caption: "无限极益生菌项目：763 单成交，成交金额 36 万元。" },
  { name: "行业方案", title: "把服务，\n连接起来。", copy: "面对高咨询量的服务场景，将客户提问、意向判断和人工跟进组织成一段连续的旅程。", image: "dunes.jpg", palette: "sand", caption: "采购比价示例：单件到厂价分别为 2.40 元和 2.35 元。" },
  { name: "内容共创", title: "让内容，\n持续生长。", copy: "从品牌定位与用户问题出发，一起选题、制作、发布和复盘，让下一次创作有据可循。", image: "sound.jpg", palette: "ink", caption: "让下一个故事生长：选题、制作、分发、复盘。" },
];

export const CHAPTER_PAGES_V8 = chapters.flatMap((chapter, index) => {
  const left = String(index * 2 + 1).padStart(2, "0");
  const right = String(index * 2 + 2).padStart(2, "0");
  const media = "/media/folio/" + right;
  return [
    <article key={left} className={`v8-page folio folio-hero folio-${chapter.palette}`}
      style={{ "--folio-image": `url("${art + chapter.image}")` } as CSSProperties}>
      <header><span>普火科技</span><span>{chapter.name}</span></header>
      <div className="folio-intro"><h2>{chapter.title}</h2><p>{chapter.copy}</p></div>
      <footer><span>企业 AI 作品集</span><b>{left}</b></footer>
    </article>,
    <article key={right} className={`v8-page folio-motion ${index === 2 ? "v8-page--service" : ""}`}>
      <video data-book-video="true" src={media + ".mp4"} poster={media + ".jpg"}
        aria-label={chapter.caption} muted playsInline loop preload="none" />
    </article>
  ];
});
