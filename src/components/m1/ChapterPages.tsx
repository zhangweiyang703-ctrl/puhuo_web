"use client";

import { PHOTO_LAYERS } from "@/lib/photo-assets";
import EditorialMotionFrame from "./EditorialMotionFrame";

/* PUHUO V6 · 七章完整宣传册页面（16页 = 扉页跨页 + 7章节跨页）
   设计语言：编辑式排版 · 大面积留白 · 每章独立配色 · 中文 · puhuo */

type Ch = {
  id: string; no: string; word: string; cap: string; body: string;
  tags: string[]; accent: string; paper: string; ink: string; soft: string;
  media?: { kind: "video" | "img"; src: string; label: string };
  bullets?: string[]; stats?: [string, string][];
};

const CH: Ch[] = [
  { id: "brand", no: "壹", word: "予人以火", cap: "从神话之火，到产业之光",
    body: "远古一粒火种，让人类告别长夜。普火承此信念，以技术为薪，以场景为焰，把先进之火带进真实产业。不止点燃，更守其长明。",
    tags: ["技术自研", "场景落地", "生态共燃"], accent: "#B08A4F", paper: "#F4F0E6", ink: "#2B2620", soft: "#6E6659",
    media: { kind: "video", src: "/videos/m1-spark.mp4", label: "火种 · 动态影像" },
    bullets: ["AI 客服 · 让服务更懂客户", "AI 获客 · 让增长可被计算", "AI 漫剧 · 让故事自己生长"] },
  { id: "service", no: "贰", word: "AI 客服", cap: "对话即服务",
    body: "普火AI客服基于大语言模型，读懂语境与情绪，秒级应答高频咨询；复杂问题无缝转接人工，全程留痕可溯。7×24小时在线，越对话，越懂客户。",
    tags: ["语境理解", "秒级应答", "无缝转人工"], accent: "#1F3A5F", paper: "#F1EFE9", ink: "#263342", soft: "#7C8794",
    media: { kind: "video", src: "/videos/ai-service-flow.mp4", label: "对话流 · 动态影像" },
    bullets: ["智能对话 · 语境与情绪理解", "企业知识库 · 秒级检索", "人机协同 · 无缝转接"] },
  { id: "growth", no: "叁", word: "AI 获客", cap: "让增长可被计算",
    body: "以智能外呼与线索管理重构获客链路：自动触达、智能筛选、分层培育，把每一次对话沉淀为可运营的客户资产。",
    tags: ["智能外呼", "线索分级", "自动化培育"], accent: "#B4532A", paper: "#F3EFE7", ink: "#2E2A26", soft: "#8A7E72",
    media: { kind: "video", src: "/videos/lead-gen.mp4", label: "外呼链路 · 动态影像" },
    bullets: ["智能外呼 · 海量触达", "线索管理 · 分级流转", "转化追踪 · 全程留痕"] },
  { id: "drama", no: "肆", word: "AI 漫剧", cap: "一页剧本，一部漫剧",
    body: "四步成剧——剧本解析、分镜生成、角色演绎、成片合成。本页播放的，仅是一次生成的样貌；题材、风格、篇幅，由你的故事定义。",
    tags: ["角色一致性", "情绪级配音", "篇幅不设限"], accent: "#8C3B2E", paper: "#F5F0E8", ink: "#332B24", soft: "#8C8177",
    media: { kind: "video", src: "/videos/drama-demo.mp4", label: "漫剧成片 · 真实生成" },
    bullets: ["剧本 → 分镜 → 角色 → 成片"] },
  { id: "case1", no: "伍", word: "真实，即说服力", cap: "无限极益生菌 · 从触达到成交",
    body: "真实案例｜单场投放：6560人次精准触达，沉淀160+微信用户，成交763单，GMV达36万元，获客成本仅5–6元。每一个数字，皆可回溯验证。",
    tags: ["精准触达", "私域沉淀", "低成本获客"], accent: "#3E6B4F", paper: "#F2EFE8", ink: "#26312B", soft: "#7A857D",
    stats: [["6560", "人次触达"], ["160+", "微信沉淀"], ["763", "成交订单"], ["36万", "GMV（元）"], ["5–6元", "获客成本"]] },
  { id: "case2", no: "陆", word: "深耕行业", cap: "【演示案例】从场景到价值",
    body: "面对复杂的行业语境，我们以需求为原点，以场景为边界，构建可生长的解决方案体系。本页内容为版式演示，正式案例与数据待客户素材确认后呈现。",
    tags: ["需求洞察", "方案定制", "长期陪跑"], accent: "#41546E", paper: "#F1EEE9", ink: "#28303C", soft: "#7C8593",
    media: { kind: "img", src: "/images/m1/p04-growth.jpg", label: "影棚静物 · 版式演示" } },
  { id: "case3", no: "柒", word: "共同生长", cap: "通用能力，长出行业的形状",
    body: "本页为演示样张，正式案例素材整理中。届时将完整呈现行业背景、真实痛点、实施路径与量化成果，以真实项目，回应真实问题。",
    tags: ["场景洞察", "方案共创", "价值闭环"], accent: "#6E4152", paper: "#F2EFE9", ink: "#332830", soft: "#857A81",
    media: { kind: "img", src: "/images/m1/p06-together.jpg", label: "影棚静物 · 版式演示" } },
];

/* V7 · AI 客服右页：动态影像(≤30%) + 产品UI小模块(≤30%) + 能力说明 */
function ServiceRightV7({ c }: { c: Ch }) {
  return (
    <div className="m1-page" style={{ backgroundImage: `url(${PHOTO_LAYERS.paperTexture.path})`, ["--accent" as string]: c.accent, ["--paper" as string]: c.paper, ["--ink" as string]: c.ink, ["--soft" as string]: c.soft }}>
      <span className="m1-page-no font-mono">04</span>
      <div className="m1-edit" style={{ gap: 10 }}>
        <EditorialMotionFrame
          src="/videos/m1-desk.mp4"
          label="服务现场 · 动态影像（待授权替换）"
          accent={c.accent}
        />
        <div className="v7-ui" aria-label="AI 客服系统（前端演示）">
          <div className="v7-ui-head">
            <span className="ai-logo">puhuo</span>
            <span>客服工作台 · 演示</span>
          </div>
          <ul className="v7-ui-list">
            <li><i style={{ background: c.accent }} /><span>客户会话 · 语境理解</span><em>在线</em></li>
            <li><i style={{ background: c.accent }} /><span>企业知识库 · 秒级检索</span><em>1,284 条</em></li>
            <li><i style={{ background: c.accent }} /><span>人工协同 · 无缝转接</span><em>就绪</em></li>
          </ul>
          <p className="v7-ui-note">前端演示数据，非真实业务</p>
        </div>
      </div>
      <span className="m1-page-foot font-mono">puhuo</span>
    </div>
  );
}

function Left({ c, idx }: { c: Ch; idx: number }) {
  return (
    <div className="m1-page" style={{ backgroundImage: `url(${PHOTO_LAYERS.paperTexture.path})`, ["--accent" as string]: c.accent, ["--paper" as string]: c.paper, ["--ink" as string]: c.ink, ["--soft" as string]: c.soft }}>
      <span className="m1-page-no font-mono">{String(idx * 2 - 1).padStart(2, "0")}</span>
      <div className="m1-edit" style={{ alignItems: "flex-start", textAlign: "left", gap: 14 }}>
        <span className="ch-no">{c.no}</span>
        <h2 className="m1-edit-word" style={{ fontSize: "clamp(34px, 4.6vw, 62px)" }}>{c.word}</h2>
        <p className="m1-edit-cap" style={{ textAlign: "left", textIndent: 0, letterSpacing: "0.22em" }}>{c.cap}</p>
        <p className="ch-body">{c.body}</p>
        <ul className="ai-tags" style={{ justifyContent: "flex-start" }}>
          {c.tags.map(t => <li key={t} style={{ borderColor: c.accent + "55", background: c.paper }}>{t}</li>)}
        </ul>
      </div>
      <span className="m1-page-foot font-mono">puhuo · 数字宣传册</span>
    </div>
  );
}

function Right({ c, idx }: { c: Ch; idx: number }) {
  return (
    <div className="m1-page" style={{ backgroundImage: `url(${PHOTO_LAYERS.paperTexture.path})`, ["--accent" as string]: c.accent, ["--paper" as string]: c.paper, ["--ink" as string]: c.ink, ["--soft" as string]: c.soft }}>
      <span className="m1-page-no font-mono">{String(idx * 2).padStart(2, "0")}</span>
      <div className="m1-edit" style={{ gap: 12 }}>
        {c.media && (
          <figure className="m1-photo" aria-label={c.media.label}>
            {c.media.kind === "video" ? (
              <video src={c.media.src} muted loop playsInline preload="metadata" controls controlsList="nofullscreen" className="ch-media" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={c.media.src} alt={c.media.label} draggable={false} />
            )}
            <figcaption className="font-mono">{c.media.label}</figcaption>
          </figure>
        )}
        {c.stats && (
          <ul className="ch-stats">
            {c.stats.map(([n, l]) => (
              <li key={l}><strong style={{ color: c.accent }}>{n}</strong><span>{l}</span></li>
            ))}
          </ul>
        )}
        {c.bullets && (
          <ul className="ch-bullets">
            {c.bullets.map(b => <li key={b}><i style={{ background: c.accent }} />{b}</li>)}
          </ul>
        )}
      </div>
      <span className="m1-page-foot font-mono">puhuo</span>
    </div>
  );
}

export const CHAPTER_PAGES = [
  <div key="l0" className="m1-page" style={{ backgroundImage: `url(${PHOTO_LAYERS.paperTexture.path})` }}>
    <span className="m1-page-no font-mono">00</span>
    <div className="m1-edit">
      <span className="ai-logo" style={{ fontSize: "clamp(40px,5vw,64px)" }}>puhuo</span>
      <p className="m1-edit-cap">企业 AI 落地操作系统 · 数字宣传册</p>
      <p className="ch-body" style={{ maxWidth: "70%" }}>让先进之火，进入真实产业。</p>
    </div>
    <span className="m1-page-foot font-mono">puhuo</span>
  </div>,
  <div key="r0" className="m1-page" style={{ backgroundImage: `url(${PHOTO_LAYERS.paperTexture.path})` }}>
    <span className="m1-page-no font-mono">01</span>
    <div className="m1-edit" style={{ alignItems: "flex-start", textAlign: "left" }}>
      <p className="m1-edit-cap" style={{ textAlign: "left", textIndent: 0 }}>目 录</p>
      <ol className="ch-toc">
        {CH.map(c => <li key={c.id}><b style={{ color: c.accent }}>{c.no}</b><span>{c.word}</span><em>{c.cap.replace("【演示案例】", "演示 · ")}</em></li>)}
      </ol>
    </div>
    <span className="m1-page-foot font-mono">目录 · CONTENTS</span>
  </div>,
  ...CH.flatMap((c, i) => [
      <Left key={"l" + c.id} c={c} idx={i + 1} />,
      c.id === "service"
        ? <ServiceRightV7 key={"r" + c.id} c={c} />
        : <Right key={"r" + c.id} c={c} idx={i + 1} />
    ]),
];
