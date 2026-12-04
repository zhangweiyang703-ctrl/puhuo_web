"use client";

export default function ShadowOverlay() {
  return (
    <div className="m1-layer m1-shadow" aria-hidden="true">
      <div className="m1-gutter" />
      <div className="m1-edge-shade" />
    </div>
  );
}
