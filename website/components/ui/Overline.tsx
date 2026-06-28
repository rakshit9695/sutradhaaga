import { cn } from "@/lib/utils";

/** A tracked label preceded by a short gold thread tick. */
export default function Overline({
  children,
  className,
  align = "left",
}: {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <span
      className={cn(
        "eyebrow inline-flex items-center gap-3 text-zari",
        align === "center" && "justify-center",
        className
      )}
    >
      <span
        aria-hidden
        className="h-px w-8 bg-gradient-to-r from-transparent to-zari/80"
      />
      {children}
    </span>
  );
}
