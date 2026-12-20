"use client";

import { useRef, useState } from "react";

export function BrandFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  return (
    <figure className="w-full">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#071018] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
        <video
          ref={videoRef}
          className="aspect-video h-auto w-full object-cover"
          width={1920}
          height={1080}
          poster="/brand/film-poster.png"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="OrionTrustLabs engineering film, from complexity to trust"
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
        >
          <source src="/brand/OrionTrustLabs_Engineering_Trust.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {paused ? (
          <button
            type="button"
            className="otl-btn otl-btn-inverse absolute right-4 bottom-4 px-4 py-2 text-[13px]"
            onClick={() => {
              void videoRef.current?.play();
            }}
          >
            Play
          </button>
        ) : null}
      </div>
      <figcaption className="sr-only">
        OrionTrustLabs engineering film showing the path from complex on-chain systems to a trusted operational record.
      </figcaption>
    </figure>
  );
}
