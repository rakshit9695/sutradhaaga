import { cn } from "@/lib/utils";

/**
 * A running-stitch divider — a dashed gold line with a small knot at centre,
 * echoing the needle-and-thread mark. Marks the seam between two passages.
 */
export default function StitchDivider({ className }: { className?: string }) {
  const dash =
    "h-px w-full max-w-[140px] bg-[repeating-linear-gradient(90deg,currentColor_0_7px,transparent_7px_14px)]";
  return (
    <div
      aria-hidden
      className={cn(
        "flex items-center justify-center gap-4 text-zari/55",
        className
      )}
    >
      <span className={dash} />
      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 shrink-0 text-zari">
        <path d="M6 0L12 6L6 12L0 6Z" fill="currentColor" />
      </svg>
      <span className={dash} />
    </div>
  );
}
