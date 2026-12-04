"use client";

import { useEffect, useRef, useState } from "react";

/* V7 EditorialMotionFrame：宣传册纸张内嵌动态影像
   无控制条 · 静音 · 离页自动暂停 · 回视按需恢复 · 加载失败回退静图 */
export default function EditorialMotionFrame({
  src, poster, fallback, label, accent = "#1F3A5F"
}: { src: string; poster?: string; fallback?: string; label?: string; accent?: string }) {
  const vid = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) { v.play().catch(() => {}); }
        else { v.pause(); }
      },
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <figure className="emf" aria-label={label} style={{ ["--emf-accent" as string]: accent }}>
      <div className="emf-frame">
        {failed && fallback ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={fallback} alt={label ?? ""} draggable={false} />
        ) : (
          <video
            ref={vid}
            src={src}
            poster={poster}
            muted loop playsInline autoPlay preload="metadata"
            onError={() => setFailed(true)}
          />
        )}
      </div>
      {label && <figcaption className="font-mono">{label}</figcaption>}
    </figure>
  );
}
