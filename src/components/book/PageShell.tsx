"use client";

import type { ReactNode } from "react";

export default function PageShell({
  index,
  code,
  title,
  subtitle,
  page,
  children
}: {
  index: string;
  code: string;
  title: string;
  subtitle?: string;
  page: string;
  children: ReactNode;
}) {
  return (
    <div className="page-pad flex flex-col text-ink">
      <header className="flex items-baseline justify-between border-b border-ink/10 pb-2.5">
        <div className="flex items-baseline gap-2.5">
          <span className="font-mono text-[12px] font-bold text-cyan-deep">{index}</span>
          <span className="font-mono text-[9.5px] tracking-[0.22em] text-inksoft">{code}</span>
        </div>
        <span className="font-mono text-[9px] tracking-[0.18em] text-inksoft/70">PUHUO · AI BROCHURE</span>
      </header>

      <div className="mt-4">
        <h2 className="text-[clamp(20px,2.6vw,30px)] font-bold leading-tight tracking-tight">{title}</h2>
        {subtitle && <p className="mt-1 text-[12.5px] leading-relaxed text-inksoft">{subtitle}</p>}
      </div>

      <div className="page-scroll mt-4 min-h-0 flex-1 pr-1">{children}</div>

      <footer className="mt-2.5 flex items-center justify-between border-t border-ink/10 pt-2.5">
        <span className="font-mono text-[9.5px] text-inksoft">{page}</span>
        <span className="h-1 w-1 rounded-full bg-cyan" />
      </footer>
    </div>
  );
}
