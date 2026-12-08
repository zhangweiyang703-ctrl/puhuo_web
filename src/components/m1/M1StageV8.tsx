"use client";

import { useEffect, useRef, useState } from "react";
import PageFlipLayer from "./PageFlipLayer";
import { CHAPTER_PAGES_V8 } from "./ChapterPagesV8";

type Phase = "closed" | "opening" | "reading" | "closing";

export default function M1StageV8() {
  const [phase, setPhase] = useState<Phase>("closed");
  const [page, setPage] = useState(0);
  const [turning, setTurning] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opened = phase === "opening" || phase === "reading";

  useEffect(() => {
    if (phase === "reading") closeButton.current?.focus({ preventScroll: true });
  }, [phase]);

  useEffect(() => {
    if (phase !== "reading" || turning) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPhase("closing");
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [phase, turning]);

  function settle() {
    if (phase === "opening") setPhase("reading");
    if (phase === "closing") {
      setPhase("closed");
      setPage(0);
      requestAnimationFrame(() => openButton.current?.focus({ preventScroll: true }));
    }
  }

  return (
    <main className="v8-stage desk-stage" data-phase={phase} data-open={opened}>
      <div className="v8-ambient" aria-hidden="true">
        <img className="v8-ambient-video desk-photo" src="/images/m1/desk.jpg" alt="" />
        <div className="v8-ambient-shade" />
      </div>
      <header className="v8-topbar">
        <a className="v8-brand" href="/" aria-label="普火科技首页">puhuo</a>
        <span className="v8-topbar-year">二〇二六</span>
      </header>
      <h1 className="desk-title">普火科技<br />企业 AI 作品集</h1>
      <section className="desk-camera" aria-label="普火科技数字宣传册">
        <div className="v8-open-book desk-volume">
          <div className="desk-spread">
            <div className="v8-book-cover-under" />
            <div className="v8-book-page-stack" />
            <div className="v8-book-spine" />
            <div className="v8-book-pages">
              {phase !== "closed" && <PageFlipLayer pages={CHAPTER_PAGES_V8} className="v8-flip-wrap" onPageChange={setPage} onFlipState={setTurning} interactive={phase === "reading"} />}
            </div>
          </div>
          <div className="desk-lid" onTransitionEnd={(event) => {
            if (event.target === event.currentTarget && event.propertyName === "transform") settle();
          }}>
            <button ref={openButton} className="v8-cover-button desk-front" onClick={() => setPhase("opening")} disabled={phase !== "closed"} aria-label="打开普火科技数字宣传册">
              <img src="/logo-white.png" alt="普火科技" />
              <span>企业 AI 作品集</span>
            </button>
            {phase !== "reading" && <div className="desk-verso" aria-hidden="true">{CHAPTER_PAGES_V8[page - page % 2]}</div>}
          </div>
        </div>
      </section>
      <footer className="desk-controls">
        {phase === "closed" && <span>点击封面，打开作品集</span>}
        {phase === "reading" && <button ref={closeButton} disabled={turning} onClick={() => setPhase("closing")}>合上作品集</button>}
      </footer>
    </main>
  );
}
