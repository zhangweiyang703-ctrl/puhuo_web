"use client";

import PageShell from "../book/PageShell";
import Reveal from "../fx/Reveal";
import { processSteps } from "@/content/book";

export default function P08Process() {
  return (
    <PageShell
      index="07"
      code="PROCESS"
      title="服务流程"
      subtitle="15 天，从免费诊断到验证付费"
      page="PROCESS / 流程"
    >
      <div className="relative pl-5">
        <div className="absolute bottom-2 left-[5px] top-2 w-px bg-gradient-to-b from-cyan via-cyan/40 to-transparent" />
        {processSteps.map((s, i) => (
          <Reveal key={s.step} delay={i * 0.06}>
            <div className="relative pb-3.5">
              <span className="absolute -left-5 top-1.5 h-[11px] w-[11px] rounded-full border-2 border-cyan bg-paper" />
              <div className="flex items-baseline justify-between">
                <span className="text-[13px] font-bold">
                  <span className="mr-2 font-mono text-[10px] text-cyan-deep">{s.step}</span>
                  {s.title}
                </span>
                <span className="font-mono text-[9.5px] text-cyan-deep">{s.time}</span>
              </div>
              <div className="mt-0.5 text-[10.5px] leading-relaxed text-inksoft">{s.desc}</div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3}>
        <div className="rounded-xl border border-cyan/40 bg-cyan/[0.07] p-3.5">
          <div className="text-[12.5px] font-bold text-cyan-deep">先验证 · 后付费</div>
          <div className="mt-1 text-[10.5px] leading-relaxed text-inksoft">
            验证不通过，不收开发费。把决策风险留给我们，把确定性留给你。
          </div>
        </div>
      </Reveal>
    </PageShell>
  );
}
