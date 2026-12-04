"use client";

import { PHOTO_LAYERS } from "@/lib/photo-assets";

export default function BookBase({ open }: { open: boolean }) {
  if (open) {
    return (
      <div className="m1-book-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={PHOTO_LAYERS.bookOpenBase.path!} alt="打开的画册" draggable={false} />
      </div>
    );
  }
  return (
    <div className="m1-book-img">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={PHOTO_LAYERS.bookClosed.path!} alt="精装画册" draggable={false} />
    </div>
  );
}
