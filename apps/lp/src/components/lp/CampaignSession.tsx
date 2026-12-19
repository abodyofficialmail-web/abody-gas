"use client";

import { useEffect, useRef } from "react";

export function CampaignSession({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      if (!video) return;
      if (visible && !motion.matches) {
        video.play().catch(() => { /* The poster remains visible if autoplay is blocked. */ });
      } else {
        video.pause();
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      video.pause();
    };
  }, []);

  return (
    <div className={compact ? "session-art compact" : "session-art"} aria-hidden="true">
      {!compact && (
        <video ref={ref} muted loop playsInline preload="none"
          poster="/features/training.png" src="/hero-video2.mp4" />
      )}
      <div className="session-copy">
        {!compact && <><span>受け放題パーソナル</span><em>最初の2ヶ月</em></>}
        <strong>50<small>%<br />OFF</small></strong>
      </div>
    </div>
  );
}
