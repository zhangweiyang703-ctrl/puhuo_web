"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PageFlip } from "page-flip";
import PageContent from "./PageContent";

export default function PageFlipLayer({
  onFlipState,
  onPageChange,
  pages,
  resetSignal = 0,
  className = ""
}: {
  onFlipState?: (busy: boolean) => void;
  onPageChange?: (page: number) => void;
  pages?: ReactNode[];
  resetSignal?: number;
  className?: string;
}) {
  const FALLBACK_PAGES = ["01", "02", "03", "04", "05", "06"];
  const totalPages = pages?.length ?? FALLBACK_PAGES.length;
  const holder = useRef<HTMLDivElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const pf = useRef<PageFlip | null>(null);
  const sourceHTML = useRef<string>("");
  const [page, setPage] = useState(0);

  useEffect(() => {
    if (!holder.current || !area.current) return;

    // React 18 StrictMode 会执行 setup → cleanup → setup。
    // 只在仍能读到完整 React 页面节点时更新快照。
    const fresh = holder.current.innerHTML;
    const probe = document.createElement("div");
    probe.innerHTML = fresh;
    if (probe.querySelectorAll(".pf-page").length > 0) {
      sourceHTML.current = fresh;
    }

    let building = false;
    let resizeObserver: ResizeObserver | null = null;

    const syncVideos = (activePageIndex: number) => {
      const host = area.current;
      if (!host) return;
      const firstPageOfSpread = Math.floor(activePageIndex / 2) * 2;

      host.querySelectorAll<HTMLVideoElement>("video[data-book-video]").forEach((video) => {
        const pageNode = video.closest<HTMLElement>("[data-page-index]");
        const videoPage = Number(pageNode?.dataset.pageIndex ?? -1);
        const isCurrentSpread =
          videoPage === firstPageOfSpread || videoPage === firstPageOfSpread + 1;

        if (document.hidden || !isCurrentSpread) {
          video.pause();
          return;
        }

        if (video.readyState >= 1) {
          video.play().catch(() => undefined);
        } else {
          video.addEventListener("loadedmetadata", () => {
            const currentIndex = pf.current?.getCurrentPageIndex() ?? activePageIndex;
            const currentStart = Math.floor(currentIndex / 2) * 2;
            const stillOnCurrentSpread =
              videoPage === currentStart || videoPage === currentStart + 1;
            if (!document.hidden && stillOnCurrentSpread) {
              video.play().catch(() => undefined);
            }
          }, { once: true });
        }
      });
    };

    const build = () => {
      const el = holder.current;
      const box = area.current;
      if (!el || !box || building) return;
      building = true;

      try {
        // destroy() 可能会将原 holder 从文档树移除，故必须在 destroy 后重新接回。
        if (pf.current) {
          pf.current.destroy();
          pf.current = null;
        }
        if (!el.isConnected) {
          box.insertBefore(el, box.firstChild);
        }

        const w = box.clientWidth;
        const h = box.clientHeight;
        if (!w || !h || !sourceHTML.current) return;

        // 每次重建均从 React 首次渲染的完整快照恢复，不能读取被 PageFlip 改写的 DOM。
        el.innerHTML = sourceHTML.current;
        const pageEls = el.querySelectorAll<HTMLElement>(".pf-page");
        if (pageEls.length === 0) {
          console.warn("[flip] snapshot has no pages; initialization skipped");
          return;
        }

        const instance = new PageFlip(el, {
          width: Math.round(w / 2),
          height: Math.round(h),
          size: "fixed",
          showCover: false,
          usePortrait: false,
          flippingTime: 760,
          maxShadowOpacity: 0.42,
          drawShadow: true,
          mobileScrollSupport: false,
          swipeDistance: 24,
          useMouseEvents: true,
          startPage: 0
        });

        instance.loadFromHTML(pageEls);
        instance.on("flip", (event) => {
          const nextPage = Number(event.data) || 0;
          setPage(nextPage);
          syncVideos(nextPage);
        });
        instance.on("changeState", (event) => {
          onFlipState?.(event.data === "flipping" || event.data === "user_fold");
        });

        pf.current = instance;
        setPage(instance.getCurrentPageIndex());
        requestAnimationFrame(() => syncVideos(instance.getCurrentPageIndex()));
      } finally {
        building = false;
      }
    };

    build();

    let lastW = area.current.clientWidth;
    let lastH = area.current.clientHeight;
    resizeObserver = new ResizeObserver(() => {
      const w = area.current?.clientWidth ?? 0;
      const h = area.current?.clientHeight ?? 0;
      if (Math.abs(w - lastW) > 8 || Math.abs(h - lastH) > 8) {
        lastW = w;
        lastH = h;
        build();
      }
    });
    resizeObserver.observe(area.current);

    const onVisibility = () => {
      if (document.hidden) {
        area.current?.querySelectorAll<HTMLVideoElement>("video[data-book-video]").forEach((video) => video.pause());
      } else if (pf.current) {
        syncVideos(pf.current.getCurrentPageIndex());
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      resizeObserver?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      area.current?.querySelectorAll<HTMLVideoElement>("video[data-book-video]").forEach((video) => video.pause());
      pf.current?.destroy();
      pf.current = null;
      onFlipState?.(false);
    };
    // Page content is snapshotted once per mount; page count and HTML are intentionally stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (resetSignal <= 0) return;
    pf.current?.turnToPage(0);
  }, [resetSignal]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        pf.current?.flipNext();
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        pf.current?.flipPrev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const spreadTotal = Math.ceil(totalPages / 2);
  useEffect(() => { onPageChange?.(page); }, [page]);

  const spreadCurrent = Math.min(spreadTotal, Math.floor(page / 2) + 1);

  return (
    <div className={`m1-flip-wrap ${className}`} ref={area}>
      <button className="pf-hotzone pf-hotzone-l" aria-label="上一跨页" onClick={() => pf.current?.flipPrev()} />
      <button className="pf-hotzone pf-hotzone-r" aria-label="下一跨页" onClick={() => pf.current?.flipNext()} />
      <div ref={holder} className="m1-flip-book">
        {(pages ?? FALLBACK_PAGES.map((p) => (
          <div key={p} className="pf-page"><PageContent no={p} /></div>
        ))).map((node, i) => (
          <div key={i} className="pf-page" data-page-index={i}>{node}</div>
        ))}
      </div>

      <div className="m1-flip-ui">
        <button onClick={() => pf.current?.flipPrev()} disabled={page <= 0} aria-label="上一跨页">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <span className="font-mono">{String(spreadCurrent).padStart(2, "0")} / {String(spreadTotal).padStart(2, "0")}</span>
        <button onClick={() => pf.current?.flipNext()} disabled={page >= totalPages - 2} aria-label="下一跨页">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}

