"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import DeskBackground from "@/components/m1/DeskBackground";
import BookBase from "@/components/m1/BookBase";
import ShadowOverlay from "@/components/m1/ShadowOverlay";
import SpreadFlipLayer from "./SpreadFlipLayer";
import { IntroLeft, IntroRight, AiServiceLeft, AiServiceRight, BackLeft, BackRight } from "./SpreadPages";

const PAGES = [<IntroLeft key="l0" />, <IntroRight key="r0" />, <AiServiceLeft key="l1" />, <AiServiceRight key="r1" />, <BackLeft key="l2" />, <BackRight key="r2" />];

export default function AiServiceStage() {
  const desk = useRef<HTMLDivElement>(null);
  const book = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [spread, setSpread] = useState(1); // 直接打开到 AI 客服跨页

  /* 桌面/书本极轻微视差 */
  useEffect(() => {
    const qdx = gsap.quickTo(desk.current, "x", { duration: 1.2, ease: "power3.out" });
    const qdy = gsap.quickTo(desk.current, "y", { duration: 1.2, ease: "power3.out" });
    const qbx = gsap.quickTo(book.current, "x", { duration: 1.5, ease: "power3.out" });
    const qby = gsap.quickTo(book.current, "y", { duration: 1.5, ease: "power3.out" });
    const qtx = gsap.quickTo(titleRef.current, "x", { duration: 1.3, ease: "power3.out" });
    const qty = gsap.quickTo(titleRef.current, "y", { duration: 1.3, ease: "power3.out" });
    function onMove(e: MouseEvent) {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      qdx(nx * -8); qdy(ny * -5);
      qbx(nx * 14); qby(ny * 9);
      qtx(nx * 10); qty(ny * 6);
    }
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  /* 悬浮大字进场（仅在 AI 客服跨页显示） */
  useEffect(() => {
    if (!titleRef.current) return;
    if (spread === 1) {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 14, letterSpacing: "0.28em" },
        { opacity: 1, y: 0, letterSpacing: "0.12em", duration: 1.15, delay: 0.5, ease: "power3.out" }
      );
    } else {
      gsap.to(titleRef.current, { opacity: 0, duration: 0.3 });
    }
  }, [spread]);

  return (
    <div className="ai-stage">
      <div ref={desk} className="ai-parallax-desk">
        <div className="ai-desk-dim">
          <DeskBackground />
        </div>
      </div>

      <div ref={book} className="ai-book-wrap">
        <div className="ai-book-frame">
          <BookBase open />
          <ShadowOverlay />
          <div className="ai-flip-area">
            <SpreadFlipLayer pages={PAGES} startPage={2} onSpreadChange={setSpread} />
          </div>

          {/* 悬浮大字层：书页内容最上层，pointer-events 穿透 */}
          <div ref={titleRef} className="ai-float-title" aria-hidden="true">
            <span>AI 客服</span>
            <em>智能服务 · 第壹章</em>
          </div>
        </div>
      </div>

      <div className="ai-toolbar">
        <span className="ai-logo">puhuo</span>
        <span className="font-mono">AI CUSTOMER SERVICE · SAMPLE SPREAD（样板跨页）</span>
        <a href="/?view=m1">返回俯视样板 →</a>
      </div>
    </div>
  );
}
