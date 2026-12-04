"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, FolderKanban } from "lucide-react";

/**
 * Reusable project screenshot carousel with hover prev/next arrows,
 * bottom-right slide counter pill, and optional thumbnail strip.
 */
export default function ProjectMediaCarousel({
  images = [],
  title = "Project preview",
  aspectClass = "aspect-16/10",
  showThumbnails = false,
  autoPlay = true,
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = images.length;
  const safeIndex = count > 0 ? index % count : 0;

  useEffect(() => {
    if (!autoPlay || paused || count <= 1) return undefined;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, 4500);
    return () => clearInterval(timer);
  }, [autoPlay, paused, count]);

  function handlePrev() {
    if (count <= 1) return;
    setIndex((prev) => (prev - 1 + count) % count);
  }

  function handleNext() {
    if (count <= 1) return;
    setIndex((prev) => (prev + 1) % count);
  }

  if (count === 0) {
    return (
      <div
        className={`flex w-full items-center justify-center rounded-2xl border border-[#0F172A]/12 bg-[#e7e5e0]/70 ${aspectClass}`}
      >
        <div className="flex flex-col items-center gap-2 text-[#64748B]">
          <FolderKanban className="h-7 w-7" />
          <span className="text-xs font-medium">Preview coming soon</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className={`group relative w-full overflow-hidden rounded-2xl border border-[#0F172A]/12 bg-[#e7e5e0]/70 shadow-[0_8px_28px_-12px_rgba(15,23,42,0.12)] ${aspectClass}`}
      >
        <Image
          src={images[safeIndex]}
          alt={`${title} screenshot ${safeIndex + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, 60vw"
          className="object-cover object-top"
        />

        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous screenshot"
              className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#0F172A]/10 bg-[#f2f1ef]/90 text-[#0F172A] opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-200 hover:bg-[#f2f1ef] group-hover:opacity-100 focus-visible:opacity-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next screenshot"
              className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#0F172A]/10 bg-[#f2f1ef]/90 text-[#0F172A] opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-200 hover:bg-[#f2f1ef] group-hover:opacity-100 focus-visible:opacity-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <span className="absolute bottom-3 right-3 rounded-xl border border-[#0F172A]/10 bg-[#f2f1ef]/90 px-2.5 py-1 text-xs font-medium text-[#475569] shadow-xs backdrop-blur-sm">
              {safeIndex + 1} / {count}
            </span>
          </>
        ) : null}
      </div>

      {showThumbnails && count > 1 ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {images.map((src, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={`${src}-${idx}`}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Select screenshot ${idx + 1}`}
                aria-current={active ? "true" : undefined}
                className={`relative h-12 w-20 overflow-hidden rounded-xl border transition-all ${
                  active
                    ? "border-[#0F172A] ring-2 ring-[#0F172A]/15"
                    : "border-[#0F172A]/12 opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={src}
                  alt={`${title} thumbnail ${idx + 1}`}
                  fill
                  unoptimized
                  sizes="80px"
                  className="object-cover object-top"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
