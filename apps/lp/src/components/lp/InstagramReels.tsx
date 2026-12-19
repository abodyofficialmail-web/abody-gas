"use client";

import { useState, useEffect } from "react";
import { INSTAGRAM_REELS } from "@/lib/constants";

const covers = [
  "/features/training.png",
  "/features/stretch.jpg",
  "/features/continue-private.jpg",
];

function ReelCard({ reel, idx }: { reel: (typeof INSTAGRAM_REELS)[number]; idx: number }) {
  const [thumbnail, setThumbnail] = useState<string | null>(reel.thumbnail ?? null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (thumbnail || imgError) return;
    fetch(`/api/reel-thumbnail?url=${encodeURIComponent(reel.url)}`)
      .then((r) => r.ok ? r.json() : null)
      .then((data) => data?.thumbnail && setThumbnail(data.thumbnail))
      .catch(() => {});
  }, [reel.url, thumbnail, imgError]);

  const cover = covers[idx % covers.length];

  return (
    <a
      href={reel.url}
      aria-label={`トレーニング風景 ${idx + 1} をInstagramで開く`}
      target="_blank"
      rel="noopener noreferrer"
      className="relative flex-shrink-0 w-[280px] sm:w-[320px] snap-start block rounded-2xl overflow-hidden shadow-soft border border-neutral-100 aspect-[9/16] max-h-[400px] bg-neutral-100 hover:opacity-90 transition-opacity group"
    >
      {/* Keep the local cover visible until the remote image has loaded. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={cover} alt="" className="absolute inset-0 w-full h-full object-cover" />
      {thumbnail && !imgError && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={thumbnail}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity"
          referrerPolicy="no-referrer"
          onLoad={(event) => { event.currentTarget.style.opacity = "1"; }}
          onError={() => setImgError(true)}
        />
      )}
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/65 via-black/5 to-transparent">
        <span aria-hidden="true" className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center text-2xl pl-1 text-neutral-800 shadow-lg group-hover:scale-105 transition-transform">▶</span>
        <span className="absolute bottom-5 text-sm font-bold text-white">Instagramで見る ↗</span>
      </div>
    </a>
  );
}

export function LPInstagramReels() {
  if (INSTAGRAM_REELS.length === 0) {
    return (
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-base sm:text-lg font-bold text-center text-neutral-900 mb-10 sm:mb-12 tracking-wide">トレーニング風景</h2>
          <p className="text-center text-neutral-500 text-sm">
            src/lib/constants.ts の INSTAGRAM_REEL_URLS にReelのURLを追加してください
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="reels" className="scroll-mt-20 py-16 sm:py-24 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-base sm:text-lg font-bold text-center text-neutral-900 mb-10 sm:mb-12 tracking-wide">トレーニング風景</h2>
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide -mx-4 px-4 pb-2">
          {INSTAGRAM_REELS.map((reel, idx) => (
            <ReelCard key={idx} reel={reel} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
