"use client";

export default function BookChrome({
  spread,
  total,
  labels,
  onPrev,
  onNext,
  onJump,
  onClosed,
  canPrev,
  canNext
}: {
  spread: number;
  total: number;
  labels: string[];
  onPrev: () => void;
  onNext: () => void;
  onJump: (i: number) => void;
  onClosed: () => void;
  canPrev: boolean;
  canNext: boolean;
}) {
  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-4 md:px-8">
        <div className="pointer-events-auto flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-white.png" alt="" className="h-6 w-auto opacity-90" />
          <span className="font-mono text-[10px] tracking-[0.28em] text-white/50">PUHUO · AI BROCHURE</span>
        </div>
        <button
          onClick={onClosed}
          className="pointer-events-auto rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-[10px] tracking-[0.2em] text-white/70 backdrop-blur transition hover:border-cyan/50 hover:text-cyan"
        >
          合上手册
        </button>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col items-center gap-3 px-4 pb-5">
        <div className="flex items-center gap-2">
          {labels.map((label, i) => (
            <button
              key={label}
              onClick={() => onJump(i)}
              title={label}
              className={`group relative h-1.5 rounded-full transition-all duration-300 ${
                i === spread ? "w-8 bg-cyan" : "w-1.5 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onPrev}
            disabled={!canPrev}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 backdrop-blur transition enabled:hover:border-cyan/50 enabled:hover:text-cyan disabled:opacity-30"
            aria-label="上一页"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <span className="font-mono text-[10px] tracking-[0.2em] text-white/40">
            {String(spread + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} · {labels[spread]}
          </span>
          <button
            onClick={onNext}
            disabled={!canNext}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 backdrop-blur transition enabled:hover:border-cyan/50 enabled:hover:text-cyan disabled:opacity-30"
            aria-label="下一页"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>

        <span className="hidden font-mono text-[9px] tracking-[0.24em] text-white/25 md:block">
          滚轮 / 拖拽 / 方向键 翻页
        </span>
      </div>
    </>
  );
}
