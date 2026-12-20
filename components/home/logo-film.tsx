"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type FilmHandle = {
  replay: () => void;
  resize: () => void;
  dispose: () => void;
};

export function LogoFilm() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handleRef = useRef<FilmHandle | null>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [logoOn, setLogoOn] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || failed) return;

    let cancelled = false;
    let observer: ResizeObserver | null = null;
    let visibility: IntersectionObserver | null = null;

    const start = async () => {
      try {
        const { createBrandFilm } = await import("@/components/home/brand-film-scene");
        if (cancelled || !canvasRef.current) return;
        const handle = createBrandFilm(canvasRef.current, {
          onReveal: () => setLogoOn(true),
          onHideLogo: () => setLogoOn(false),
        });
        handleRef.current = handle;
        handle.resize();
        setReady(true);
        setPlaying(true);
        observer = new ResizeObserver(() => handle.resize());
        observer.observe(canvasRef.current);
      } catch {
        if (!cancelled) setFailed(true);
      }
    };

    visibility = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          visibility?.disconnect();
          void start();
        }
      },
      { threshold: 0.15 },
    );
    visibility.observe(canvas);

    return () => {
      cancelled = true;
      visibility?.disconnect();
      observer?.disconnect();
      handleRef.current?.dispose();
      handleRef.current = null;
    };
  }, [failed]);

  function replay() {
    setLogoOn(false);
    setPlaying(true);
    handleRef.current?.replay();
  }

  const showPoster = failed || !ready;
  const showLogo = logoOn;

  return (
    <figure className="w-full">
      <div className="relative overflow-hidden border border-line bg-[#071018]">
        <div className="relative aspect-video w-full">
          <canvas
            ref={canvasRef}
            className={`absolute inset-0 h-full w-full ${showPoster ? "opacity-0" : "opacity-100"}`}
            aria-hidden={showPoster}
          />
          {showPoster ? (
            <Image
              src="/brand/film-poster.png"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
              unoptimized
              priority
            />
          ) : null}
          <div
            className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${
              showLogo ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src="/brand/mark.png"
              alt="OrionTrustLabs mark"
              width={550}
              height={627}
              unoptimized
              className="h-[90%] w-auto object-contain"
              priority
            />
          </div>
        </div>
        {failed ? (
          <button
            type="button"
            onClick={replay}
            className="absolute right-3 bottom-3 border border-line-strong bg-[#071018]/80 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-muted uppercase hover:text-ink"
          >
            Play
          </button>
        ) : null}
      </div>
      <figcaption className="sr-only">
        A cinematic sequence in which physical network nodes form, resolve into structure, and settle into the
        OrionTrustLabs mark.
      </figcaption>
      <span className="sr-only">{playing ? "Brand sequence playing" : "Brand sequence settled on the logo"}</span>
    </figure>
  );
}
