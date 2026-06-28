import type { ComponentType } from "react";
import TimelessArt from "@/content/journal/timeless-art-of-banarasi.mdx";
import HowToReadAWeave from "@/content/journal/how-to-read-a-weave.mdx";
import CaringForSilk from "@/content/journal/caring-for-silk.mdx";

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Heritage" | "Craft" | "The Atelier";
  date: string; // display
  iso: string; // for <time> / metadata
  readingTime: string;
  cover: string;
  coverAlt: string;
};

export const articles: Article[] = [
  {
    slug: "timeless-art-of-banarasi",
    title: "The Timeless Art of the Banarasi",
    excerpt:
      "Five centuries of looms, and a craft that survived empires, machines, and every fashion that swore it was finished.",
    category: "Heritage",
    date: "March 2026",
    iso: "2026-03-12",
    readingTime: "4 min read",
    cover: "/images/craft/loom-detail-1.jpg",
    coverAlt: "Dense antique-gold brocade detail of a Banarasi weave",
  },
  {
    slug: "how-to-read-a-weave",
    title: "How to Read a Weave",
    excerpt:
      "Four things — the silk, the reverse, the motif, the border — and you will never mistake a true Banarasi again.",
    category: "Craft",
    date: "April 2026",
    iso: "2026-04-08",
    readingTime: "5 min read",
    cover: "/images/pieces/kashi-nightfall-3.jpg",
    coverAlt: "Reverse and motif detail of a hand-cut kadhua weave",
  },
  {
    slug: "caring-for-silk",
    title: "Caring for Silk That Outlives You",
    excerpt:
      "A good Banarasi is meant to be inherited. A few quiet rituals keep it ready for the next pair of hands.",
    category: "The Atelier",
    date: "May 2026",
    iso: "2026-05-20",
    readingTime: "3 min read",
    cover: "/images/pieces/gulaal-2.jpg",
    coverAlt: "Folded rose-pink silk saree with a gold floral net",
  },
];

const bodies: Record<string, ComponentType> = {
  "timeless-art-of-banarasi": TimelessArt,
  "how-to-read-a-weave": HowToReadAWeave,
  "caring-for-silk": CaringForSilk,
};

export function getAllArticles(): Article[] {
  return articles;
}

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticleBody(slug: string): ComponentType | undefined {
  return bodies[slug];
}
