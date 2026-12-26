"use client";

import Link from "next/link";
import { useId, useState } from "react";

export type Slide = {
  id: string;
  label: string;
  kicker?: string;
  title: string;
  content: React.ReactNode;
  href?: string;
  action?: string;
};

export function ContentSlider({
  slides,
  label,
}: {
  slides: Slide[];
  label: string;
}) {
  const [index, setIndex] = useState(0);
  const tablistId = useId();
  const slide = slides[index];

  function go(next: number) {
    const total = slides.length;
    setIndex((next + total) % total);
  }

  if (!slide) return null;

  return (
    <div
      className="content-slider"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(index + 1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(index - 1);
        }
      }}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">{label}</p>
        <p className="font-mono text-[12px] text-muted">
          {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </p>
      </div>

      <div
        id={tablistId}
        role="tablist"
        aria-label={label}
        className="mt-4 -mx-1 flex gap-2 overflow-x-auto p-1"
      >
        {slides.map((item, itemIndex) => {
          const selected = itemIndex === index;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${tablistId}-${item.id}`}
              id={`${tablistId}-tab-${item.id}`}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] transition-colors ${
                selected
                  ? "border-accent bg-accent/15 text-ink"
                  : "border-line bg-paper/60 text-body hover:border-accent/40 hover:text-ink"
              }`}
              onClick={() => setIndex(itemIndex)}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <article
        key={slide.id}
        id={`${tablistId}-${slide.id}`}
        role="tabpanel"
        aria-labelledby={`${tablistId}-tab-${slide.id}`}
        className="slider-panel mt-6 rounded-2xl border border-line bg-paper/80 p-5 sm:p-7"
      >
        {slide.kicker ? <p className="eyebrow">{slide.kicker}</p> : null}
        <h2 className="mt-3 text-[1.55rem] leading-snug font-medium tracking-[-0.02em] text-ink">{slide.title}</h2>
        <div className="mt-5 text-[16px] leading-7 text-body">{slide.content}</div>
        {slide.href ? (
          <Link href={slide.href} className="mt-6 inline-flex text-sm text-accent-deep underline underline-offset-4">
            {slide.action ?? "Read more"}
          </Link>
        ) : null}
      </article>

      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          className="otl-btn otl-btn-light otl-btn-secondary inline-flex px-4 py-2 text-[13px]"
          onClick={() => go(index - 1)}
        >
          Previous
        </button>
        <div className="flex gap-1.5" aria-hidden="true">
          {slides.map((item, itemIndex) => (
            <span
              key={item.id}
              className={`h-1.5 rounded-full transition-all ${itemIndex === index ? "w-6 bg-accent" : "w-1.5 bg-line-strong"}`}
            />
          ))}
        </div>
        <button
          type="button"
          className="otl-btn otl-btn-light otl-btn-primary inline-flex px-4 py-2 text-[13px]"
          onClick={() => go(index + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
