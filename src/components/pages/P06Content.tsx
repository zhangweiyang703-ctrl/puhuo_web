"use client";

import PageShell from "../book/PageShell";
import Reveal from "../fx/Reveal";
import FlowDiagram from "../fx/FlowDiagram";
import StatBlock from "../fx/StatBlock";
import { contentPage } from "@/content/book";

export default function P06Content() {
  return (
    <PageShell
      index="05"
      code={contentPage.code}
      title={contentPage.title}
      subtitle={contentPage.subtitle}
      page="CONTENT / AI 内容"
    >
      <Reveal>
        <div className="font-mono text-[9px] tracking-[0.2em] text-inksoft">PIPELINE · 内容流水线</div>
        <div className="mt-2">
          <FlowDiagram steps={contentPage.pipeline} />
        </div>
      </Reveal>

      <Reveal delay={0.12}>
        <div className="mt-4 font-mono text-[9px] tracking-[0.2em] text-inksoft">SCENES · 适用场景</div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {contentPage.scenes.map((s) => (
            <span
              key={s}
              className="rounded-full border border-cyan/35 bg-cyan/[0.07] px-3 py-1.5 text-[11px] font-medium text-cyan-deep"
            >
              {s}
            </span>
          ))}
        </div>
      </Reveal>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {contentPage.stats.map((s, i) => (
          <Reveal key={s.label} delay={0.2 + i * 0.06}>
            <StatBlock value={s.value} suffix={s.suffix} label={s.label} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.32}>
        <div className="mt-4 rounded-xl border border-ink/10 bg-gradient-to-br from-cyan/[0.08] to-transparent p-3.5">
          <div className="text-[12px] font-bold">漫剧 = 品牌故事的新载体</div>
          <div className="mt-1 text-[10.5px] leading-relaxed text-inksoft">
            用连载漫剧承载品牌人设与产品卖点，AI 负责量产，人负责创意与品控。
          </div>
        </div>
      </Reveal>
    </PageShell>
  );
}
