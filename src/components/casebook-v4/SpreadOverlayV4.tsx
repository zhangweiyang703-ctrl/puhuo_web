"use client";

import type { V4CasePage } from "./pageDataV4";

export default function SpreadOverlayV4({
  page,
  active,
}: {
  page: V4CasePage;
  active: boolean;
}) {
  return (
    <div className="v4-overlay-content" data-active={active} aria-hidden={!active}>
      <div className="v4-overlay-title-block">
        <span className="v4-chapter">{page.chapter}</span>
        <h2>
          {page.title.map((line, index) => (
            <span key={line} style={{ transitionDelay: `${0.24 + index * 0.14}s` }}>
              {line}
            </span>
          ))}
        </h2>
        <p className="v4-overlay-subtitle">{page.subtitle}</p>
      </div>

      <div className="v4-overlay-note">
        <span className="v4-note-rule" />
        <p>{page.note}</p>
      </div>

      <div className="v4-overlay-meta">
        <span className="v4-logo">puhuo</span>
        <span>动态案例影像</span>
        <span>
          {page.pageNo} / {page.totalPages}
        </span>
      </div>
    </div>
  );
}
