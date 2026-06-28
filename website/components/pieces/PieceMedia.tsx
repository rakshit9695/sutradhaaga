"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { PieceImage } from "@/lib/content/types";
import { cn } from "@/lib/utils";

/**
 * Exhibit media: a large primary image plus detail thumbnails, with a
 * click-to-inspect lightbox. The weave is the luxury — so we let people
 * look closely.
 */
export default function PieceMedia({ images }: { images: PieceImage[] }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);

  const safe = images.length ? images : [];
  const current = safe[active] ?? safe[0];

  const step = useCallback(
    (dir: number) =>
      setActive((i) => (i + dir + safe.length) % safe.length),
    [safe.length]
  );

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(false);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [zoom, step]);

  if (!current) return null;

  return (
    <div>
      {/* Primary */}
      <button
        type="button"
        onClick={() => setZoom(true)}
        className="group relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden rounded-sm bg-ink-2 ring-1 ring-zari/15"
        aria-label="Inspect this image closely"
      >
        <Image
          src={current.src}
          alt={current.alt}
          fill
          priority
          sizes="(min-width: 1024px) 48vw, 92vw"
          className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          style={{ objectPosition: current.position ?? "center" }}
        />
        <div className="plate-veil pointer-events-none absolute inset-0" />
        <span className="eyebrow absolute bottom-4 right-4 rounded-full bg-ink/60 px-3 py-1.5 text-[0.62rem] text-cream-muted backdrop-blur-sm">
          Click to inspect
        </span>
      </button>

      {/* Thumbnails */}
      {safe.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {safe.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
              aria-current={i === active}
              className={cn(
                "relative aspect-square overflow-hidden rounded-sm ring-1 transition-all duration-400",
                i === active
                  ? "ring-zari/70"
                  : "ring-cream/10 opacity-70 hover:opacity-100"
              )}
            >
              <Image
                src={img.src}
                alt=""
                fill
                sizes="120px"
                className="object-cover"
                style={{ objectPosition: img.position ?? "center" }}
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {zoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-deep/95 backdrop-blur-md"
            onClick={() => setZoom(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
          >
            <motion.div
              key={current.src}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[82vh] w-[92vw] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="92vw"
                className="object-contain"
              />
            </motion.div>

            <button
              type="button"
              onClick={() => setZoom(false)}
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-zari/60"
              aria-label="Close viewer"
            >
              ✕
            </button>

            {safe.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-zari/60"
                  aria-label="Previous image"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-zari/60"
                  aria-label="Next image"
                >
                  →
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
