import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { getAllArticles } from "@/lib/content/journal";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Notes from the loom — on the heritage of the Banarasi, how to read a true weave, and how to care for silk meant to be inherited.",
};

export default function JournalPage() {
  const articles = getAllArticles();
  const [lead, ...rest] = articles;

  return (
    <>
      <PageHeader
        eyebrow="Journal"
        title="Notes from the loom"
        intro="Slow reading on heritage, craft, and care — for anyone learning to love a weave the way it deserves."
      />

      <Section register="vault" className="pb-section">
        {/* Lead article */}
        {lead && (
          <Reveal>
            <Link
              href={`/journal/${lead.slug}`}
              className="group grid gap-8 lg:grid-cols-2 lg:gap-14"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm ring-1 ring-zari/15">
                <Image
                  src={lead.cover}
                  alt={lead.coverAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 92vw"
                  className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <div className="plate-veil pointer-events-none absolute inset-0" />
              </div>
              <div className="flex flex-col justify-center">
                <p className="eyebrow text-zari">{lead.category}</p>
                <h2 className="mt-5 font-display text-[clamp(1.9rem,4vw,3rem)] font-light leading-[1.08] tracking-tight text-cream">
                  {lead.title}
                </h2>
                <p className="mt-5 max-w-lg font-serif text-lg leading-relaxed text-cream-muted">
                  {lead.excerpt}
                </p>
                <p className="mt-6 font-sans text-xs uppercase tracking-[0.2em] text-cream-faint">
                  {lead.date} · {lead.readingTime}
                </p>
              </div>
            </Link>
          </Reveal>
        )}

        {/* Rest */}
        <div className="mt-20 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2">
          {rest.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.08}>
              <Link href={`/journal/${a.slug}`} className="group block">
                <div className="relative aspect-[3/2] overflow-hidden rounded-sm ring-1 ring-zari/15">
                  <Image
                    src={a.cover}
                    alt={a.coverAlt}
                    fill
                    sizes="(min-width: 640px) 45vw, 92vw"
                    className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <div className="plate-veil pointer-events-none absolute inset-0" />
                </div>
                <p className="eyebrow mt-5 text-zari">{a.category}</p>
                <h3 className="mt-3 font-display text-2xl font-normal leading-snug text-cream">
                  {a.title}
                </h3>
                <p className="mt-3 max-w-md font-serif leading-relaxed text-cream-muted">
                  {a.excerpt}
                </p>
                <p className="mt-4 font-sans text-xs uppercase tracking-[0.2em] text-cream-faint">
                  {a.date} · {a.readingTime}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
