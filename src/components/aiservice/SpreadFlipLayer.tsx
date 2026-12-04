"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PageFlip } from "page-flip";

export default function SpreadFlipLayer({
  pages,
  startPage = 0,
  onSpreadChange
}: {
  pages: ReactNode[];
  startPage?: number;
  onSpreadChange?: (spread: number) => void;
}) {
  const holder = useRef<HTMLDivElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const pf = useRef<PageFlip | null>(null);
  const sourceHTML = useRef<string>("");
  const [page, setPage] = useState(startPage);

  useEffect(() => {
    if (!holder.current || !area.current) return;
    // [F-1 修复] 仅在 holder 处于 React 干净渲染状态（含完整 .pf-page）时更新快照；
    // StrictMode 重挂载时 holder 已被 destroy() 掏空/污染，此时保留首次的有效快照
    const fresh = holder.current.innerHTML;
    const probe = document.createElement("div");
    probe.innerHTML = fresh;
    if (probe.querySelectorAll(".pf-page").length > 0) {
      sourceHTML.current = fresh;
    }

    function build() {
      const el = holder.current;
      const box = area.current;
      if (!el || !box) return;
      // [F-1 修复] PageFlip.destroy() 源码会执行 block.remove()，把容器节点整个移出文档；
      // StrictMode 重挂载时 ref 仍指向这个"孤儿节点"，必须先重新接回文档再重建
      if (!el.isConnected) {
        box.insertBefore(el, box.firstChild);
      }
      const w = box.clientWidth;
      const h = box.clientHeight;
      if (!w || !h) return;
      if (pf.current) {
        pf.current.destroy();
        pf.current = null;
      }
      el.innerHTML = sourceHTML.current;
      const pageEls = el.querySelectorAll<HTMLElement>(".pf-page");
      if (pageEls.length === 0) {
        // [F-1 修复] 无有效书页时不初始化 PageFlip，避免空 loadFromHTML 破坏容器
        console.warn("[flip] snapshot has no pages, skip PageFlip init");
        return;
      }

      const instance = new PageFlip(el, {
        width: Math.round(w / 2),
        height: Math.round(h),
        size: "fixed",
        showCover: false,
        usePortrait: false,
        startPage,
        flippingTime: 900,
        maxShadowOpacity: 0.55,
        drawShadow: true,
        mobileScrollSupport: false,
        swipeDistance: 24
      });
      instance.loadFromHTML(pageEls);
      instance.on("flip", (e) => {
        setPage(e.data);
        onSpreadChange?.(Math.floor(e.data / 2));
      });
      pf.current = instance;
    }

    build();
    let lastW = area.current.clientWidth;
    const ro = new ResizeObserver(() => {
      const w = area.current?.clientWidth ?? 0;
      if (Math.abs(w - lastW) > 8) {
        lastW = w;
        build();
      }
    });
    ro.observe(area.current);
    return () => {
      ro.disconnect();
      pf.current?.destroy();
      pf.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="ai-flip-wrap" ref={area}>
      <div ref={holder} className="ai-flip-book">
        {pages.map((p, i) => (
          <div key={i} className="pf-page">
            {p}
          </div>
        ))}
      </div>

      <div className="ai-flip-ui">
        <button onClick={() => pf.current?.flipPrev()} disabled={page === 0} aria-label="上一页">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <span className="font-mono">
          {String(page + 1).padStart(2, "0")} / {String(pages.length).padStart(2, "0")}
        </span>
        <button
          onClick={() => pf.current?.flipNext()}
          disabled={page >= pages.length - 2}
          aria-label="下一页"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
