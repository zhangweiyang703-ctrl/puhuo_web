"use client";

import PageShell from "../book/PageShell";
import Reveal from "../fx/Reveal";
import TiltCard from "../fx/TiltCard";
import { matrix } from "@/content/book";

export default function P03Matrix() {
  return (
    <PageShell
      index="02"
      code="PRODUCT MATRIX"
      title="产品矩阵"
      subtitle="六个场景，一条操作系统：上层按业务定制，底座全部共用"
      page="MATRIX / 产品矩阵"
    >
      <div className="grid grid-cols-2 gap-2.5">
        {matrix.map((m, i) => (
          <Reveal key={m.code} delay={i * 0.05}>
            <TiltCard className="h-full rounded-xl border border-ink/10 bg-white/60 p-3.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-cyan-deep">{m.code}</span>
                <span className="rounded-full border border-cyan/30 px-2 py-0.5 font-mono text-[8.5px] text-cyan-deep">
                  {m.tag}
                </span>
              </div>
              <div className="mt-2 text-[14px] font-bold leading-snug">{m.name}</div>
              <div className="mt-1.5 text-[10.5px] leading-relaxed text-inksoft">{m.desc}</div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </PageShell>
  );
}
