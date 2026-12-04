"use client";

import { useState } from "react";
import PageShell from "../book/PageShell";
import Reveal from "../fx/Reveal";
import { contact } from "@/content/book";

export default function P09Contact() {
  const [sent, setSent] = useState(false);
  const [interest, setInterest] = useState(contact.interests[0]);

  return (
    <PageShell index="08" code="CONTACT" title={contact.title} subtitle={contact.subtitle} page="CONTACT / 联系">
      <form
        className="space-y-2.5"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <Reveal delay={0.05}>
          <div className="grid grid-cols-2 gap-2.5">
            <input
              required
              placeholder="姓名 *"
              className="rounded-lg border border-ink/15 bg-white/70 px-3 py-2.5 text-[12px] outline-none transition placeholder:text-inksoft/60 focus:border-cyan"
            />
            <input
              required
              placeholder="公司 *"
              className="rounded-lg border border-ink/15 bg-white/70 px-3 py-2.5 text-[12px] outline-none transition placeholder:text-inksoft/60 focus:border-cyan"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <input
            required
            placeholder="手机 / 微信 *"
            className="w-full rounded-lg border border-ink/15 bg-white/70 px-3 py-2.5 text-[12px] outline-none transition placeholder:text-inksoft/60 focus:border-cyan"
          />
        </Reveal>

        <Reveal delay={0.15}>
          <div className="font-mono text-[9px] tracking-[0.2em] text-inksoft">INTEREST · 感兴趣的方向</div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {contact.interests.map((t) => (
              <button
                type="button"
                key={t}
                onClick={() => setInterest(t)}
                className={`rounded-full border px-3 py-1.5 text-[10.5px] font-medium transition ${
                  interest === t
                    ? "border-cyan bg-cyan/15 text-cyan-deep"
                    : "border-ink/15 bg-white/60 text-inksoft hover:border-cyan/50"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <textarea
            placeholder="想解决的业务问题（选填）"
            rows={2}
            className="w-full resize-none rounded-lg border border-ink/15 bg-white/70 px-3 py-2.5 text-[12px] outline-none transition placeholder:text-inksoft/60 focus:border-cyan"
          />
        </Reveal>

        <Reveal delay={0.25}>
          <button
            type="submit"
            className="w-full rounded-lg bg-gradient-to-r from-cyan-deep to-cyan py-3 text-[13px] font-bold tracking-wide text-white shadow-lg shadow-cyan/25 transition hover:brightness-110"
          >
            {sent ? "已提交 · 我们会尽快联系你 ✓" : "预约演示 · 获取方案"}
          </button>
        </Reveal>
      </form>

      <div className="mt-3.5 space-y-1.5 border-t border-ink/10 pt-3">
        {contact.channels.map((c) => (
          <div key={c.label} className="flex items-baseline justify-between">
            <span className="font-mono text-[9px] tracking-[0.18em] text-inksoft">{c.label}</span>
            <span className="text-[11px] font-medium">{c.value}</span>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
