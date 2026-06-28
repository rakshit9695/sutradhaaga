import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Section, { SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Overline from "@/components/ui/Overline";
import { CTA } from "@/components/ui/CTA";
import PieceMedia from "@/components/pieces/PieceMedia";
import PieceCard from "@/components/pieces/PieceCard";
import StitchDivider from "@/components/thread/StitchDivider";
import { getAllPieces, getPiece, getRelated } from "@/lib/content/pieces";

export function generateStaticParams() {
  return getAllPieces().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const piece = getPiece(slug);
  if (!piece) return { title: "Piece not found" };
  return {
    title: piece.name,
    description: `${piece.subtitle}. ${piece.oneLineStory}`,
    openGraph: {
      title: `${piece.name} · ${"SUTRADHAGA"}`,
      description: piece.oneLineStory,
      images: [{ url: piece.hero.src, alt: piece.hero.alt }],
    },
  };
}

function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-cream/10 py-4">
      <dt className="eyebrow text-zari">{term}</dt>
      <dd className="mt-2 font-serif text-[0.98rem] leading-relaxed text-cream-muted">
        {children}
      </dd>
    </div>
  );
}

export default async function PiecePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const piece = getPiece(slug);
  if (!piece) notFound();

  const related = getRelated(slug, 3);
  const media = [piece.hero, ...piece.gallery];
  const enquireHref = `/atelier?piece=${piece.slug}`;

  return (
    <article>
      {/* Hero — media + meta */}
      <Section register="vault" className="pt-32 pb-20 sm:pt-40">
        <nav className="mb-10 font-sans text-xs tracking-wide text-cream-faint">
          <a href="/collection" className="transition-colors hover:text-cream">
            The Collection
          </a>
          <span className="mx-2 text-cream/30">/</span>
          <span className="text-cream-muted">{piece.name}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal direction="right">
            <PieceMedia images={media} />
          </Reveal>

          <Reveal delay={0.1} className="lg:sticky lg:top-28 lg:self-start">
            <Overline>
              {piece.colorFamily} · {piece.availability}
            </Overline>

            <h1 className="mt-5 font-display text-[clamp(2.4rem,5vw,3.6rem)] font-light leading-[1.02] tracking-tight text-cream">
              {piece.name}
            </h1>
            {piece.nameDeva && (
              <p className="mt-2 font-deva text-xl text-cream-muted">
                {piece.nameDeva}
              </p>
            )}

            <p className="mt-5 font-sans text-cream-muted">{piece.subtitle}</p>
            <p className="mt-5 max-w-md font-serif text-lg italic leading-relaxed text-cream">
              {piece.oneLineStory}
            </p>

            <div className="mt-8">
              <CTA href={enquireHref} variant="solid" withArrow>
                Enquire about this piece
              </CTA>
            </div>
            <p className="mt-4 font-sans text-xs tracking-wide text-cream-faint">
              Price on request · Shown by appointment · Worldwide on enquiry
            </p>

            <dl className="mt-10">
              <Fact term="Region">{piece.region}</Fact>
              <Fact term="Weave">{piece.weave}</Fact>
              <Fact term="Time at the loom">{piece.craftTime}</Fact>
            </dl>
          </Reveal>
        </div>
      </Section>

      {/* Lifestyle band */}
      {piece.lifestyle && (
        <section className="relative h-[70svh] overflow-hidden bg-ink-deep">
          <Image
            src={piece.lifestyle.src}
            alt={piece.lifestyle.alt}
            fill
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: piece.lifestyle.position ?? "center" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
        </section>
      )}

      {/* The story — Atelier */}
      <Section register="atelier" className="py-section">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <Overline className="!text-copper">The story</Overline>
            <div className="mt-7 rounded-sm border border-ink-text/15 bg-parchment-2/60 p-7">
              <p className="eyebrow text-copper">The motif · {piece.motif.name}</p>
              <p className="mt-4 font-serif text-[1.05rem] leading-relaxed text-ink-text/85">
                {piece.motif.meaning}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="prose-atelier max-w-xl">
              {piece.story.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-10">
              <p className="eyebrow text-copper">How to wear it</p>
              <ul className="mt-4 space-y-3">
                {piece.styling.map((s, i) => (
                  <li
                    key={i}
                    className="flex gap-3 font-serif text-[1.02rem] leading-relaxed text-ink-text/85"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Provenance — Vault */}
      <Section register="vault" className="py-section">
        <StitchDivider className="mb-16" />
        <Reveal>
          <Overline>Provenance &amp; care</Overline>
          <SectionHeading className="mt-5 max-w-2xl text-cream">
            Everything woven into it
          </SectionHeading>
        </Reveal>
        <Reveal delay={0.06}>
          <dl className="mt-12 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            <Fact term="Karigar">{piece.karigar}</Fact>
            <Fact term="Materials">{piece.materials.join(" · ")}</Fact>
            <Fact term="Zari">{piece.zari}</Fact>
            <Fact term="Palette">{piece.palette.join(" · ")}</Fact>
            <Fact term="Dimensions">{piece.dimensions}</Fact>
            <Fact term="Occasion">{piece.occasion.join(" · ")}</Fact>
            <Fact term="Availability">{piece.availability}</Fact>
            <Fact term="Care">{piece.care}</Fact>
          </dl>
        </Reveal>
      </Section>

      {/* Related — Ink deep */}
      <Section register="ink-deep" className="py-section">
        <Reveal className="flex items-end justify-between gap-6">
          <div>
            <Overline>Continue</Overline>
            <SectionHeading className="mt-5 text-cream">
              You may also love
            </SectionHeading>
          </div>
          <CTA href="/collection" variant="link" withArrow>
            All pieces
          </CTA>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <PieceCard piece={p} />
            </Reveal>
          ))}
        </div>
      </Section>
    </article>
  );
}
