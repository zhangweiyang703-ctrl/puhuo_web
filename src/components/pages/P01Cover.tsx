"use client";

import Reveal from "../fx/Reveal";

const toc = [
  ["01", "品牌介绍", "BRAND"],
  ["02", "产品矩阵", "MATRIX"],
  ["03", "AI 客服", "SERVICE"],
  ["04", "AI 获客", "GROWTH"],
  ["05", "AI 漫剧 · 内容", "CONTENT"],
  ["06", "案例集", "CASES"],
  ["07", "服务流程", "PROCESS"],
  ["08", "预约演示", "CONTACT"]
];

export default function P01Cover() {
  return (
    <div className="page-pad flex flex-col text-ink">
      <div className="flex items-baseline justify-between border-b border-ink/10 pb-2.5">
        <span className="font-mono text-[9.5px] tracking-[0.22em] text-inksoft">CONTENTS</span>
        <span className="font-mono text-[9px] tracking-[0.18em] text-inksoft/70">PUHUO · AI BROCHURE</span>
      </div>

      <div className="mt-5">
        <Reveal>
          <h1 className="text-[clamp(24px,3vw,34px)] font-bold leading-tight tracking-tight">
            企业 AI
            <br />
            数字手册
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-2 text-[12.5px] text-inksoft">普火科技 · 2026 版 · 先验证 后付费</p>
        </Reveal>
      </div>

      <div className="page-scroll mt-5 min-h-0 flex-1">
        {toc.map(([no, zh, en], i) => (
          <Reveal key={no} delay={0.06 * i}>
            <div className="group flex items-baseline gap-3 border-b border-ink/[0.07] py-[7px]">
              <span className="font-mono text-[10px] font-bold text-cyan-deep">{no}</span>
              <span className="text-[13.5px] font-medium">{zh}</span>
              <span className="ml-auto font-mono text-[8.5px] tracking-[0.18em] text-inksoft/60">{en}</span>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-2.5 flex items-center justify-between border-t border-ink/10 pt-2.5">
        <span className="font-mono text-[9.5px] text-inksoft">翻页方式：滚轮 / 拖拽 / 方向键</span>
        <span className="h-1 w-1 rounded-full bg-cyan" />
      </div>
    </div>
  );
}
