"use client";

import type { CSSProperties, ReactNode } from "react";

type Theme = "brand" | "service" | "growth" | "drama" | "case" | "industry" | "content";

const THEME: Record<Theme, { paper: string; ink: string; accent: string; muted: string }> = {
  brand:    { paper: "#F1EBDD", ink: "#26352D", accent: "#A47B43", muted: "#777466" },
  service:  { paper: "#E9EEF0", ink: "#253746", accent: "#607F91", muted: "#75838A" },
  growth:   { paper: "#E9EEE6", ink: "#2D4035", accent: "#6C8767", muted: "#788579" },
  drama:    { paper: "#F0E6E2", ink: "#462F32", accent: "#A65C4C", muted: "#8C7774" },
  case:     { paper: "#F1EDE3", ink: "#344437", accent: "#72865F", muted: "#7B806F" },
  industry: { paper: "#E8EDF0", ink: "#2D3C4C", accent: "#6D879B", muted: "#788692" },
  content:  { paper: "#F0E8E8", ink: "#473943", accent: "#9A7180", muted: "#8B7A83" },
};

function Page({
  no, chapter, theme, float, children, side = "left", className = ""
}: {
  no: string;
  chapter: string;
  theme: Theme;
  float: string;
  children: ReactNode;
  side?: "left" | "right";
  className?: string;
}) {
  const t = THEME[theme];
  const style = {
    "--v8-paper": t.paper,
    "--v8-ink": t.ink,
    "--v8-accent": t.accent,
    "--v8-muted": t.muted,
  } as CSSProperties;

  return (
    <article className={`v8-page v8-page--${theme} v8-page--${side} ${className}`} style={style}>
      <span className="v8-page-float" aria-hidden="true">{float}</span>
      <header className="v8-page-head">
        <span className="v8-page-brand">puhuo</span>
        <span className="v8-page-chapter">{chapter}</span>
      </header>
      <span className="v8-page-number">{no}</span>
      <div className="v8-page-body">{children}</div>
      <footer className="v8-page-foot">
        <span>普火科技 · 企业 AI 作品集</span>
        <span>{no.padStart(2, "0")}</span>
      </footer>
    </article>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="v8-eyebrow"><i />{children}</div>;
}

function VideoPlate({
  src, poster, label, className = ""
}: { src: string; poster: string; label: string; className?: string }) {
  return (
    <figure className={`v8-video-plate ${className}`}>
      <video
        data-book-video="true"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
      />
      <figcaption>
        <span>{label}</span>
        <span>动态影像</span>
      </figcaption>
    </figure>
  );
}

function MiniSystem({
  title, rows, accentLabel = "运行中"
}: { title: string; rows: [string, string][]; accentLabel?: string }) {
  return (
    <section className="v8-system-card" aria-label={`${title}界面示意`}>
      <div className="v8-system-top">
        <span className="v8-system-dot" />
        <strong>{title}</strong>
        <em>{accentLabel}</em>
      </div>
      <div className="v8-system-rows">
        {rows.map(([name, value], i) => (
          <div className="v8-system-row" key={name}>
            <span className="v8-system-index">0{i + 1}</span>
            <span>{name}</span>
            <b>{value}</b>
          </div>
        ))}
      </div>
      <div className="v8-system-caption">产品能力示意 · 非实时业务数据</div>
    </section>
  );
}

function FlowRail({ steps }: { steps: string[] }) {
  return (
    <div className="v8-flow-rail">
      {steps.map((step, i) => (
        <div className="v8-flow-step" key={step}>
          <span>{String(i + 1).padStart(2, "0")}</span>
          <b>{step}</b>
          {i < steps.length - 1 && <i aria-hidden="true">→</i>}
        </div>
      ))}
    </div>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="v8-metric">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

const TAGS = ({ items }: { items: string[] }) => (
  <ul className="v8-tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>
);

export const CHAPTER_PAGES_V8: ReactNode[] = [
  // 01 · 内封
  <Page key="intro-left" no="01" chapter="序 · 品牌" theme="brand" float="火">
    <div className="v8-intro-mark">puhuo</div>
    <Eyebrow>普火科技 · 企业 AI 数字作品集</Eyebrow>
    <h1 className="v8-display-title">把 AI 火种，<br /><em>点进真实业务。</em></h1>
    <p className="v8-lead">让先进技术离开演示现场，进入每一天的经营与服务。</p>
    <div className="v8-signature"><span />广州普火科技有限公司</div>
  </Page>,
  <Page key="intro-right" no="02" chapter="阅读索引" theme="brand" float="目录" side="right">
    <Eyebrow>阅读索引</Eyebrow>
    <h2 className="v8-section-title">从一个场景，<br />看见更多可能。</h2>
    <ol className="v8-contents">
      <li><b>壹</b><span>品牌起点</span><small>把火种带进真实产业</small></li>
      <li><b>贰</b><span>AI 客服</span><small>让每一次服务更懂客户</small></li>
      <li><b>叁</b><span>AI 获客</span><small>让增长变得可衡量</small></li>
      <li><b>肆</b><span>AI 漫剧</span><small>让创意成为内容产能</small></li>
      <li><b>伍</b><span>项目案例</span><small>从触达到成交</small></li>
      <li><b>陆</b><span>行业方案</span><small>从场景出发解决问题</small></li>
      <li><b>柒</b><span>内容共创</span><small>让品牌持续生长</small></li>
    </ol>
    <p className="v8-small-note">建议从左向右翻阅，了解普火的产品与实践。</p>
  </Page>,

  // 02 · 品牌
  <Page key="brand-left" no="03" chapter="壹 · 品牌起点" theme="brand" float="起点">
    <Eyebrow>品牌故事</Eyebrow>
    <h2 className="v8-display-title">予人以火，<br /><em>照见新可能。</em></h2>
    <p className="v8-body-copy">普火，取意于普罗米修斯之火。我们相信，技术的价值不在于被展示，而在于真正进入场景、解决问题，并持续创造价值。</p>
    <blockquote className="v8-quote">先点燃一个真实场景，<br />再让改变持续发生。</blockquote>
    <TAGS items={["技术落地", "场景共创", "长期价值"]} />
  </Page>,
  <Page key="brand-right" no="04" chapter="壹 · 品牌起点" theme="brand" float="长明" side="right">
    <VideoPlate src="/videos/m1-spark.mp4" poster="/assets/photography/v8-spark-poster.jpg" label="火种 · 品牌意象" className="v8-video-brand" />
    <div className="v8-right-copy">
      <Eyebrow>品牌理念</Eyebrow>
      <h3>不止点燃，<br />更守其长明。</h3>
      <p>以技术为薪，以场景为焰，把先进之火交到每一家企业手里。</p>
      <div className="v8-three-values">
        <div><b>01</b><span>进得去业务</span></div>
        <div><b>02</b><span>算得清价值</span></div>
        <div><b>03</b><span>用得起来</span></div>
      </div>
    </div>
  </Page>,

  // 03 · AI 客服
  <Page key="service-left" no="05" chapter="贰 · AI 客服" theme="service" float="应答">
    <Eyebrow>AI 客服</Eyebrow>
    <h2 className="v8-display-title">让每一次服务，<br /><em>都更懂客户。</em></h2>
    <p className="v8-body-copy">从重复回答走向主动承接。理解客户真正的问题，在合适的时刻给出准确回应；复杂问题交给人工，服务过程始终有迹可循。</p>
    <div className="v8-pull-stat"><strong>7×24</strong><span>全天候智能接待</span></div>
    <TAGS items={["语境理解", "知识库问答", "人工协同"]} />
  </Page>,
  <Page key="service-right" no="06" chapter="贰 · AI 客服" theme="service" float="对话" side="right">
    <Eyebrow>从应答到服务</Eyebrow>
    <VideoPlate src="/videos/ai-service-flow.mp4" poster="/assets/photography/v8-service-poster.jpg" label="智能意图识别 · 动态演示" className="v8-video-service" />
    <MiniSystem
      title="智能客服工作台"
      rows={[
        ["客户意图识别", "已识别"],
        ["企业知识检索", "命中知识"],
        ["复杂问题转接", "人工接力"],
      ]}
    />
    <p className="v8-caption-note">从识别、应答到协同，让每一次沟通都有下一步。</p>
  </Page>,

  // 04 · AI 获客
  <Page key="growth-left" no="07" chapter="叁 · AI 获客" theme="growth" float="增长">
    <Eyebrow>AI 获客</Eyebrow>
    <h2 className="v8-display-title">让增长，<br /><em>变得可被计算。</em></h2>
    <p className="v8-body-copy">从公域内容与客户对话中识别真实意向，自动分层、持续培育，再把高价值线索交给合适的人跟进。</p>
    <div className="v8-growth-equation">
      <span>触达</span><i>＋</i><span>识别</span><i>＋</i><span>承接</span><i>＝</i><b>增长</b>
    </div>
    <TAGS items={["智能外呼", "线索分级", "自动培育"]} />
  </Page>,
  <Page key="growth-right" no="08" chapter="叁 · AI 获客" theme="growth" float="线索" side="right">
    <Eyebrow>从信号到机会</Eyebrow>
    <VideoPlate src="/videos/lead-gen.mp4" poster="/assets/photography/v8-growth-poster.jpg" label="线索触达 · 动态演示" className="v8-video-growth" />
    <div className="v8-right-copy v8-growth-copy">
      <h3>让每一次触达，<br />都留下有效信号。</h3>
      <FlowRail steps={["发现", "识别", "分层", "跟进"]} />
      <p>把零散的客户信号，沉淀为可以持续运营的线索资产。</p>
    </div>
  </Page>,

  // 05 · AI 漫剧
  <Page key="drama-left" no="09" chapter="肆 · AI 漫剧" theme="drama" float="叙事">
    <Eyebrow>AI 漫剧</Eyebrow>
    <h2 className="v8-display-title">让创意，<br /><em>成为内容产能。</em></h2>
    <p className="v8-body-copy">从一个故事出发，完成剧本拆解、镜头设计、角色演绎与成片组织。让创作者把时间留给表达，把重复工作交给工具。</p>
    <blockquote className="v8-quote">一页剧本，<br />可以长成一部作品。</blockquote>
    <TAGS items={["剧本解析", "分镜设计", "角色一致性"]} />
  </Page>,
  <Page key="drama-right" no="10" chapter="肆 · AI 漫剧" theme="drama" float="成片" side="right">
    <Eyebrow>从剧本到成片</Eyebrow>
    <div className="v8-storyboard" aria-label="AI 漫剧生产流程示意">
      <div className="v8-story-frame v8-story-frame--one"><span>01</span><b>剧本</b><small>故事与人物</small></div>
      <div className="v8-story-frame v8-story-frame--two"><span>02</span><b>分镜</b><small>镜头与节奏</small></div>
      <div className="v8-story-frame v8-story-frame--three"><span>03</span><b>角色</b><small>形象与演绎</small></div>
      <div className="v8-story-frame v8-story-frame--four"><span>04</span><b>成片</b><small>画面与声音</small></div>
    </div>
    <div className="v8-right-copy">
      <h3>把创作流程，<br />变成可复用的生产线。</h3>
      <p>题材、画风、篇幅与叙事节奏，由创作者定义；工具负责把想法推进到可交付的内容。</p>
      <div className="v8-note-rule">流程示意 · 非真实客户成片展示</div>
    </div>
  </Page>,

  // 06 · 真实案例
  <Page key="case-left" no="11" chapter="伍 · 项目案例" theme="case" float="实证">
    <Eyebrow>项目案例</Eyebrow>
    <h2 className="v8-display-title">真实，<br /><em>才有说服力。</em></h2>
    <p className="v8-body-copy">一次围绕大健康产品的公域触达与私域承接实践。把用户触达、线索沉淀与成交结果放在同一条链路里观察。</p>
    <div className="v8-case-client"><span>项目案例</span><b>无限极益生菌</b><small>大健康 · 公域获客与客服承接</small></div>
    <p className="v8-small-note">案例数据来自现有项目材料，正式对外发布前请客户确认统计口径。</p>
  </Page>,
  <Page key="case-right" no="12" chapter="伍 · 项目案例" theme="case" float="成果" side="right">
    <Eyebrow>项目成果</Eyebrow>
    <h3 className="v8-case-heading">从触达到成交，<br />让每一步都有记录。</h3>
    <div className="v8-case-metrics">
      <Metric value="6,560" label="精准触达用户" />
      <Metric value="160+" label="沉淀微信用户" />
      <Metric value="763 单" label="成交订单" />
      <Metric value="36 万元" label="项目 GMV" />
    </div>
    <div className="v8-case-bottom"><span>获客成本</span><strong>5–6 元</strong><small>以现有项目记录为准</small></div>
  </Page>,

  // 07 · 行业方案示例
  <Page key="industry-left" no="13" chapter="陆 · 行业方案" theme="industry" float="场景">
    <Eyebrow>行业方案</Eyebrow>
    <h2 className="v8-display-title">复杂的服务，<br /><em>也可以更清晰。</em></h2>
    <p className="v8-body-copy">面向高咨询、高转化要求的服务行业，把客户咨询、需求识别、线索分层与人工跟进组织成一条清晰路径。</p>
    <TAGS items={["咨询承接", "意向识别", "线索协同"]} />
    <div className="v8-industry-mark"><span>行业方案示例</span><b>从场景出发，<br />而不是从功能出发。</b></div>
  </Page>,
  <Page key="industry-right" no="14" chapter="陆 · 行业方案" theme="industry" float="协同" side="right">
    <Eyebrow>服务旅程设计</Eyebrow>
    <h3 className="v8-case-heading">把客户旅程，<br />拆解成可执行的动作。</h3>
    <div className="v8-journey">
      <div><b>01</b><span>首次咨询</span><small>快速响应，理解诉求</small></div>
      <div><b>02</b><span>意向判断</span><small>识别需求与优先级</small></div>
      <div><b>03</b><span>人工跟进</span><small>带着上下文交接</small></div>
      <div><b>04</b><span>结果回流</span><small>记录结果，持续优化</small></div>
    </div>
    <p className="v8-small-note">本页为行业方案示意，不代表已交付客户案例。</p>
  </Page>,

  // 08 · 内容共创
  <Page key="content-left" no="15" chapter="柒 · 内容共创" theme="content" float="共创">
    <Eyebrow>内容共创</Eyebrow>
    <h2 className="v8-display-title">让品牌内容，<br /><em>持续生长。</em></h2>
    <p className="v8-body-copy">内容不是一次性的曝光，而是一套能够持续迭代的表达体系。围绕品牌、产品与用户问题，建立稳定的选题、制作和分发节奏。</p>
    <blockquote className="v8-quote">把每一次创作，<br />变成下一次增长的起点。</blockquote>
  </Page>,
  <Page key="content-right" no="16" chapter="柒 · 内容共创" theme="content" float="同行" side="right">
    <Eyebrow>让创意持续发生</Eyebrow>
    <h3 className="v8-case-heading">从灵感，到持续交付。</h3>
    <FlowRail steps={["洞察", "策划", "制作", "分发", "复盘"]} />
    <div className="v8-content-stamp">
      <span>puhuo</span>
      <b>让好内容<br />不断发生。</b>
      <small>品牌内容 · AI 创作 · 持续运营</small>
    </div>
    <p className="v8-small-note">正式项目成果与客户素材，以双方确认版本为准。</p>
  </Page>,
];
