"use client";

import PageShell from "../book/PageShell";
import Reveal from "../fx/Reveal";
import TiltCard from "../fx/TiltCard";
import StatBlock from "../fx/StatBlock";
import { brand, metrics } from "@/content/book";

export default function P02Brand() {
  return (
    <PageShell index="01" code="BRAND" title="把 AI 火种，点进真实业务" subtitle={brand.positioning} page="BRAND / 品牌介绍">
      <Reveal>
        <p className="text-[12.5px] leading-relaxed text-inksoft">{brand.origin}</p>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {brand.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-cyan/35 bg-cyan/[0.07] px-2.5 py-1 text-[10.5px] font-medium text-cyan-deep"
            >
              {t}
            </span>
          ))}
        </div>
      </Reveal>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {brand.value.map((v, i) => (
          <Reveal key={v.title} delay={0.1 + i * 0.07}>
            <TiltCard className="h-full rounded-xl border border-ink/10 bg-white/60 p-3">
              <div className="font-mono text-[9px] text-cyan-deep">0{i + 1}</div>
              <div className="mt-1.5 text-[13px] font-bold leading-snug">{v.title}</div>
              <div className="mt-1 text-[10.5px] leading-relaxed text-inksoft">{v.desc}</div>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {metrics.map((m, i) => (
          <Reveal key={m.label} delay={0.16 + i * 0.06}>
            <StatBlock value={m.value} suffix={m.suffix} label={m.label} />
          </Reveal>
        ))}
      </div>
    </PageShell>
  );
}
