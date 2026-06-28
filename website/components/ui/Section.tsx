import { cn } from "@/lib/utils";

type Register = "vault" | "atelier" | "ink-deep";

const registers: Record<Register, string> = {
  vault: "bg-ink text-cream",
  "ink-deep": "bg-ink-deep text-cream",
  atelier: "atelier",
};

/**
 * Section wrapper that carries one of the two registers (Vault / Atelier).
 * The alternation between dark and light sections is the visual identity.
 */
export default function Section({
  children,
  register = "vault",
  className,
  innerClassName,
  container = true,
  id,
}: {
  children: React.ReactNode;
  register?: Register;
  className?: string;
  innerClassName?: string;
  container?: boolean;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn("relative scroll-mt-24", registers[register], className)}
    >
      {container ? (
        <div
          className={cn(
            "mx-auto w-full max-w-[88rem] px-5 sm:px-8",
            innerClassName
          )}
        >
          {children}
        </div>
      ) : (
        children
      )}
    </section>
  );
}

/** Display heading with an optional overline, sized for editorial hero rows. */
export function SectionHeading({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "font-display text-[clamp(2rem,5vw,3.6rem)] font-light leading-[1.05] tracking-[-0.015em]",
        className
      )}
    >
      {children}
    </h2>
  );
}
