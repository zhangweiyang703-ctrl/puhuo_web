"use client";

import PageShell from "../book/PageShell";
import Reveal from "../fx/Reveal";
import FlowDiagram from "../fx/FlowDiagram";
import StatBlock from "../fx/StatBlock";
import { growthPage } from "@/content/book";

export default function P05Growth() {
  return (
    <PageShell
      index="04"
      code={growthPage.code}
      title={growthPage.title}
      subtitle={growthPage.subtitle}
      page="GROWTH / AI 获客"
    >
      <Reveal>
        <div className="font-mono text-[9px] tracking-[0.2em] text-inksoft">PIPELINE · 获客流水线</div>
        <div className="mt-2">
          <FlowDiagram steps={growthPage.flow} />
        </div>
      </Reveal>

      <div className="mt-3.5 space-y-2">
        {growthPage.abilities.map((a, i) => (
          <Reveal key={a.name} delay={0.08 + i * 0.06}>
            <div className="flex items-start gap-3 rounded-xl border border-ink/10 bg-white/60 p-3">
              <span className="mt-0.5 font-mono text-[10px] font-bold text-cyan-deep">0{i + 1}</span>
              <div>
                <div className="text-[12.5px] font-bold">{a.name}</div>
                <div className="mt-0.5 text-[10.5px] leading-relaxed text-inksoft">{a.desc}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {growthPage.stats.map((s, i) => (
          <Reveal key={s.label} delay={0.24 + i * 0.06}>
            <StatBlock value={s.value} suffix={s.suffix} label={s.label} />
          </Reveal>
        ))}
      </div>
    </PageShell>
  );
}
