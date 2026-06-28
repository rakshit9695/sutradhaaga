import { CTA } from "@/components/ui/CTA";
import NeedleMark from "@/components/brand/NeedleMark";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-ink px-5 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(110%_80%_at_50%_0%,#11203f_0%,#0c0a07_60%)]" />
      <div className="relative">
        <NeedleMark className="mx-auto h-12 w-auto" />
        <p className="eyebrow mt-8 text-zari">A loose thread</p>
        <h1 className="mt-5 font-display text-[clamp(2.4rem,6vw,4rem)] font-light leading-tight text-cream">
          This page was never woven.
        </h1>
        <p className="mx-auto mt-5 max-w-md font-serif text-lg leading-relaxed text-cream-muted">
          The page you&rsquo;re looking for isn&rsquo;t here — but the
          collection is, and it&rsquo;s worth the detour.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <CTA href="/collection" variant="solid">
            View the collection
          </CTA>
          <CTA href="/" variant="outline" withArrow={false}>
            Return home
          </CTA>
        </div>
      </div>
    </section>
  );
}
