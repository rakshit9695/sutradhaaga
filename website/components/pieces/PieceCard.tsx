import Image from "next/image";
import Link from "next/link";
import type { Piece } from "@/lib/content/types";
import { cn } from "@/lib/utils";

export default function PieceCard({
  piece,
  priority = false,
  className,
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw",
}: {
  piece: Piece;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  return (
    <Link
      href={`/piece/${piece.slug}`}
      className={cn("group block", className)}
      aria-label={`${piece.name} — ${piece.subtitle}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-ink-2 ring-1 ring-zari/15 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:ring-zari/40">
        <Image
          src={piece.hero.src}
          alt={piece.hero.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
          style={{ objectPosition: piece.hero.position ?? "center" }}
        />
        {/* art-direction vignette */}
        <div className="plate-veil pointer-events-none absolute inset-0" />
        {/* zari sheen on hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-zari/12 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        {/* base gradient for tag legibility */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/60 to-transparent" />
        <span className="eyebrow absolute left-4 top-4 text-zari-light/90">
          {piece.availability}
        </span>
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[1.45rem] font-normal leading-none tracking-tight text-cream">
            {piece.name}
          </h3>
          <span className="shrink-0 font-sans text-[0.7rem] uppercase tracking-[0.18em] text-cream-faint">
            {piece.colorFamily}
          </span>
        </div>
        <p className="mt-2 font-sans text-sm text-cream-muted">
          {piece.subtitle}
        </p>
        <p className="mt-2 line-clamp-2 font-serif text-sm italic leading-relaxed text-cream-faint">
          {piece.oneLineStory}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.22em] text-zari transition-colors group-hover:text-zari-light">
          View the piece
          <span className="transition-transform duration-500 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
