"use client";

import { useEffect, useState } from "react";

export function BrandFilmControls({ videoId }: { videoId: string }) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const video = document.getElementById(videoId);
    if (!(video instanceof HTMLVideoElement)) return;

    const sync = () => setPaused(video.paused);
    sync();
    video.addEventListener("play", sync);
    video.addEventListener("pause", sync);
    return () => {
      video.removeEventListener("play", sync);
      video.removeEventListener("pause", sync);
    };
  }, [videoId]);

  if (!paused) return null;

  return (
    <button
      type="button"
      className="otl-btn otl-btn-inverse absolute right-4 bottom-4 px-4 py-2 text-[13px]"
      onClick={() => {
        const video = document.getElementById(videoId);
        if (video instanceof HTMLVideoElement) void video.play();
      }}
    >
      Play
    </button>
  );
}
