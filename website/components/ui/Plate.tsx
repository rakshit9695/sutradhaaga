import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * An art-directed image frame: gold hairline, a vignette that settles busy
 * source backgrounds, and consistent cropping. The standard way images appear
 * across the site so the (necessarily imperfect) photography reads intentional.
 */
export default function Plate({
  src,
  alt,
  aspect = "aspect-[4/5]",
  position = "center",
  priority = false,
  sizes = "(min-width: 1024px) 46vw, 90vw",
  className,
  frame = true,
}: {
  src: string;
  alt: string;
  aspect?: string;
  position?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  frame?: boolean;
}) {
  return (
    <figure
      className={cn(
        "relative overflow-hidden rounded-sm bg-ink-2",
        frame && "ring-1 ring-zari/15",
        aspect,
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: position }}
      />
      <div className="plate-veil pointer-events-none absolute inset-0" />
    </figure>
  );
}
