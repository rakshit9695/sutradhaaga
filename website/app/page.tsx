import Image from "next/image";
import Hero from "@/components/hero/Hero";
import Section, { SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Overline from "@/components/ui/Overline";
import { CTA } from "@/components/ui/CTA";
import GoldThread from "@/components/thread/GoldThread";
import Plate from "@/components/ui/Plate";
import PieceCard from "@/components/pieces/PieceCard";
import { getFeatured } from "@/lib/content/pieces";
import { site } from "@/lib/site";

export default function HomePage() {
  const featured = getFeatured();

  return (
    <>
      <Hero />

      {/* The film — atmosphere band */}
      <section className="relative flex min-h-[88svh] items-center overflow-hidden bg-ink-deep">
        <Image
          src="/images/campaign/ghats-neelambari.jpg"
          alt="A woman in a royal-blue Banarasi saree on the ghats of Varanasi at dawn"
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "50% 18%" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-deep/90 via-ink-deep/55 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
        <div className="relative mx-auto w-full max-w-[88rem] px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <Overline>From the brand film</Overline>
            <p className="mt-6 font-display text-[clamp(1.8rem,4.4vw,3.4rem)] font-light italic leading-[1.12] tracking-tight text-cream">
              &ldquo;In the quiet rhythm of the loom, time slows. Each thread, a
              whisper from generations past.&rdquo;
            </p>
            <p className="mt-6 max-w-lg font-serif leading-relaxed text-cream-muted">
              From the heart of India&rsquo;s weaving traditions — a dialogue
              between the master craftsman and the modern muse.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Selected pieces */}
      <Section register="vault" className="py-section">
        <GoldThread className="mb-16" height={180} />
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Overline>Selected pieces</Overline>
            <SectionHeading className="mt-5 text-cream">
              A few things, chosen slowly
            </SectionHeading>
          </div>
          <p className="max-w-sm font-serif leading-relaxed text-cream-muted">
            Not a catalogue. A small, curated wardrobe of one-of-one weaves —
            each with a name, a region, and a meaning.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((piece, i) => (
            <Reveal key={piece.slug} delay={i * 0.08}>
              <PieceCard piece={piece} priority={i === 0} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 flex justify-center">
          <CTA href="/collection" variant="outline">
            View the full collection
          </CTA>
        </Reveal>
      </Section>

      {/* Vision — Atelier register */}
      <Section register="atelier" className="py-section">
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
          <Reveal>
            <Overline className="!text-copper">Our vision</Overline>
            <p className="mt-7 font-display text-[clamp(1.7rem,3.6vw,2.9rem)] font-light leading-[1.18] tracking-tight text-ink-text">
              To preserve and reimagine India&rsquo;s weaving traditions — for
              the connoisseur who knows their worth, and the{" "}
              <span className="text-copper italic">new generation</span> just
              discovering their soul.
            </p>
            <div className="mt-9">
              <CTA
                href="/house"
                variant="link"
                className="!text-copper hover:!text-copper-light"
              >
                Read the house philosophy
              </CTA>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1}>
            <Plate
              src="/images/pieces/neelambari-2.jpg"
              alt="Detail of gold buta brocade on royal blue Katan silk"
              aspect="aspect-[4/5]"
              sizes="(min-width: 1024px) 36vw, 90vw"
            />
          </Reveal>
        </div>
      </Section>

      {/* The craft */}
      <Section register="vault" className="py-section">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal direction="right">
            <Plate
              src="/images/craft/loom-detail-2.jpg"
              alt="Antique-gold brocade detail showing the density of a handwoven Banarasi"
              aspect="aspect-[5/4]"
              sizes="(min-width: 1024px) 46vw, 90vw"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Overline>The craft</Overline>
            <SectionHeading className="mt-5 text-cream">
              Woven the slow way, motif by motif
            </SectionHeading>
            <p className="mt-6 max-w-lg font-serif text-lg leading-relaxed text-cream-muted">
              A heavy Banarasi can hold weeks at the pit loom — two weavers, a
              hand-drawn naksha, and the kadhua technique that keeps even the
              reverse of the cloth honest. When you acquire one, you are
              acquiring that time.
            </p>
            <div className="mt-8">
              <CTA href="/craft" variant="outline">
                Inside the weave
              </CTA>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Invitation */}
      <Section register="ink-deep" className="py-section">
        <Reveal className="mx-auto max-w-3xl text-center">
          <GoldThread className="mb-12" height={150} />
          <Overline align="center">By appointment</Overline>
          <SectionHeading className="mt-6 text-cream">
            See a piece in person, in good light, with all the time it asks for.
          </SectionHeading>
          <p className="mx-auto mt-7 max-w-xl font-serif text-lg leading-relaxed text-cream-muted">
            We hold private viewings in {site.contact.city}, and over a video
            call for those further away. No pressure, no checkout — only the
            cloth and its story.
          </p>
          <div className="mt-10 flex justify-center">
            <CTA href="/atelier" variant="link">
              Step inside the atelier
            </CTA>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
