"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import PieceCard from "@/components/pieces/PieceCard";
import type { Piece, ColorFamily } from "@/lib/content/types";
import { cn } from "@/lib/utils";

type Filter = { type: "all" } | { type: "color"; value: ColorFamily };

export default function CollectionGrid({
  pieces,
  families,
}: {
  pieces: Piece[];
  families: ColorFamily[];
}) {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<Filter>({ type: "all" });

  const shown = useMemo(() => {
    if (filter.type === "all") return pieces;
    return pieces.filter((p) => p.colorFamily === filter.value);
  }, [filter, pieces]);

  const isActive = (f: Filter) =>
    f.type === filter.type &&
    (f.type === "all" || (filter.type === "color" && f.value === filter.value));

  const chip = (label: string, f: Filter) => (
    <button
      key={label}
      type="button"
      onClick={() => setFilter(f)}
      className={cn(
        "rounded-full border px-4 py-2 font-sans text-[0.78rem] tracking-wide transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
        isActive(f)
          ? "border-zari/70 bg-zari/15 text-cream"
          : "border-cream/15 text-cream-muted hover:border-zari/40 hover:text-cream"
      )}
      aria-pressed={isActive(f)}
    >
      {label}
    </button>
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2.5">
        {chip("All weaves", { type: "all" })}
        {families.map((f) => chip(f, { type: "color", value: f }))}
      </div>

      <p className="mt-6 font-sans text-xs uppercase tracking-[0.2em] text-cream-faint">
        {shown.length} {shown.length === 1 ? "piece" : "pieces"}
      </p>

      <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((piece, i) => (
            <motion.div
              key={piece.slug}
              layout={!reduce}
              initial={{ opacity: 0, y: reduce ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -8 }}
              transition={{
                duration: 0.6,
                delay: reduce ? 0 : i * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <PieceCard piece={piece} priority={i < 3} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
