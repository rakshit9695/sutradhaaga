import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "link";

const base =
  "group inline-flex items-center gap-2.5 font-sans text-sm tracking-wide transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  solid:
    "rounded-full bg-copper px-7 py-3.5 font-medium text-parchment hover:bg-copper-light shadow-[0_1px_0_rgba(255,255,255,0.12)_inset]",
  outline:
    "rounded-full border border-zari/45 px-7 py-3.5 text-cream hover:border-zari hover:bg-zari/10",
  link: "uppercase tracking-[0.22em] text-xs text-zari hover:text-zari-light",
};

const arrow = (
  <span
    aria-hidden
    className="inline-block translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
  >
    →
  </span>
);

type CommonProps = {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  withArrow?: boolean;
};

export function CTA({
  children,
  href,
  variant = "outline",
  className,
  withArrow = true,
  ...rest
}: CommonProps & { href: string } & React.ComponentProps<typeof Link>) {
  return (
    <Link
      href={href}
      className={cn(base, variants[variant], className)}
      {...rest}
    >
      {children}
      {withArrow && arrow}
    </Link>
  );
}

export function CTAButton({
  children,
  variant = "solid",
  className,
  withArrow = false,
  ...rest
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], className)} {...rest}>
      {children}
      {withArrow && arrow}
    </button>
  );
}
