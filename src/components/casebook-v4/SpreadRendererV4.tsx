"use client";

import { useCallback, useEffect, useRef } from "react";
import type { V4CasePage } from "./pageDataV4";

type Metrics = {
  src: string;
  readyState: number;
  paused: boolean;
  currentTime: number;
  networkState: number;
};

function readMetrics(video: HTMLVideoElement, source: string): Metrics {
  return {
    src: source,
    readyState: video.readyState,
    paused: video.paused,
    currentTime: video.currentTime,
    networkState: video.networkState,
  };
}

/**
 * The video is deliberately outside the visible layout. Its frames are used by
 * Three.js VideoTexture as the physical spread surface, so no CSS video card,
 * poster stand-in, or second playback instance can appear.
 */
export default function SpreadRendererV4({
  page,
  active,
  onVideoElement,
}: {
  page: V4CasePage;
  active: boolean;
  onVideoElement: (element: HTMLVideoElement | null) => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const handleRef = useCallback(
    (element: HTMLVideoElement | null) => {
      videoRef.current = element;
      onVideoElement(element);
    },
    [onVideoElement]
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const report = () => {
      (window as unknown as { __V4_CASE_VIDEO__?: Metrics }).__V4_CASE_VIDEO__ = readMetrics(
        video,
        page.videoSrc
      );
    };

    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.addEventListener("loadedmetadata", report);
    video.addEventListener("timeupdate", report);
    video.addEventListener("play", report);
    video.addEventListener("pause", report);
    video.addEventListener("error", report);
    report();

    return () => {
      video.removeEventListener("loadedmetadata", report);
      video.removeEventListener("timeupdate", report);
      video.removeEventListener("play", report);
      video.removeEventListener("pause", report);
      video.removeEventListener("error", report);
    };
  }, [page.videoSrc]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;

    if (active) {
      const start = () => {
        video.play().catch(() => {
          window.setTimeout(() => video.play().catch(() => undefined), 120);
        });
      };
      if (video.readyState >= 1) start();
      else video.addEventListener("loadeddata", start, { once: true });
      return () => video.removeEventListener("loadeddata", start);
    }

    video.pause();
    return undefined;
  }, [active]);

  return (
    <video
      ref={handleRef}
      className="v4-source-video"
      src={page.videoSrc}
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      controls={false}
    />
  );
}
