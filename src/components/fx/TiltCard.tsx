"use client";

import { useRef, useState, type ReactNode, type CSSProperties } from "react";

export default function TiltCard({
  children,
  className = "",
  intensity = 6
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<CSSProperties>({});
  const [glow, setGlow] = useState({ x: 50, y: 50, on: false });

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setStyle({
      transform: `perspective(700px) rotateY(${(px - 0.5) * intensity * 2}deg) rotateX(${(0.5 - py) * intensity * 2}deg) translateZ(6px)`
    });
    setGlow({ x: px * 100, y: py * 100, on: true });
  }

  function onLeave() {
    setStyle({ transform: "perspective(700px) rotateY(0deg) rotateX(0deg)" });
    setGlow((g) => ({ ...g, on: false }));
  }

  return (
    <div
      ref={ref}
      className={`relative transition-transform duration-200 ease-out ${className}`}
      style={style}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glow.on ? 1 : 0,
          background: `radial-gradient(240px circle at ${glow.x}% ${glow.y}%, rgba(34,211,238,0.16), transparent 65%)`
        }}
      />
    </div>
  );
}
