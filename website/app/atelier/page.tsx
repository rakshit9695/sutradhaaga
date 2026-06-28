import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Overline from "@/components/ui/Overline";
import EnquiryForm from "@/components/atelier/EnquiryForm";
import { getPiece } from "@/lib/content/pieces";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Atelier — Book a Private Viewing",
  description:
    "Sutradhaga is shown by appointment. Request a private viewing in Mumbai or Varanasi, or over video — no checkout, only the cloth and its story.",
};

const steps = [
  {
    n: "01",
    t: "Tell us what draws you",
    b: "A piece, an occasion, or simply a curiosity about the weave.",
  },
  {
    n: "02",
    t: "We arrange a viewing",
    b: "In person in Mumbai or Varanasi, or over a video call, at your time.",
  },
  {
    n: "03",
    t: "Take all the time it asks for",
    b: "No countdown, no checkout. You decide slowly, the way it deserves.",
  },
];

export default async function AtelierPage({
  searchParams,
}: {
  searchParams: Promise<{ piece?: string }>;
}) {
  const { piece } = await searchParams;
  const selected = piece ? getPiece(piece) : undefined;
  const defaultPiece = selected
    ? `${selected.name} — ${selected.subtitle}`
    : "";

  return (
    <>
      <PageHeader
        eyebrow="The Atelier"
        title="Book a private viewing"
        intro="Every Sutradhaga is shown by appointment — so each piece gets the light, the time, and the story it deserves. Begin a quiet conversation below."
      />

      <Section register="vault" className="pb-section">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Left — ways to reach + how it works */}
          <Reveal>
            <Overline>How it works</Overline>
            <div className="mt-8 flex flex-col gap-7">
              {steps.map((s) => (
                <div key={s.n} className="flex gap-5">
                  <span className="font-display text-2xl font-light text-zari/50">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-normal text-cream">
                      {s.t}
                    </h3>
                    <p className="mt-1.5 font-serif leading-relaxed text-cream-muted">
                      {s.b}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 border-t border-zari/20 pt-8">
              <Overline>Reach us directly</Overline>
              <dl className="mt-6 flex flex-col gap-4 font-sans text-sm">
                <div>
                  <dt className="text-cream-faint">Atelier</dt>
                  <dd className="mt-1 text-cream">{site.contact.person}</dd>
                </div>
                <div>
                  <dt className="text-cream-faint">Call / WhatsApp</dt>
                  <dd className="mt-1">
                    <a
                      href={site.contact.phoneHref}
                      className="text-cream transition-colors hover:text-zari"
                    >
                      {site.contact.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-cream-faint">Email</dt>
                  <dd className="mt-1">
                    <a
                      href={site.contact.emailHref}
                      className="text-cream transition-colors hover:text-zari"
                    >
                      {site.contact.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-cream-faint">Visit (by appointment)</dt>
                  <dd className="mt-1 max-w-xs leading-relaxed text-cream-muted">
                    {site.contact.address}
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>

          {/* Right — the form, on a parchment card */}
          <Reveal direction="left" delay={0.1}>
            <div className="rounded-sm bg-parchment p-7 text-ink-text shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] sm:p-10">
              <Overline className="!text-copper">Send an enquiry</Overline>
              {selected && (
                <p className="mt-4 font-serif italic text-ink-text/70">
                  Regarding{" "}
                  <span className="text-copper">{selected.name}</span> —{" "}
                  {selected.subtitle}.
                </p>
              )}
              <div className="mt-8">
                <EnquiryForm defaultPiece={defaultPiece} />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
