import Link from "next/link";
import NeedleMark from "./NeedleMark";
import { cn } from "@/lib/utils";

/**
 * Brand lockup. Renders the needle-thread mark + the SUTRADHAGA wordmark.
 * Wordmark inherits currentColor so it reads cream-on-vault and ink-on-atelier;
 * the "D" always carries the copper accent, faithful to the identity.
 */
export default function Logo({
  className,
  markClassName,
  wordmark = true,
  href = "/",
}: {
  className?: string;
  markClassName?: string;
  wordmark?: boolean;
  href?: string | null;
}) {
  const inner = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <NeedleMark className={cn("h-7 w-auto shrink-0", markClassName)} />
      {wordmark && (
        <span className="font-display text-[1.35rem] font-medium leading-none tracking-[0.18em]">
          SUTRA<span className="text-copper">D</span>HAGA
        </span>
      )}
    </span>
  );

  if (href === null) return inner;

  return (
    <Link href={href} aria-label="Sutradhaga — home" className="inline-flex">
      {inner}
    </Link>
  );
}
