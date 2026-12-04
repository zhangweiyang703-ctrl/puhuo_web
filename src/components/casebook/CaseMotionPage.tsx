"use client";

import { useEffect, useRef, useState } from "react";
import type { CasePageDef } from "@/data/puhuo-casebook";

/* 全幅动态案例页：视频铺满纸页 + 中文浮层（真实 HTML 文字）
   播放策略：active（当前跨页）为主控 —— stf 变换容器内几何/可见性 API 均不可靠；
   IO 仅作为 active 未提供时的兜底。卸载即暂停。 */
export default function CaseMotionPage({ page, active }: { page: CasePageDef; active?: boolean }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [ioVisible, setIoVisible] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setIoVisible(e.isIntersecting && e.intersectionRatio > 0.45), { threshold: [0, 0.45, 0.8] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const shouldPlay = active !== undefined ? active : ioVisible;
    if (shouldPlay) v.play().catch(() => {});
    else v.pause();
    return () => v.pause();
  }, [active, ioVisible]);

  const pos = page.titlePosition ?? "left";
  return (
    <div ref={rootRef} className={`cb-page cb-${page.theme} cb-pos-${pos}`} data-page-id={page.id}>
      <div className="cb-media">
        {!failed ? (
          <video ref={videoRef} src={page.videoSrc} muted loop playsInline preload="metadata" autoPlay onError={() => setFailed(true)} />
        ) : (
          <div className="cb-missing">
            <span className="font-mono">VIDEO PENDING</span>
            <p>本页影像待批量生成授权（开发态提示，非成品占位）</p>
          </div>
        )}
        <div className="cb-shade" style={{ opacity: page.overlay }} />
        <div className={`cb-shade-edge cb-shade-${pos}`} />
      </div>
      <div className="cb-text" data-active={active !== undefined ? active : ioVisible}>
        <span className="cb-chapter font-mono">{page.chapter} · {page.smallLabel}</span>
        <h2 className="cb-title">{page.bigTitle.split("\n").map((l, i) => (<span key={i} style={{ transitionDelay: `${0.15 + i * 0.12}s` }}>{l}</span>))}</h2>
        <p className="cb-sub">{page.subTitle}</p>
        <p className="cb-desc">{page.description}</p>
      </div>
      <span className="cb-huge" aria-hidden="true">{page.hugeWord}</span>
      <div className="cb-meta font-mono">
        <span className="cb-logo">puhuo</span>
        <span>{page.pageNo} / 08</span>
      </div>
    </div>
  );
}
