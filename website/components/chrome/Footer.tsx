import Link from "next/link";
import Logo from "@/components/brand/Logo";
import NeedleMark from "@/components/brand/NeedleMark";
import { CTA } from "@/components/ui/CTA";
import { site, nav } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-zari/15 bg-ink-deep">
      <div className="vault-veil pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-[88rem] px-5 sm:px-8">
        {/* Invitation */}
        <div className="grid gap-10 border-b border-cream/10 py-16 md:grid-cols-[1.4fr_1fr] md:items-end md:py-20">
          <div>
            <p className="eyebrow text-zari">The Atelier is private</p>
            <h2 className="mt-5 max-w-xl font-display text-[clamp(1.9rem,4vw,3rem)] font-light leading-[1.08] tracking-tight text-cream">
              Every piece is shown by appointment. Begin a quiet conversation.
            </h2>
          </div>
          <div className="md:justify-self-end">
            <CTA href="/atelier" variant="link">
              Step inside the atelier
            </CTA>
          </div>
        </div>

        {/* Columns */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.4fr]">
          <div>
            <Logo href={null} />
            <p className="mt-5 max-w-xs font-serif text-[0.95rem] leading-relaxed text-cream-muted">
              {site.tagline}
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream-faint">
              Handwoven in the by-lanes of Varanasi. Curated in Mumbai. Carried
              into the next generation.
            </p>
          </div>

          <nav className="flex flex-col gap-3">
            <p className="eyebrow mb-2 text-zari">Explore</p>
            <Link
              href="/"
              className="text-sm text-cream-muted transition-colors hover:text-cream"
            >
              Home
            </Link>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-cream-muted transition-colors hover:text-cream"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <p className="eyebrow mb-2 text-zari">Atelier</p>
            <p className="text-sm text-cream">{site.contact.person}</p>
            <a
              href={site.contact.phoneHref}
              className="text-sm text-cream-muted transition-colors hover:text-cream"
            >
              {site.contact.phone}
            </a>
            <a
              href={site.contact.emailHref}
              className="text-sm text-cream-muted transition-colors hover:text-cream"
            >
              {site.contact.email}
            </a>
            <p className="mt-1 max-w-xs text-sm leading-relaxed text-cream-faint">
              {site.contact.address}
            </p>
            <a
              href={site.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex w-fit items-center gap-2 text-sm text-zari transition-colors hover:text-zari-light"
            >
              WhatsApp the atelier →
            </a>
          </div>
        </div>

        {/* Base bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-cream/10 py-8 text-xs text-cream-faint sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <span className="inline-flex items-center gap-2">
            <NeedleMark className="h-4 w-auto opacity-80" />
            <span className="font-deva text-sm text-cream-muted">
              {site.nameDeva}
            </span>
          </span>
          <p>Handwoven · Authentic · One of one</p>
        </div>
      </div>
    </footer>
  );
}
