import { cn } from "@/lib/utils";

/**
 * The signature mark: a needle whose thread loops into a heart — craft and
 * love stitched together. Reused as the logo glyph, the favicon, and the
 * terminus of the scroll-thread. Strokes use currentColor unless overridden.
 */
export default function NeedleMark({
  className,
  title = "Sutradhaga",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 44 48"
      fill="none"
      role="img"
      aria-label={title}
      className={cn("text-copper", className)}
    >
      {/* thread looping into a heart */}
      <path
        d="M30 9C18.5 2.5 7 9.5 9.5 20.5C11.4 28.6 21 31.5 27.5 36.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M30 9C24 6 18.8 8.2 18 13.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.55"
      />
      {/* needle */}
      <line
        x1="31.6"
        y1="4"
        x2="26.8"
        y2="44"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* eye of the needle */}
      <ellipse
        cx="30.7"
        cy="10.2"
        rx="1.15"
        ry="2.6"
        transform="rotate(8 30.7 10.2)"
        fill="var(--color-ink)"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}
