"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * The signature: a single gold thread that draws itself as it enters view,
 * stitching one section to the next. Sit it between sections as a divider.
 */
export default function GoldThread({
  className,
  height = 260,
}: {
  className?: string;
  height?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "end 55%"],
  });
  const drawn = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const pathLength = reduce ? 1 : drawn;

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn("relative mx-auto flex justify-center", className)}
      style={{ height }}
    >
      <svg
        viewBox="0 0 40 320"
        preserveAspectRatio="none"
        className="h-full w-10 overflow-visible"
        fill="none"
      >
        <motion.path
          d="M20 2 C 38 56, 2 110, 20 162 C 38 214, 6 266, 20 318"
          stroke="url(#thread-grad)"
          strokeWidth="1.4"
          strokeLinecap="round"
          style={{ pathLength }}
        />
        <motion.circle
          cx="20"
          cy="318"
          r="2.4"
          fill="var(--color-zari-light)"
          style={{ opacity: pathLength }}
        />
        <defs>
          <linearGradient id="thread-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-zari)" stopOpacity="0" />
            <stop offset="22%" stopColor="var(--color-zari)" />
            <stop offset="80%" stopColor="var(--color-zari-light)" />
            <stop
              offset="100%"
              stopColor="var(--color-zari-light)"
              stopOpacity="0.4"
            />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
