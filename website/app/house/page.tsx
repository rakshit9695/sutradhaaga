import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Plate from "@/components/ui/Plate";
import Section, { SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Overline from "@/components/ui/Overline";
import { CTA } from "@/components/ui/CTA";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "The House",
  description:
    "Sutradhaga is a small house devoted to handwoven Banarasi silk — preserving the weave, reimagining its setting, and carrying it to the next generation.",
};

const values = [
  {
    title: "Authenticity over abundance",
    body: "We would rather offer six true weaves than six hundred imitations. Every piece is handwoven, with real zari, and never repeated.",
  },
  {
    title: "The story, told plainly",
    body: "We name the region, the weave, the technique, and the time it took — because the only honest way to sell craft is to tell you exactly what it is.",
  },
  {
    title: "An experience, not a transaction",
    body: "No carts, no countdown timers. A piece is acquired through a quiet, private viewing — the way something meant to last should be chosen.",
  },
  {
    title: "Bridging two generations",
    body: "For the connoisseur who knows a Banarasi by its reverse, and the younger eye discovering it for the first time — we keep the thread unbroken.",
  },
];

export default function HousePage() {
  return (
    <>
      <PageHeader
        eyebrow="The House"
        title={
          <>
            A quiet house,
            <br />
            built around a thread
          </>
        }
        intro="Sutradhaga — sutra, the thread of principle; dhaga, the yarn itself. Two words for thread, and one idea: that what is woven by hand should be carried forward by hand."
      />

      {/* Vision — Atelier */}
      <Section register="atelier" className="py-section">
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
          <Reveal>
            <Overline className="!text-copper">Our vision</Overline>
            <p className="mt-7 font-display text-[clamp(1.7rem,3.6vw,2.7rem)] font-light leading-[1.2] tracking-tight text-ink-text">
              {site.vision}
            </p>
          </Reveal>
          <Reveal direction="left" delay={0.1}>
            <Plate
              src="/images/campaign/ghats-neelambari.jpg"
              alt="A woman in a Sutradhaga royal-blue saree on the ghats of Varanasi"
              aspect="aspect-[4/5]"
              position="50% 20%"
              sizes="(min-width: 1024px) 36vw, 90vw"
            />
          </Reveal>
        </div>
      </Section>

      {/* Values — Vault */}
      <Section register="vault" className="py-section">
        <Reveal>
          <Overline>What we hold to</Overline>
          <SectionHeading className="mt-5 max-w-2xl text-cream">
            Four quiet principles
          </SectionHeading>
        </Reveal>
        <div className="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.06}>
              <div className="border-t border-zari/20 pt-6">
                <h3 className="font-display text-2xl font-normal text-cream">
                  {v.title}
                </h3>
                <p className="mt-4 max-w-md font-serif text-[1.02rem] leading-relaxed text-cream-muted">
                  {v.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Founder — Atelier */}
      <Section register="atelier" className="py-section">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Overline align="center" className="!text-copper">
            The founder
          </Overline>
          <p className="mt-7 font-display text-[clamp(1.6rem,3.4vw,2.4rem)] font-light italic leading-[1.25] tracking-tight text-ink-text">
            “I grew up around these weaves. Sutradhaga is my way of making sure
            the next generation grows up around them too.”
          </p>
          <p className="mt-7 font-sans text-sm uppercase tracking-[0.22em] text-ink-muted">
            {site.contact.person} · Founder
          </p>
          <div className="mt-10 flex justify-center">
            <CTA
              href="/atelier"
              variant="solid"
              className="!bg-copper hover:!bg-copper-light"
            >
              Begin a conversation
            </CTA>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
