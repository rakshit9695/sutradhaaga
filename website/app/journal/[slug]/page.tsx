import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import StitchDivider from "@/components/thread/StitchDivider";
import { CTA } from "@/components/ui/CTA";
import {
  getAllArticles,
  getArticle,
  getArticleBody,
} from "@/lib/content/journal";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article not found" };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.cover, alt: article.coverAlt }],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  const Body = getArticleBody(slug);
  if (!article || !Body) notFound();

  return (
    <article>
      {/* Cover */}
      <section className="relative h-[64svh] min-h-[420px] overflow-hidden bg-ink-deep">
        <Image
          src={article.cover}
          alt={article.coverAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-3xl px-5 pb-14 sm:px-8">
            <p className="eyebrow text-zari">{article.category}</p>
            <h1 className="mt-5 font-display text-[clamp(2.1rem,5vw,3.6rem)] font-light leading-[1.06] tracking-tight text-cream">
              {article.title}
            </h1>
            <p className="mt-5 font-sans text-xs uppercase tracking-[0.2em] text-cream-muted">
              {article.date} · {article.readingTime}
            </p>
          </div>
        </div>
      </section>

      {/* Body — Atelier */}
      <Section register="atelier" className="py-section">
        <Reveal className="mx-auto max-w-2xl">
          <p className="font-serif text-xl italic leading-relaxed text-copper">
            {article.excerpt}
          </p>
          <StitchDivider className="my-10 text-copper/45" />
          <div className="prose-article prose-atelier">
            <Body />
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-ink-text/15 pt-8">
            <Link
              href="/journal"
              className="font-sans text-xs uppercase tracking-[0.22em] text-ink-muted transition-colors hover:text-copper"
            >
              ← All journal entries
            </Link>
            <CTA
              href="/collection"
              variant="link"
              className="!text-copper hover:!text-copper-light"
            >
              See the collection
            </CTA>
          </div>
        </Reveal>
      </Section>
    </article>
  );
}
