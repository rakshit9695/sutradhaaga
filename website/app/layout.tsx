import type { Metadata } from "next";
import {
  Fraunces,
  Hanken_Grotesk,
  Newsreader,
  Tiro_Devanagari_Hindi,
} from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import SmoothScroll from "@/components/providers/SmoothScroll";
import ScrollProgress from "@/components/ui/ScrollProgress";
import GrainOverlay from "@/components/ui/GrainOverlay";
import Header from "@/components/chrome/Header";
import Footer from "@/components/chrome/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  style: ["normal", "italic"],
});

const tiro = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-tiro",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.shortDescription,
  keywords: [
    "Banarasi saree",
    "handwoven silk",
    "luxury Indian textiles",
    "Katan silk",
    "zari brocade",
    "Varanasi weaving",
    "Sutradhaga",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.shortDescription,
    locale: "en_IN",
    images: [
      {
        url: "/images/campaign/ghats-neelambari.jpg",
        width: 735,
        height: 1102,
        alt: "Sutradhaga — a royal-blue Banarasi saree on the ghats of Varanasi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.shortDescription,
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${hanken.variable} ${newsreader.variable} ${tiro.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-ink text-cream">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-copper focus:px-5 focus:py-2.5 focus:text-sm focus:text-parchment"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <ScrollProgress />
        <GrainOverlay />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
