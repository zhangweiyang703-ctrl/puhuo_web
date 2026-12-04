"use client";

import { PHOTO_LAYERS } from "@/lib/photo-assets";

export default function DeskBackground() {
  return (
    <div className="m1-layer m1-desk">
      {/* 静态真实摄影桌面（本层永不动） */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={PHOTO_LAYERS.desk.path!} alt="" draggable={false} />
      {/* 静态电影暗角：像苹果产品片的打灯，凝固不流动 */}
      <div className="m1-vignette" aria-hidden="true" />
    </div>
  );
}
