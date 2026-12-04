"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import html2canvas from "html2canvas";
import DeskBackground from "./DeskBackground";
import BookBase from "./BookBase";
import ShadowOverlay from "./ShadowOverlay";
import PageFlipLayer from "./PageFlipLayer";
import { CHAPTER_PAGES } from "./ChapterPages";
import { PHOTO_LAYERS } from "@/lib/photo-assets";

type Phase = "closed" | "opening" | "reading";

export default function M1Stage() {
  const root = useRef<HTMLDivElement>(null);
  const cam = useRef<HTMLDivElement>(null);
  const desk = useRef<HTMLDivElement>(null);
  const deskImg = useRef<HTMLDivElement>(null);
  const book = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("closed");
  const [flipBusy, setFlipBusy] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [devMode, setDevMode] = useState(false);
  const busyRef = useRef(false);
  useEffect(() => { setDevMode(new URLSearchParams(window.location.search).has("dev")); }, []);
  const [shotting, setShotting] = useState(false);

  const parallax = useRef({ dx: 0, dy: 0 });

  /* 开场：斜视机位（透视 3D 仅作镜头语言，非书本建模） */
  useEffect(() => {
    gsap.set(cam.current, { rotateX: 26, yPercent: 7, scale: 0.9, transformPerspective: 1500 });
  }, []);

  /* 鼠标极轻微视差 */
  useEffect(() => {
    const qxDesk = gsap.quickTo(desk.current, "x", { duration: 1.1, ease: "power3.out" });
    const qyDesk = gsap.quickTo(desk.current, "y", { duration: 1.1, ease: "power3.out" });
    const qxBook = gsap.quickTo(book.current, "x", { duration: 1.4, ease: "power3.out" });
    const qyBook = gsap.quickTo(book.current, "y", { duration: 1.4, ease: "power3.out" });
    function onMove(e: MouseEvent) {
      if (busyRef.current) return; /* [V6] 翻页期间冻结视差 */
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      qxDesk(nx * -10);
      qyDesk(ny * -7);
      qxBook(nx * 16);
      qyBook(ny * 11);
    }
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  /* 打开：镜头推进 + 桌面景深 + 开书 */
  useEffect(() => { busyRef.current = flipBusy; }, [flipBusy]);

  const close = useCallback(() => {
    setPhase("opening");
    setResetSignal(v => v + 1);
    const tl = gsap.timeline({ onComplete: () => setPhase("closed") });
    tl.to(".m1-flip-wrap", { opacity: 0, y: 10, duration: 0.4, ease: "power2.in" }, 0)
      .to(".m1-book-open", { opacity: 0, scale: 0.97, duration: 0.45, ease: "power2.in" }, 0.05)
      .to(cam.current, { rotateX: 26, yPercent: 7, scale: 0.9, duration: 0.9, ease: "power3.inOut", transformPerspective: 1500 }, 0.15)
      .to(deskImg.current, { filter: "none", scale: 1, duration: 0.9 }, 0.15);
  }, []);

  const open = useCallback(() => {
    if (phase !== "closed") return;
    setPhase("opening");
    const tl = gsap.timeline({
      onComplete: () => setPhase("reading")
    });
    tl.to(cam.current, { rotateX: 0, yPercent: 0, scale: 1.24, duration: 1.6, ease: "power3.inOut", transformPerspective: 1500 }, 0)
      .to(deskImg.current, { filter: "blur(7px) saturate(0.92) brightness(0.82)", scale: 1.08, duration: 1.5, ease: "power2.inOut" }, 0)
      .to(".m1-book-closed img", { scale: 1.06, duration: 0.7, ease: "power2.in" }, 0.15)
      .to(".m1-book-closed", { opacity: 0, scale: 0.97, duration: 0.5, ease: "power2.out" }, 0.85)
      .fromTo(".m1-book-open", { opacity: 0, scale: 0.965 }, { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" }, 0.95)
      .fromTo(".m1-shadow", { opacity: 0 }, { opacity: 1, duration: 0.7 }, 1.2)
      .fromTo(".m1-flip-wrap", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, 1.35);
  }, [phase]);

  /* 1440×900 截图导出 */
  async function shot() {
    if (!root.current || shotting) return;
    setShotting(true);
    const el = root.current;
    const prev = el.getAttribute("style") || "";
    el.style.width = "1440px";
    el.style.height = "900px";
    await new Promise((r) => setTimeout(r, 350));
    try {
      const canvas = await html2canvas(el, { width: 1440, height: 900, scale: 1, useCORS: true, backgroundColor: "#0b0d11" });
      const a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = `m1_${phase}_1440x900.png`;
      a.click();
    } finally {
      el.setAttribute("style", prev);
      setShotting(false);
    }
  }

  const missing = Object.entries(PHOTO_LAYERS).filter(([, v]) => v.status !== "ready");

  return (
    <div
      ref={root}
      className="m1-root"
      id="m1-root"
      data-phase={phase}
      onClick={phase === "closed" ? open : undefined}
    >
      <div ref={cam} className="m1-camera">
        <div ref={desk} className="m1-parallax-desk">
          <div ref={deskImg} className="m1-desk-img">
            <DeskBackground />
          </div>
        </div>

        <div ref={book} className="m1-parallax-book"
             onMouseEnter={() => phase === "closed" && setHovered(true)}
             onMouseLeave={() => setHovered(false)}>
          {phase === "closed" ? (
            <div className={`m1-book m1-book-closed${hovered ? " is-hover" : ""}`}>
              <BookBase open={false} />
            </div>
          ) : (
            <div className="m1-book m1-book-open">
              <BookBase open />
              <ShadowOverlay />
              <div className="m1-flip-area">
                <PageFlipLayer onFlipState={setFlipBusy} pages={CHAPTER_PAGES} resetSignal={resetSignal} />
              </div>
            </div>
          )}
        </div>

        {phase === "closed" && (
          <div className="m1-hint">
            <span className="m1-hint-pulse font-mono">点击画册 · 镜头推近</span>
          </div>
        )}
      </div>

      <div className="m1-toolbar">
        <span className="ai-logo">puhuo</span>
        <span className="font-mono" style={{ opacity: 0.65 }}>数字宣传册 · 七章</span>
        {phase === "reading" && (
          <button className="m1-close" onClick={close} aria-label="返回封面">× 返回封面</button>
        )}
        {devMode && <button onClick={shot} disabled={shotting}>{shotting ? "截图中…" : "导出 1440×900 截图（开发）"}</button>}
      </div>

      {devMode && <div className="m1-asset-hud">
        <div className="font-mono">素材状态</div>
        {missing.map(([k, v]) => (
          <div key={k} className="m1-asset-row">
            <i className={v.status === "missing" ? "miss" : "ph"} />
            {v.label} · {v.status === "missing" ? "缺失" : "占位"}
          </div>
        ))}
      </div>}

      {flipBusy && <span className="sr-only">翻页中</span>}
    </div>
  );
}
