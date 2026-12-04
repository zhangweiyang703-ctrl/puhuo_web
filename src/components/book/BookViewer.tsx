"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import FlippablePage from "./FlippablePage";
import BookChrome from "./BookChrome";
import P01Cover from "../pages/P01Cover";
import P02Brand from "../pages/P02Brand";
import P03Matrix from "../pages/P03Matrix";
import P04Service from "../pages/P04Service";
import P05Growth from "../pages/P05Growth";
import P06Content from "../pages/P06Content";
import P07Cases from "../pages/P07Cases";
import P08Process from "../pages/P08Process";
import P09Contact from "../pages/P09Contact";
import BackCover from "../pages/BackCover";

export default function BookViewer({ onClosed }: { onClosed: () => void }) {
  const sheets = [
    { label: "目录", front: <P01Cover />, back: <P02Brand /> },
    { label: "产品", front: <P03Matrix />, back: <P04Service /> },
    { label: "获客", front: <P05Growth />, back: <P06Content /> },
    { label: "案例", front: <P07Cases />, back: <P08Process /> },
    { label: "联系", front: <P09Contact />, back: <BackCover /> }
  ];
  const spreadLabels = ["目录", "品牌 · 产品", "客服 · 获客", "内容 · 案例", "流程 · 联系", "封底"];

  const [sheet, setSheet] = useState(0);
  const [busy, setBusy] = useState(false);
  const wheelAcc = useRef(0);
  const dragX = useRef<number | null>(null);
  const N = sheets.length;

  const go = useCallback(
    (dir: 1 | -1) => {
      if (busy) return;
      setSheet((s) => {
        const next = Math.min(N, Math.max(0, s + dir));
        if (next !== s) setBusy(true);
        return next;
      });
    },
    [busy, N]
  );

  const jump = useCallback(
    (target: number) => {
      if (busy || target === sheet) return;
      setBusy(true);
      setSheet(target);
    },
    [busy, sheet]
  );

  useEffect(() => {
    if (!busy) return;
    const t = setTimeout(() => setBusy(false), 850);
    return () => clearTimeout(t);
  }, [busy, sheet]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  function onWheel(e: React.WheelEvent) {
    wheelAcc.current += e.deltaY + e.deltaX;
    if (Math.abs(wheelAcc.current) > 60) {
      go(wheelAcc.current > 0 ? 1 : -1);
      wheelAcc.current = 0;
    }
  }

  return (
    <div className="book-stage" onWheel={onWheel}>
      <div
        className="book"
        onPointerDown={(e) => {
          dragX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragX.current === null) return;
          const dx = e.clientX - dragX.current;
          if (Math.abs(dx) > 55) go(dx < 0 ? 1 : -1);
          dragX.current = null;
        }}
        onPointerLeave={() => {
          dragX.current = null;
        }}
      >
        {/* 内封 / 封底底板 */}
        <div className="board left">
          <div className="flex h-full flex-col items-center justify-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-white.png" alt="普火科技" className="w-20 opacity-90" />
            <span className="font-mono text-[9px] tracking-[0.34em] text-white/35">THE PROMETHEAN FIRE</span>
          </div>
        </div>
        <div className="board right" />

        {sheets.map((s, i) => (
          <FlippablePage
            key={i}
            flipped={i < sheet}
            z={i < sheet ? i : N - i}
            front={s.front}
            back={s.back}
          />
        ))}
      </div>

      <BookChrome
        spread={sheet}
        total={N + 1}
        labels={spreadLabels}
        onPrev={() => go(-1)}
        onNext={() => go(1)}
        onJump={jump}
        onClosed={onClosed}
        canPrev={sheet > 0}
        canNext={sheet < N}
      />
    </div>
  );
}
