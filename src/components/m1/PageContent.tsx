"use client";

import { PHOTO_LAYERS } from "@/lib/photo-assets";

/* 魔法报纸：纸与字是静止的，只有"印刷照片"在呼吸（MiniMax 循环影像） */
const EDITS: Record<string, { word: string; cap: string; photo?: string; label?: string; still?: boolean }> = {
  "01": { word: "火种", cap: "普罗米修斯之火 · 品牌起源", photo: "/videos/m1-spark.mp4", label: "火种 · 会动的照片" },
  "02": { word: "信笺", cap: "每一次应答，都恰如其分", photo: "/videos/m1-desk.mp4", label: "桌面光影 · 会动的照片" },
  "03": { word: "客服", cap: "对话即服务 · 7×24 在线", photo: "/images/m1/p03-service.jpg", label: "客服 · 影棚静物", still: true },
  "04": { word: "获客", cap: "智能外呼与线索管理", photo: "/images/m1/p04-growth.jpg", label: "获客 · 影棚静物", still: true },
  "05": { word: "漫剧", cap: "AI 内容生成 · 叙事新介质", photo: "/images/m1/p05-drama.jpg", label: "漫剧 · 影棚静物", still: true },
  "06": { word: "同行", cap: "预约演示 · puhuo", photo: "/images/m1/p06-together.jpg", label: "同行 · 影棚静物", still: true },
};

export default function PageContent({ no }: { no: string }) {
  const e = EDITS[no] ?? { word: "", cap: "" };
  return (
    <div className="m1-page" style={{ backgroundImage: `url(${PHOTO_LAYERS.paperTexture.path})` }}>
      <span className="m1-page-no font-mono">{no}</span>

      <div className="m1-edit">
        <h2 className="m1-edit-word">{e.word}</h2>
        <p className="m1-edit-cap">{e.cap}</p>
        {e.photo && (
          <figure className="m1-photo" aria-label={e.label}>
            {e.still ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={e.photo} alt={e.label ?? ""} draggable={false} />
            ) : (
              <video src={e.photo} autoPlay muted loop playsInline preload="auto" />
            )}
            <figcaption className="font-mono">{e.label}</figcaption>
          </figure>
        )}
      </div>

      <span className="m1-page-foot font-mono">PUHUO · AI BROCHURE</span>
    </div>
  );
}
