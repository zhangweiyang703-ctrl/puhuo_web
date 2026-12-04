"use client";

import SystemModule from "./SystemModule";

/* 页面纸张底（印刷质感） */
function Paper({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`ai-paper ${className}`}>{children}</div>;
}

/* ---------- 扉页左：puhuo 字标 + 册名 ---------- */
export function IntroLeft() {
  return (
    <Paper>
      <div className="ai-page-top">
        <span className="ai-logo">puhuo</span>
      </div>
      <div className="ai-intro-mid">
        <h1>
          普火科技
          <br />
          数字宣传册
        </h1>
        <p>企业人工智能 · 产品与案例集</p>
      </div>
      <div className="ai-page-foot">
        <span>AI · CUSTOMER SERVICE（智能客服）样板</span>
        <span className="font-mono">01</span>
      </div>
    </Paper>
  );
}

/* ---------- 扉页右：引导 ---------- */
export function IntroRight() {
  return (
    <Paper>
      <div className="ai-page-top">
        <span className="ai-kicker">样板跨页</span>
      </div>
      <div className="ai-intro-guide">
        <p className="ai-guide-big">向右翻页</p>
        <p className="ai-guide-small">
          拖拽书页边缘、点击页角，
          <br />
          或使用键盘方向键。
        </p>
        <span className="ai-arrow">→</span>
      </div>
      <div className="ai-page-foot">
        <span>本页所有数据均为前端演示</span>
        <span className="font-mono">02</span>
      </div>
    </Paper>
  );
}

/* ---------- AI 客服 · 左页：品牌叙事 ---------- */
export function AiServiceLeft() {
  return (
    <Paper>
      <div className="ai-page-top">
        <span className="ai-logo">puhuo</span>
        <span className="font-mono ai-pageno">01 / 04</span>
      </div>

      <div className="ai-left-mid">
        <svg className="ai-arc" viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="72" fill="none" stroke="#DCE5EB" strokeWidth="26" strokeDasharray="260 452" strokeLinecap="round" transform="rotate(-72 100 100)" />
          <circle cx="100" cy="100" r="94" fill="none" stroke="#AAA3BD" strokeWidth="1" strokeDasharray="2 6" />
          <circle cx="172" cy="100" r="4" fill="#6E8CA8" />
        </svg>
        <p className="ai-copy">
          每一次应答，
          <br />
          都恰如其分。
        </p>
        <p className="ai-sub">
          普火AI客服基于大语言模型，读懂语境与情绪，秒级应答高频咨询；复杂问题无缝转接人工，全程留痕可溯。7×24小时在线，越对话，越懂客户。
        </p>
        <ul className="ai-tags" aria-label="能力标签">
          <li>语境理解</li>
          <li>秒级应答</li>
          <li>无缝转人工</li>
        </ul>
      </div>

      <div className="ai-page-foot">
        <span>AI · SERVICE（智能客服）</span>
        <span className="font-mono">03</span>
      </div>
    </Paper>
  );
}

/* ---------- AI 客服 · 右页：系统展品 ---------- */
export function AiServiceRight() {
  return (
    <Paper>
      <div className="ai-page-top">
        <span className="ai-kicker">智能系统 · 演示</span>
        <span className="font-mono ai-pageno">02 / 04</span>
      </div>

      <div className="ai-right-mid">
        <figure className="ai-video" aria-label="AI客服对话流动效（MiniMax-H3 生成）">
          <video
            src="/videos/ai-service-flow.mp4"
            muted
            loop
            playsInline
            preload="metadata"
            controls
            controlsList="nofullscreen"
          />
          <figcaption>对话流 · 动态视觉（MiniMax-H3）</figcaption>
        </figure>
        <SystemModule />
        <div className="ai-quote">
          <span className="ai-quote-mark">「</span>
          <p>响应很快，像有真人在跟进一样。</p>
          <em>—— 客户反馈（演示文案）</em>
        </div>
      </div>

      <div className="ai-page-foot">
        <span>会话 · 知识库 · 流程</span>
        <span className="font-mono">04</span>
      </div>
    </Paper>
  );
}

/* ---------- 封底左 ---------- */
export function BackLeft() {
  return (
    <Paper>
      <div className="ai-page-top">
        <span className="ai-logo">puhuo</span>
        <span className="font-mono ai-pageno">03 / 04</span>
      </div>
      <div className="ai-back-mid">
        <p className="ai-copy">样板到此结束。</p>
        <p className="ai-sub">此跨页将作为整本宣传册的设计与开发标准。</p>
      </div>
      <div className="ai-page-foot">
        <span>SAMPLE · END（样板结束）</span>
        <span className="font-mono">05</span>
      </div>
    </Paper>
  );
}

/* ---------- 封底右 ---------- */
export function BackRight() {
  return (
    <Paper>
      <div className="ai-page-top">
        <span className="ai-kicker">状态说明</span>
      </div>
      <div className="ai-back-mid">
        <ul className="ai-status">
          <li>书本与桌面当前为程序占位资产</li>
          <li>摄影级资产将由统一三维场景产出</li>
          <li>页面内数据均为前端演示</li>
        </ul>
        <a className="ai-back-home" href="/?view=m1">
          ← 返回俯视样板
        </a>
      </div>
      <div className="ai-page-foot">
        <span>puhuo · 数字宣传册</span>
        <span className="font-mono">06</span>
      </div>
    </Paper>
  );
}
