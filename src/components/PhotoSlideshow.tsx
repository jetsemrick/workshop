"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/posts";

const buttonStyle =
  "grid size-11 cursor-pointer place-items-center text-foreground/70 transition-colors hover:text-foreground focus-visible:outline-1";

export function PhotoSlideshow({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const count = photos.length;
  const move = useCallback((step: number) => {
    setIndex((current) => (current + step + count) % count);
  }, [count]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.target instanceof HTMLElement &&
          (event.target.isContentEditable || event.target.matches("input, textarea, select"))) return;
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [move]);

  return (
    <section aria-label="Photos" aria-roledescription="carousel">
      <div
        className="relative h-[min(125vw,68svh,36rem)] touch-pan-y touch-pinch-zoom select-none"
        onPointerDown={(event) => {
          if (event.pointerType === "mouse" || !event.isPrimary) return;
          start.current = { x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerCancel={() => { start.current = null; }}
        onPointerUp={(event) => {
          if (!start.current || !event.isPrimary) return;
          const dx = event.clientX - start.current.x;
          const dy = event.clientY - start.current.y;
          start.current = null;
          if (Math.abs(dx) > Math.max(40, Math.abs(dy))) move(dx < 0 ? 1 : -1);
        }}
      >
        {photos.map(({ src, alt }, i) => (
          <Image
            key={src}
            src={src}
            alt={alt}
            fill
            draggable={false}
            aria-hidden={i !== index}
            className={`object-contain motion-safe:transition-opacity duration-200 ${i === index ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      {count > 1 && (
        <div className="mt-3 flex items-center justify-center gap-3">
          <button type="button" aria-label="Previous photo" className={buttonStyle} onClick={() => move(-1)}>
            <ArrowLeft size={20} strokeWidth={1.5} />
          </button>
          <span aria-live="polite" aria-atomic="true" className="text-sm tabular-nums text-foreground/60">
            {index + 1} / {count}
            <span className="sr-only"> {photos[index].alt}</span>
          </span>
          <button type="button" aria-label="Next photo" className={buttonStyle} onClick={() => move(1)}>
            <ArrowRight size={20} strokeWidth={1.5} />
          </button>
        </div>
      )}
    </section>
  );
}
