"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BookShellV4 } from "./BookShellV4";
import {
  BOOK_TRANSITIONS_V4,
  isBookPhaseV4,
  isCoverPhaseV4,
  shouldMountCaseVideoV4,
  type BookStateV4,
} from "./BookStateMachineV4";
import { AI_CUSTOMER_SERVICE_V4 } from "./pageDataV4";
import SpreadOverlayV4 from "./SpreadOverlayV4";
import SpreadRendererV4 from "./SpreadRendererV4";
import "./styles-v4.css";

export default function BookStageV4() {
  const shellHost = useRef<HTMLDivElement | null>(null);
  const shellRef = useRef<BookShellV4 | null>(null);
  const ambientVideoRef = useRef<HTMLVideoElement | null>(null);
  const timers = useRef<number[]>([]);
  const [state, setState] = useState<BookStateV4>("CLOSED");
  const [overlayHost, setOverlayHost] = useState<HTMLDivElement | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  const clearTimers = useCallback(() => {
    for (const id of timers.current) window.clearTimeout(id);
    timers.current = [];
  }, []);

  useEffect(() => {
    const host = shellHost.current;
    if (!host) return;
    const shell = new BookShellV4(host, {
      onFrame: (metrics) => {
        (window as unknown as { __V4_STAGE__?: unknown }).__V4_STAGE__ = metrics;
      },
    });
    shellRef.current = shell;
    shell.setPhase(stateRef.current);
    setOverlayHost(shell.overlayElement);

    const pointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      shell.pointerMove(x, y);
    };
    const pointerLeave = () => shell.pointerMove(0, 0);
    host.addEventListener("pointermove", pointerMove);
    host.addEventListener("pointerleave", pointerLeave);

    return () => {
      host.removeEventListener("pointermove", pointerMove);
      host.removeEventListener("pointerleave", pointerLeave);
      shell.dispose();
      shellRef.current = null;
      setOverlayHost(null);
    };
  }, []);

  useEffect(() => {
    shellRef.current?.setPhase(state);
  }, [state]);

  useEffect(() => {
    const ambient = ambientVideoRef.current;
    if (!ambient) return;
    if (isCoverPhaseV4(state)) {
      ambient.play().catch(() => undefined);
    } else {
      ambient.pause();
    }
  }, [state]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const open = useCallback(() => {
    const current = stateRef.current;
    if (current !== "CLOSED" && current !== "HOVER_PREVIEW") return;
    setState("FOCUSED");
    clearTimers();
    timers.current.push(
      window.setTimeout(() => {
        if (stateRef.current === "FOCUSED") setState("OPENING");
      }, BOOK_TRANSITIONS_V4.focusedDelayMs),
      window.setTimeout(() => {
        if (stateRef.current === "OPENING") setState("OPENED");
      }, BOOK_TRANSITIONS_V4.openingDurationMs)
    );
  }, [clearTimers]);

  const closeToCover = useCallback(() => {
    if (stateRef.current !== "OPENED") return;
    setState("CLOSING");
    clearTimers();
    timers.current.push(
      window.setTimeout(() => {
        if (stateRef.current === "CLOSING") setState("CLOSED");
      }, BOOK_TRANSITIONS_V4.closingDurationMs)
    );
  }, [clearTimers]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" || event.key === "Escape") closeToCover();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeToCover]);

  const handleVideoElement = useCallback((element: HTMLVideoElement | null) => {
    shellRef.current?.setVideo(element);
  }, []);

  const page = AI_CUSTOMER_SERVICE_V4;
  const coverHint = useMemo(
    () => (state === "HOVER_PREVIEW" ? "轻启封面 · 点击进入" : "悬停轻启 · 点击打开"),
    [state]
  );

  return (
    <div
      className="v4stage"
      data-state={state}
      onMouseEnter={() => stateRef.current === "CLOSED" && setState("HOVER_PREVIEW")}
      onMouseLeave={() => stateRef.current === "HOVER_PREVIEW" && setState("CLOSED")}
      onClick={() => {
        if (stateRef.current === "CLOSED" || stateRef.current === "HOVER_PREVIEW") open();
      }}
    >
      <div className="v4-shell-host" ref={shellHost} aria-hidden={!isBookPhaseV4(state)} />

      {shouldMountCaseVideoV4(state) && (
        <SpreadRendererV4 page={page} active={state === "OPENED"} onVideoElement={handleVideoElement} />
      )}

      {overlayHost &&
        createPortal(<SpreadOverlayV4 page={page} active={state === "OPENED"} />, overlayHost)}

      <div className="v4-cover" aria-hidden={!isCoverPhaseV4(state)}>
        <video
          ref={ambientVideoRef}
          src="/assets/v4/ambient.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <div className="v4-cover-shade" />
        <div className="v4-cover-text">
          <span className="v4-logo">puhuo</span>
          <h1>
            把 AI 火种，<br />
            点进真实业务。
          </h1>
          <p>普火科技 · 企业 AI 动态案例集</p>
          <em>{coverHint}</em>
        </div>
      </div>

      {state === "OPENED" && (
        <div className="v4-toolbar">
          <span className="v4-logo">puhuo</span>
          <span className="v4-toolbar-label">当前样页 · AI 私域客服</span>
          <button type="button" disabled title="仅案例 01 已完成">
            下一页
          </button>
          <button type="button" onClick={closeToCover}>
            上一页
          </button>
        </div>
      )}
    </div>
  );
}
