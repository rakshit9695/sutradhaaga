import type { MetadataRoute } from "next";
import { getAllPieces } from "@/lib/content/pieces";
import { getAllArticles } from "@/lib/content/journal";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, priority: 1, changeFrequency: "monthly" },
    { url: `${base}/collection`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${base}/craft`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${base}/house`, priority: 0.6, changeFrequency: "yearly" },
    { url: `${base}/journal`, priority: 0.7, changeFrequency: "weekly" },
    { url: `${base}/atelier`, priority: 0.8, changeFrequency: "monthly" },
  ];

  const pieceRoutes: MetadataRoute.Sitemap = getAllPieces().map((p) => ({
    url: `${base}/piece/${p.slug}`,
    priority: 0.6,
    changeFrequency: "monthly",
  }));

  const articleRoutes: MetadataRoute.Sitemap = getAllArticles().map((a) => ({
    url: `${base}/journal/${a.slug}`,
    lastModified: a.iso,
    priority: 0.5,
    changeFrequency: "yearly",
  }));

  return [...staticRoutes, ...pieceRoutes, ...articleRoutes];
}
