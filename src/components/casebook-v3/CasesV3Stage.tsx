"use client";

import React from "react";
import PuhuoThreeBookStage from "./PuhuoThreeBookStage";
import CaseMotionPage from "@/components/casebook/CaseMotionPage";
import { PUHUO_CASE_PAGES } from "@/data/puhuo-casebook";

type Phase = "cover" | "open";

class ThreeBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

export default function CasesV3Stage() {
  const [phase, setPhase] = React.useState<Phase>("cover");
  const page = PUHUO_CASE_PAGES[0];

  const openContent = (
    <div className="cv3-content" data-phase="open">
      <div className="cv3-left">
        <span className="cv3-chapter font-mono">案例 01 · AI 私域客服</span>
        <h2>让每一次对话，<br />都有回应。</h2>
        <p>从理解需求，到持续服务。</p>
        <ul className="cv3-toc">
          <li>01 AI 私域客服 · 样片</li>
          <li>02–08 待批量授权</li>
        </ul>
        <button className="cv3-close" onClick={() => setPhase("cover")}>× 返回封面</button>
      </div>
      <div className="cv3-right">
        <CaseMotionPage page={page} active={phase === "open"} />
      </div>
    </div>
  );

  const htmlFallback = (
    <div className="cv3-fallback">
      <span className="cb-logo">puhuo</span>
      <h1>把 AI 火种，点进真实业务。</h1>
      <p>当前环境不支持 WebGL，已切换为纯网页模式。</p>
      {phase === "open" ? openContent : <button className="puhuo-three-stage__open" onClick={() => setPhase("open")}>点击打开画册</button>}
    </div>
  );

  return (
    <ThreeBoundary fallback={htmlFallback}>
      <PuhuoThreeBookStage
        mode={phase}
        onOpen={() => setPhase("open")}
        deskTextureUrl="/assets/photography/desk_walnut_placeholder.jpg"
        className="cv3-stage"
      >
        {phase === "open" ? openContent : null}
      </PuhuoThreeBookStage>
    </ThreeBoundary>
  );
}
