"use client";

import CountUp from "./CountUp";

export default function StatBlock({
  value,
  suffix,
  label,
  dark = false
}: {
  value: number;
  suffix?: string;
  label: string;
  dark?: boolean;
}) {
  return (
    <div className={`rounded-xl border p-3 ${dark ? "border-white/10 bg-white/[0.03]" : "border-ink/10 bg-ink/[0.03]"}`}>
      <div className="font-mono text-xl font-bold leading-none text-cyan-deep md:text-2xl">
        <CountUp value={value} suffix={suffix} />
      </div>
      <div className={`mt-1.5 text-[10.5px] ${dark ? "text-white/50" : "text-inksoft"}`}>{label}</div>
    </div>
  );
}
