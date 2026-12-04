"use client";

import PageShell from "../book/PageShell";
import Reveal from "../fx/Reveal";
import StatBlock from "../fx/StatBlock";
import Sparkline from "../fx/Sparkline";
import { servicePage } from "@/content/book";

export default function P04Service() {
  return (
    <PageShell
      index="03"
      code={servicePage.code}
      title={servicePage.title}
      subtitle={servicePage.subtitle}
      page="SERVICE / AI 客服"
    >
      <Reveal>
        <div className="rounded-xl border border-ink/10 bg-ink/[0.04] p-3.5">
          <div className="font-mono text-[9px] tracking-[0.2em] text-inksoft">PAIN POINTS · 痛点</div>
          <ul className="mt-2 space-y-1.5">
            {servicePage.pains.map((p) => (
              <li key={p} className="flex items-baseline gap-2 text-[12px] leading-relaxed">
                <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-cyan" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {servicePage.abilities.map((a, i) => (
          <Reveal key={a.name} delay={0.06 + i * 0.05}>
            <div className="h-full rounded-xl border border-ink/10 bg-white/60 p-3">
              <div className="text-[12.5px] font-bold">{a.name}</div>
              <div className="mt-1 text-[10.5px] leading-relaxed text-inksoft">{a.desc}</div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {servicePage.stats.map((s, i) => (
          <Reveal key={s.label} delay={0.2 + i * 0.06}>
            <StatBlock value={s.value} suffix={s.suffix} label={s.label} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3}>
        <div className="mt-3 rounded-xl border border-ink/10 bg-white/60 p-3">
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.18em] text-inksoft">
            <span>自动应答率趋势</span>
            <span className="text-cyan-deep">LIVE</span>
          </div>
          <Sparkline points={[12, 28, 24, 42, 55, 51, 68, 82, 78, 92]} className="mt-2 h-14 w-full" />
        </div>
      </Reveal>
    </PageShell>
  );
}
