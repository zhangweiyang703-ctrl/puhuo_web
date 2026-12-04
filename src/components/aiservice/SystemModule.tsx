"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Tab = "chat" | "kb" | "flow";

/* ---------------- 客户会话演示 ---------------- */
function ChatDemo() {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const scroller = useRef<HTMLDivElement>(null);

  const AI_REPLY = "适合的。产品采用温和配方，建议饭后温水送服；如老人正在服药，建议先咨询医生。";

  const play = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setStep(0);
    setTyped("");
    const push = (t: ReturnType<typeof setTimeout>) => timers.current.push(t);
    push(setTimeout(() => setStep(1), 400));
    push(setTimeout(() => setStep(2), 1500));
    push(
      setTimeout(() => {
        setStep(3);
        let i = 0;
        const type = () => {
          i += 1;
          setTyped(AI_REPLY.slice(0, i));
          if (i < AI_REPLY.length) push(setTimeout(type, 42));
        };
        type();
      }, 2500)
    );
    push(setTimeout(() => setStep(4), 5400));
    push(setTimeout(() => setStep(5), 6300));
  }, []);

  useEffect(() => {
    play();
    return () => timers.current.forEach(clearTimeout);
  }, [play]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 9999, behavior: "smooth" });
  }, [step, typed]);

  return (
    <div className="ai-chat">
      <div className="ai-chat-scroll" ref={scroller}>
        {step >= 1 && (
          <div className="ai-msg user">
            <span>你们的益生菌适合老人吃吗？</span>
          </div>
        )}
        {step >= 2 && step < 3 && (
          <div className="ai-msg sys">
            <span>正在检索企业知识库 ···</span>
          </div>
        )}
        {step >= 3 && (
          <div className="ai-msg bot">
            <span>{typed}</span>
            {step === 3 && typed.length < AI_REPLY.length && <i className="ai-caret" />}
          </div>
        )}
        {step >= 4 && (
          <div className="ai-msg tags">
            <em>知识库命中 3 条</em>
            <em>意图：产品咨询</em>
            <em>情绪：平和</em>
          </div>
        )}
        {step >= 5 && (
          <div className="ai-msg user">
            <span>明白了，谢谢。</span>
          </div>
        )}
      </div>
      <button className="ai-replay" onClick={play}>
        重新播放
      </button>
    </div>
  );
}

/* ---------------- 企业知识库演示 ---------------- */
function KbDemo() {
  const [q, setQ] = useState("退换货");
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  function search() {
    setState("loading");
    setTimeout(() => setState("done"), 850);
  }

  return (
    <div className="ai-kb">
      <div className="ai-kb-bar">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && search()}
          placeholder="输入关键词，回车检索"
        />
        <button onClick={search}>检索</button>
      </div>
      {state === "loading" && (
        <div className="ai-kb-loading">
          <i /><i /><i />
          <span>正在检索企业知识库</span>
        </div>
      )}
      {state === "done" && (
        <ul className="ai-kb-list">
          {[
            { t: "退换货流程（7 天）", d: "未拆封可退，审核 1 个工作日", tag: "政策" },
            { t: "退换货常见问题", d: "赠品需一并退回；运费规则说明", tag: "FAQ" },
            { t: "售后工单入口", d: "复杂问题自动升级人工客服", tag: "流程" }
          ].map((r, i) => (
            <li key={r.t} style={{ animationDelay: `${i * 0.12}s` }} className="ai-kb-item">
              <em>{r.tag}</em>
              <div>
                <strong>{q} · {r.t}</strong>
                <span>{r.d}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
      {state === "idle" && <p className="ai-kb-hint">示例：输入「退换货」检索知识库条目</p>}
    </div>
  );
}

/* ---------------- 智能服务流程演示 ---------------- */
const NODES = ["客户咨询", "意图理解", "知识检索", "生成回复", "人工升级", "记录回流"];

function FlowDemo() {
  const [active, setActive] = useState(-1);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const play = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    setActive(-1);
    let i = 0;
    const tick = () => {
      setActive(i);
      i += 1;
      if (i < NODES.length) timer.current = setTimeout(tick, 620);
    };
    timer.current = setTimeout(tick, 300);
  }, []);

  useEffect(() => {
    play();
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [play]);

  return (
    <div className="ai-flow">
      <ol>
        {NODES.map((n, i) => (
          <li key={n} className={i <= active ? "on" : ""} style={{ transitionDelay: `${i * 30}ms` }}>
            <i>{String(i + 1).padStart(2, "0")}</i>
            <span>{n}</span>
          </li>
        ))}
      </ol>
      <button className="ai-replay" onClick={play}>
        重播流程
      </button>
    </div>
  );
}

/* ---------------- 数字展品外壳 ---------------- */
export default function SystemModule() {
  const [tab, setTab] = useState<Tab>("chat");
  const tabs: { id: Tab; label: string }[] = [
    { id: "chat", label: "客户会话" },
    { id: "kb", label: "企业知识库" },
    { id: "flow", label: "智能服务流程" }
  ];

  return (
    <div className="ai-module">
      <div className="ai-module-head">
        <div className="ai-module-tabs">
          {tabs.map((t) => (
            <button
              key={t.id}
              className={tab === t.id ? "on" : ""}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <span className="ai-module-badge">前端演示数据</span>
      </div>
      <div className="ai-module-body">
        {tab === "chat" && <ChatDemo />}
        {tab === "kb" && <KbDemo />}
        {tab === "flow" && <FlowDemo />}
      </div>
    </div>
  );
}
