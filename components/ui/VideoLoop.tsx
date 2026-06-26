"use client";

import { useEffect, useRef } from "react";

interface VideoLoopProps {
  src: string;
  poster?: string;
  className?: string;
}

export function VideoLoop({ src, className = "" }: VideoLoopProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const webmSrc = src.replace(/\.mp4$/, ".webm");

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const start = () => {
      const p = video.play();
      if (p) p.catch(() => {});
    };

    if (reduce) {
      // Show a static first frame, do not loop-play
      video.load();
      return;
    }

    if (video.readyState >= 2) {
      start();
    } else {
      video.addEventListener("canplay", start, { once: true });
    }

    // Resume when the tab returns to the foreground (browsers pause bg-tab video)
    const onVisible = () => {
      if (!document.hidden && video.paused) start();
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      video.removeEventListener("canplay", start);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      className={`object-cover ${className}`}
    >
      <source src={webmSrc} type="video/webm" />
      <source src={src} type="video/mp4" />
    </video>
  );
}
