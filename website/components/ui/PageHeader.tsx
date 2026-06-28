import Reveal from "@/components/ui/Reveal";
import Overline from "@/components/ui/Overline";
import { cn } from "@/lib/utils";

/** Standard intro band for inner pages — clears the fixed header. */
export default function PageHeader({
  eyebrow,
  title,
  intro,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[88rem] px-5 pt-36 pb-16 sm:px-8 sm:pt-44",
        className
      )}
    >
      <Reveal
        className={cn(
          "max-w-3xl",
          align === "center" && "mx-auto text-center"
        )}
      >
        <Overline align={align}>{eyebrow}</Overline>
        <h1 className="mt-6 font-display text-[clamp(2.4rem,6vw,4.4rem)] font-light leading-[1.04] tracking-[-0.02em] text-cream">
          {title}
        </h1>
        {intro && (
          <p
            className={cn(
              "mt-7 max-w-2xl font-serif text-lg leading-relaxed text-cream-muted",
              align === "center" && "mx-auto"
            )}
          >
            {intro}
          </p>
        )}
      </Reveal>
    </div>
  );
}
