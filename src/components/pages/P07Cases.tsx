"use client";

import PageShell from "../book/PageShell";
import Reveal from "../fx/Reveal";
import TiltCard from "../fx/TiltCard";
import { cases } from "@/content/book";

export default function P07Cases() {
  return (
    <PageShell
      index="06"
      code="CASE STUDIES"
      title="案例集"
      subtitle="从真实企业与真实订单开始"
      page="CASES / 案例"
    >
      <div className="space-y-2.5">
        {cases.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.07}>
            <TiltCard className="rounded-xl border border-ink/10 bg-white/60 p-3.5" intensity={4}>
              <div className="flex items-center justify-between">
                <span className="text-[13.5px] font-bold">{c.name}</span>
                <span className="rounded-full border border-cyan/30 px-2 py-0.5 font-mono text-[8.5px] text-cyan-deep">
                  {c.industry}
                </span>
              </div>
              <div className="mt-1 font-mono text-[9.5px] tracking-wide text-inksoft">{c.solution}</div>
              <div className="mt-1.5 text-[10.5px] leading-relaxed text-inksoft">{c.desc}</div>
              <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-ink/[0.08] pt-2.5">
                {c.numbers.map((n) => (
                  <div key={n.label}>
                    <div className="font-mono text-[15px] font-bold leading-none text-cyan-deep">{n.value}</div>
                    <div className="mt-1 text-[9px] text-inksoft">{n.label}</div>
                  </div>
                ))}
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </PageShell>
  );
}
