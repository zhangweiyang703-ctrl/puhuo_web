"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import PageFlipLayer from "./PageFlipLayer";
import { CHAPTER_PAGES_V8 } from "./ChapterPagesV8";

type Phase = "closed" | "opening" | "reading" | "closing";

export default function M1StageV8() {
  const [phase, setPhase] = useState<Phase>("closed");
  const [hovered, setHovered] = useState(false);
  const timer = useRef<number | null>(null);

  const open = useCallback(() => {
    if (phase !== "closed") return;
    setHovered(false);
    setPhase("opening");
    timer.current = window.setTimeout(() => setPhase("reading"), 860);
  }, [phase]);

  const close = useCallback(() => {
    if (phase !== "reading") return;
    setPhase("closing");
    timer.current = window.setTimeout(() => setPhase("closed"), 620);
  }, [phase]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && phase === "reading") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, close]);

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  const showBook = phase === "opening" || phase === "reading" || phase === "closing";

  return (
    <main className="v8-stage" data-phase={phase}>
      <div className="v8-ambient" aria-hidden="true">
        <video
          className="v8-ambient-video"
          src="/videos/m1-desk.mp4"
          poster="/assets/photography/v8-desk-poster.jpg"
          muted
          loop
          autoPlay
          playsInline
          preload="metadata"
        />
        <div className="v8-ambient-shade" />
        <div className="v8-ambient-light" />
      </div>

      <header className="v8-topbar">
        <a className="v8-brand" href="/" aria-label="普火科技首页">puhuo</a>
        <span className="v8-topbar-divider" />
        <span className="v8-topbar-title">普火科技 · 企业 AI 作品集</span>
        <span className="v8-topbar-year">二〇二六</span>
      </header>

      {(phase === "closed" || phase === "opening") && (
        <section className="v8-cover-scene" aria-label="宣传册封面">
          <div className="v8-cover-overline">
            <span>企业数字作品集</span>
            <i />
            <span>品牌 · 产品 · 实践</span>
          </div>

          <button
            type="button"
            className={`v8-cover-button${hovered ? " is-hovered" : ""}`}
            onMouseEnter={() => phase === "closed" && setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
            onClick={open}
            aria-label="打开普火科技数字宣传册"
          >
            <span className="v8-cover-pages" aria-hidden="true" />
            <span className="v8-cover-inner-leaf" aria-hidden="true" />
            <span className="v8-cover-board" aria-hidden="true">
              <span className="v8-cover-spine" />
              <span className="v8-cover-emboss-rule" />
              <span className="v8-cover-content">
                <span className="v8-cover-logo">puhuo</span>
                <span className="v8-cover-small">普火科技 · 2026</span>
                <span className="v8-cover-title">把 AI 火种，<br /><em>点进真实业务。</em></span>
                <span className="v8-cover-subtitle">企业 AI 数字作品集</span>
                <span className="v8-cover-bottom">
                  <span>品牌 / 产品 / 案例</span>
                  <span>从场景出发</span>
                </span>
              </span>
            </span>
          </button>

          <p className="v8-cover-hint">
            <span className="v8-hint-line" />
            将鼠标移至画册，轻触开启
            <span className="v8-hint-line" />
          </p>
        </section>
      )}

      {showBook && (
        <section className={`v8-reading-scene${phase === "opening" ? " is-opening" : ""}${phase === "closing" ? " is-closing" : ""}`} aria-label="宣传册内页">
          <div className="v8-reading-heading">
            <span>普火科技 · 企业 AI 作品集</span>
            <span>向右翻阅 · 探索普火</span>
          </div>

          <div className="v8-open-book">
            <div className="v8-book-cover-under" aria-hidden="true" />
            <div className="v8-book-page-stack" aria-hidden="true" />
            <div className="v8-book-spine" aria-hidden="true" />
            <div className="v8-book-pages">
              <PageFlipLayer
                pages={CHAPTER_PAGES_V8}
                className="v8-flip-wrap"
              />
            </div>
          </div>

          <div className="v8-reading-bottom">
            <span>普火科技 · 企业 AI 数字作品集</span>
            <button type="button" onClick={close} disabled={phase !== "reading"}>
              返回封面 <span aria-hidden="true">↗</span>
            </button>
          </div>
        </section>
      )}

      <div className="v8-corner-note" aria-hidden="true">
        <span>广州</span><i /> <span>普火科技</span>
      </div>
    </main>
  );
}
