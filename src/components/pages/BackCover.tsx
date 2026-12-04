"use client";

export default function BackCover() {
  return (
    <div className="page-pad flex flex-col items-center justify-center bg-gradient-to-b from-[#0e1622] to-[#080b12] text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-white.png" alt="普火科技" className="w-24 opacity-90" />
      <div className="mt-6 text-[15px] font-bold tracking-wide text-white/90">普火科技</div>
      <div className="mt-1 font-mono text-[9px] tracking-[0.3em] text-white/35">PUHUO TECHNOLOGY</div>
      <div className="mt-6 h-px w-16 bg-cyan/50" />
      <div className="mt-5 text-[12px] leading-relaxed text-white/55">
        让企业真正用起来
        <br />
        才是 AI 落地的开始
      </div>
      <div className="mt-8 font-mono text-[9px] tracking-[0.2em] text-white/25">© 2026 广州普火科技有限公司</div>
    </div>
  );
}
