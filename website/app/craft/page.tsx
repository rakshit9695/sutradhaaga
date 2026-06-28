import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import Section, { SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Overline from "@/components/ui/Overline";
import { CTA } from "@/components/ui/CTA";
import GoldThread from "@/components/thread/GoldThread";
import Plate from "@/components/ui/Plate";

export const metadata: Metadata = {
  title: "The Craft",
  description:
    "Five centuries of looms in Varanasi — Katan silk, the hand-drawn naksha, the kadhua technique, and meenakari woven like enamel. Why a true Banarasi takes the time it takes.",
};

const steps = [
  {
    n: "01",
    label: "The silk",
    title: "Katan, twisted by hand",
    body: "It begins with pure Katan — two silk yarns twisted and plied for strength and a dry, living sheen. It is the body the whole saree is built on, and the first thing a connoisseur tests against the light.",
    image: "/images/craft/loom-detail-1.jpg",
    alt: "Antique-gold brocade woven on pure Katan silk",
  },
  {
    n: "02",
    label: "The drawing",
    title: "A naksha, before a single thread",
    body: "Every design is first drawn and bound by hand as a naksha — a graph that tells the loom where each motif will fall. Nothing here is generated. The pattern exists on paper and in memory long before it exists in silk.",
    image: "/images/craft/loom-detail-3.jpg",
    alt: "Dense hand-drawn motif rendered in gold zari",
  },
  {
    n: "03",
    label: "The technique",
    title: "Kadhua — cut by hand, honest on both sides",
    body: "In the kadhua method each motif is woven separately, with no threads floating behind the cloth. It is far slower than the shortcut alternatives — and it is why the reverse of a true Banarasi is nearly as clean as its face.",
    image: "/images/pieces/kashi-nightfall-3.jpg",
    alt: "Close detail of a hand-cut kadhua weave on black silk",
  },
  {
    n: "04",
    label: "The colour",
    title: "Meenakari, painted in thread",
    body: "Inside the gold outlines, weavers fill coloured silk by hand — rose, green, amber — the way an enamellist paints a brooch. From a distance, one colour. Up close, a hundred. This is the craft at its most generous.",
    image: "/images/pieces/morpankh-1.jpg",
    alt: "Multicoloured meenakari florals on peacock-teal silk",
  },
];

export default function CraftPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Craft"
        title={
          <>
            Inside the weave
            <br />
            of Banaras
          </>
        }
        intro="The looms of Varanasi have run for five centuries. What follows is what your hands are really holding when you hold a Sutradhaga."
      />

      {/* Full-bleed loom band */}
      <section className="relative h-[60svh] overflow-hidden bg-ink-deep">
        <Image
          src="/images/craft/loom-detail-2.jpg"
          alt="The dense field of a handwoven Banarasi brocade"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/40" />
      </section>

      {/* Steps */}
      <Section register="vault" className="py-section">
        <div className="flex flex-col gap-24">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <Reveal
                direction={i % 2 === 0 ? "right" : "left"}
                className={i % 2 === 1 ? "lg:order-2" : ""}
              >
                <Plate
                  src={s.image}
                  alt={s.alt}
                  aspect="aspect-[5/4]"
                  sizes="(min-width: 1024px) 46vw, 90vw"
                />
              </Reveal>
              <Reveal delay={0.08} className={i % 2 === 1 ? "lg:order-1" : ""}>
                <span className="font-display text-5xl font-light text-zari/40">
                  {s.n}
                </span>
                <Overline className="mt-4">{s.label}</Overline>
                <SectionHeading className="mt-4 text-cream">
                  {s.title}
                </SectionHeading>
                <p className="mt-6 max-w-lg font-serif text-lg leading-relaxed text-cream-muted">
                  {s.body}
                </p>
              </Reveal>
            </div>
          ))}
        </div>
      </Section>

      {/* Film quote */}
      <Section register="atelier" className="py-section">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Overline align="center" className="!text-copper">
            From the brand film
          </Overline>
          <p className="mt-7 font-display text-[clamp(1.7rem,4vw,3rem)] font-light italic leading-[1.16] tracking-tight text-ink-text">
            “A reverence for heritage, reimagined through design and detail —
            where connoisseurs find legacy, and the new generation discovers
            soul.”
          </p>
        </Reveal>
      </Section>

      {/* Numbers */}
      <Section register="vault" className="py-section">
        <GoldThread className="mb-14" height={150} />
        <div className="grid grid-cols-2 gap-10 text-center md:grid-cols-4">
          {[
            { k: "5", l: "centuries of looms" },
            { k: "15–23", l: "days at the loom, per piece" },
            { k: "1 of 1", l: "every weave, never repeated" },
            { k: "100%", l: "handwoven, real zari" },
          ].map((stat) => (
            <Reveal key={stat.l}>
              <p className="font-display text-[clamp(2.4rem,5vw,3.6rem)] font-light text-zari">
                {stat.k}
              </p>
              <p className="mt-2 font-sans text-sm text-cream-muted">{stat.l}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 flex justify-center">
          <CTA href="/collection" variant="outline">
            See the pieces this makes
          </CTA>
        </Reveal>
      </Section>
    </>
  );
}
