/** Single source of truth for brand constants, contact + navigation. */

export const site = {
  name: "SUTRADHAGA",
  nameDeva: "सूत्रधागा",
  tagline: "Woven from Heritage. Designed for Tomorrow.",
  vision:
    "To preserve and reimagine India's rich weaving traditions by creating authentic, high-quality, and unique designs that honour the discerning tastes of traditional connoisseurs while inspiring the curiosity of younger generations.",
  shortDescription:
    "An atelier of handwoven Banarasi silks. Each piece is a story — a weaver, a region, a motif with meaning. Acquired by private viewing.",
  // Override per environment (e.g. a vercel.app preview) via NEXT_PUBLIC_SITE_URL.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sutradhaga.com",

  contact: {
    person: "Rachana Mishra",
    phone: "+91 70453 47019",
    phoneHref: "tel:+917045347019",
    whatsappHref: "https://wa.me/917045347019",
    email: "misrachana@gmail.com",
    emailHref: "mailto:misrachana@gmail.com",
    address: "B-602, Lake Primrose, Lake Homes, Powai, Mumbai 400076",
    city: "Mumbai · Varanasi",
  },

  social: {
    instagram: "https://instagram.com",
  },
} as const;

export const nav: { label: string; href: string }[] = [
  { label: "The Collection", href: "/collection" },
  { label: "The Craft", href: "/craft" },
  { label: "The House", href: "/house" },
  { label: "Journal", href: "/journal" },
  { label: "Atelier", href: "/atelier" },
];
