"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import DeskBackground from "@/components/m1/DeskBackground";
import BookBase from "@/components/m1/BookBase";
import ShadowOverlay from "@/components/m1/ShadowOverlay";
import PageFlipLayer from "@/components/m1/PageFlipLayer";
import CaseMotionPage from "./CaseMotionPage";
import { PUHUO_CASE_PAGES } from "@/data/puhuo-casebook";

type Phase = "closed" | "opening" | "reading";

export default function CasesStage() {
  const cam = useRef<HTMLDivElement>(null);
  const deskImg = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("closed");
  const [hovered, setHovered] = useState(false);
  const [spread, setSpread] = useState(0);
  const busyRef = useRef(false);

  useEffect(() => {
    gsap.set(cam.current, { rotateX: 18, yPercent: 5, scale: 0.94, transformPerspective: 1500 });
  }, []);

  const open = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    gsap.timeline({ onComplete: () => setPhase("reading") })
      .to(cam.current, { rotateX: 0, yPercent: 0, scale: 1.16, duration: 1.05, ease: "power3.inOut", transformPerspective: 1500 }, 0)
      .to(deskImg.current, { filter: "blur(6px) brightness(0.8)", scale: 1.06, duration: 1.05, ease: "power2.inOut" }, 0)
      .to(".cbk-book-closed", { opacity: 0, scale: 0.97, duration: 0.45, ease: "power2.out" }, 0.7)
      .fromTo(".cbk-book-open", { opacity: 0, scale: 0.965 }, { opacity: 1, scale: 1, duration: 0.75, ease: "power2.out" }, 0.8);
  };

  const close = () => {
    setPhase("opening");
    gsap.timeline({ onComplete: () => setPhase("closed") })
      .to(".m1-flip-wrap", { opacity: 0, y: 8, duration: 0.35, ease: "power2.in" }, 0)
      .to(".cbk-book-open", { opacity: 0, scale: 0.97, duration: 0.4, ease: "power2.in" }, 0.05)
      .to(cam.current, { rotateX: 18, yPercent: 5, scale: 0.94, duration: 0.85, ease: "power3.inOut", transformPerspective: 1500 }, 0.15)
      .to(deskImg.current, { filter: "none", scale: 1, duration: 0.85 }, 0.15);
  };

  const pages = PUHUO_CASE_PAGES.map((p, i) => (
    <CaseMotionPage key={p.id} page={p} active={phase === "reading" && (i === spread * 2 || i === spread * 2 + 1)} />
  ));

  return (
    <div className="cbk-root" onClick={phase === "closed" ? open : undefined}>
      <div ref={cam} className="m1-camera">
        <div className="m1-parallax-desk">
          <div ref={deskImg} className="m1-desk-img"><DeskBackground /></div>
        </div>
        <div className="m1-parallax-book" onMouseEnter={() => phase === "closed" && setHovered(true)} onMouseLeave={() => setHovered(false)}>
          {phase === "closed" ? (
            <div className={`cbk-book cbk-book-closed${hovered ? " is-hover" : ""}`}>
              <BookBase open={false} />
              <div className="cbk-cover-text">
                <span className="cb-logo">puhuo</span>
                <h1>把 AI 火种，<br />点进真实业务。</h1>
                <p>普火科技 · 企业 AI 产品案例集</p>
                <em className="font-mono">点击打开</em>
              </div>
            </div>
          ) : (
            <div className="cbk-book cbk-book-open">
              <BookBase open />
              <ShadowOverlay />
              <div className="m1-flip-area">
                '<PageFlipLayer
                pages={pages}
                onFlipState={(b) => {
                  busyRef.current = b;
                  if (b) document.querySelectorAll<HTMLVideoElement>(".cb-page video").forEach(v => v.pause());
                }}
                onPageChange={(p) => setSpread(Math.floor(p / 2))}
              />'
              </div>
            </div>
          )}
        </div>
        {phase === "closed" && <div className="cbk-hint font-mono">点击画册 · 开始浏览</div>}
      </div>
      {phase === "reading" && (
        <div className="cbk-toolbar">
          <span className="cb-logo">puhuo</span>
          <span className="font-mono">动态案例画册 V2</span>
          <button className="cbk-close" onClick={close}>× 返回封面</button>
        </div>
      )}
    </div>
  );
}



