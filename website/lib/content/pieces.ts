import type { Piece, ColorFamily } from "./types";

/**
 * The collection. Kept deliberately small — each piece earns its place with a
 * story, a provenance, and a meaning. (Local + typed; a clean migration path
 * to a CMS later, with no change to the rendering layer.)
 */
export const pieces: Piece[] = [
  {
    slug: "kashi-nightfall",
    name: "Kashi Nightfall",
    nameDeva: "काशी निशा",
    subtitle: "Black Katan silk · antique gold zari",
    oneLineStory:
      "The eternal city after dark — lamp-black silk lit only by an unbroken creeper of gold.",
    region: "Madanpura, Varanasi",
    weave: "Katan silk · jangla brocade",
    craftTime: "Twenty-three days on the pit loom",
    karigar: "Woven by the family of Ustad Rafiq Ansari",
    motif: {
      name: "Jangla",
      meaning:
        "An unbroken, wandering creeper that covers the whole field. The garden that never sleeps — said to mirror Kashi itself, awake long after the lamps are lit on the ghats.",
    },
    palette: ["Lamp-black", "Antique gold"],
    materials: ["Pure Katan silk", "Real gold-tested zari"],
    zari: "Sona-rupa antique zari, hand-tested",
    dimensions: "Saree 5.5m + blouse piece 0.8m",
    care: "Dry-clean only. Rest folded in muslin; refold along new lines each season.",
    availability: "One of one",
    colorFamily: "Black",
    occasion: ["Wedding", "Evening", "Heirloom"],
    accent: "#c6a152",
    hero: {
      src: "/images/pieces/kashi-nightfall-1.jpg",
      alt: "Black Banarasi silk saree covered in dense antique-gold brocade",
    },
    gallery: [
      {
        src: "/images/pieces/kashi-nightfall-3.jpg",
        alt: "Antique-gold jangla creeper motif across black Katan silk",
      },
      {
        src: "/images/pieces/kashi-nightfall-2.jpg",
        alt: "Border and pallu of the Kashi Nightfall saree in gold zari",
      },
      {
        src: "/images/pieces/kashi-nightfall-4.jpg",
        alt: "The Kashi Nightfall saree draped, showing weave and fall",
      },
    ],
    story: [
      "There is an hour in Varanasi when the day's noise thins and the river turns to ink. The aartis are lit, and the whole city seems to be stitched in gold against the dark. Kashi Nightfall is woven for that hour.",
      "The ground is the deepest black the dye-house can hold — a lamp-black that swallows light so the zari can return it. Across it runs a jangla, a single creeper that never repeats and never stops, the way the lanes of the old city never quite end.",
      "It took twenty-three days at the pit loom. Two weavers, a son passing thread to a father, working from a naksha drawn by hand. What you hold is not printed to look woven. It is woven, motif by motif, the slow way.",
    ],
    styling: [
      "Let the cloth speak. A single antique-gold jhumka and bare throat.",
      "Drape in the open Bengali style so the jangla reads across the body.",
      "For a winter wedding, pair with a raw-silk blouse in oxblood, not black.",
    ],
    featured: true,
  },

  {
    slug: "neelambari",
    name: "Neelambari",
    nameDeva: "नीलाम्बरी",
    subtitle: "Royal blue Katan silk · gold buta",
    oneLineStory:
      "Named for the one who wears the blue of the evening sky — the Ganga at dusk, drawn into silk.",
    region: "Varanasi",
    weave: "Katan silk · kadhua buta",
    craftTime: "Eighteen days on the loom",
    karigar: "Woven in a family workshop in Sarai Mohana",
    motif: {
      name: "Buta",
      meaning:
        "The almond-flower bud, scattered across the field and gathered into a heavy kalga at the pallu. An old promise of spring, carried on the drape wherever you go.",
    },
    palette: ["Royal indigo", "Old gold"],
    materials: ["Pure Katan silk", "Half-fine zari"],
    zari: "Kadhua (hand-cut) gold buta",
    dimensions: "Saree 5.5m + blouse piece 0.8m",
    care: "Dry-clean only. Air in shade; never store in plastic.",
    availability: "One of one",
    colorFamily: "Blue",
    occasion: ["Wedding", "Festive", "Day"],
    accent: "#2e4d9b",
    hero: {
      src: "/images/pieces/neelambari-1.jpg",
      alt: "Royal blue Banarasi silk saree with gold buta motifs and a rich border",
      position: "58% 56%",
    },
    gallery: [
      {
        src: "/images/pieces/neelambari-2.jpg",
        alt: "Close detail of gold buta and floral border on royal blue silk",
      },
      {
        src: "/images/pieces/neelambari-3.jpg",
        alt: "The Neelambari saree with its contrast pallu laid out",
      },
    ],
    lifestyle: {
      src: "/images/campaign/ghats-neelambari.jpg",
      alt: "A woman in the Neelambari royal-blue saree on the ghats of Varanasi at morning",
      position: "50% 22%",
    },
    story: [
      "Blue is the hardest colour to keep honest. Too bright and it turns to costume; too grey and it loses its life. Neelambari holds the exact indigo of the river at dusk, when the last light is on the water and the diyas have not yet taken over.",
      "The buta — the little almond bud — is cut by hand, one motif at a time, in the kadhua technique. No floats run behind the cloth, so the reverse is nearly as clean as the face. It is slower, and it is the difference between a Banarasi and an imitation of one.",
      "This is the saree from our first campaign, photographed on the steps where it was always meant to be worn.",
    ],
    styling: [
      "Antique gold temple jewellery; a string of uncut polki if the occasion allows.",
      "A gold or deep-rust blouse to lift the indigo without competing with it.",
      "Worn with the pallu pleated and pinned to let the kalga fall full-length.",
    ],
    featured: true,
  },

  {
    slug: "mor-pankh",
    name: "Mor Pankh",
    nameDeva: "मोर पंख",
    subtitle: "Peacock-teal silk · meenakari florals",
    oneLineStory:
      "The peacock's feather — teal silk painted in thread, flower by coloured flower.",
    region: "Varanasi",
    weave: "Katan silk · meenakari brocade",
    craftTime: "Twenty days on the loom",
    karigar: "Woven by a meenakari specialist near Bajardiha",
    motif: {
      name: "Phool-jaal in meena",
      meaning:
        "A net of blossoms worked in meenakari — the weaver colouring inside the gold outlines with rose, green and amber silk, the way an enamellist paints a brooch.",
    },
    palette: ["Peacock teal", "Rose", "Gold"],
    materials: ["Pure Katan silk", "Resham (coloured silk) + zari"],
    zari: "Gold outline with meenakari silk fill",
    dimensions: "Saree 5.5m + blouse piece 0.8m",
    care: "Dry-clean only. Keep coloured meena away from prolonged sun.",
    availability: "One of one",
    colorFamily: "Teal",
    occasion: ["Festive", "Day", "Gifting"],
    accent: "#1b9aa6",
    hero: {
      src: "/images/pieces/morpankh-1.jpg",
      alt: "Peacock-teal Banarasi silk with multicoloured meenakari floral brocade",
      position: "55% 54%",
    },
    gallery: [
      {
        src: "/images/pieces/morpankh-2.jpg",
        alt: "Detail of meenakari flowers and the gold border on teal silk",
      },
    ],
    story: [
      "Meenakari is the weaver's answer to the enameller. Inside every gold flower, threads of coloured silk are filled in by hand — rose for the petal, green for the leaf, a fleck of amber at the heart.",
      "On a peacock-teal ground, the effect is exactly the bird it is named for: a single colour from a distance, a hundred colours up close.",
      "It is a daytime saree, made for light. Wear it where the sun can find the meena.",
    ],
    styling: [
      "Keep jewellery quiet — the cloth already holds every colour.",
      "A plain teal or unbleached blouse lets the florals stay the subject.",
      "Beautiful as a gift saree for a daughter's first festive season.",
    ],
    featured: true,
  },

  {
    slug: "haldi",
    name: "Haldi",
    nameDeva: "हल्दी",
    subtitle: "Turmeric tissue silk · multicolour meena",
    oneLineStory:
      "The colour of beginnings — turmeric tissue that catches light like the ceremony it is named for.",
    region: "Varanasi",
    weave: "Kora tissue · meenakari vine",
    craftTime: "Fifteen days on the loom",
    karigar: "Woven on a tissue loom in Lallapura",
    motif: {
      name: "Lata-patti",
      meaning:
        "A wandering vine and leaf, the simplest and oldest of the garden motifs — chosen because the turmeric ceremony, too, is about plain and hopeful beginnings.",
    },
    palette: ["Turmeric", "Verdigris", "Rose"],
    materials: ["Kora tissue silk", "Zari ground + meena"],
    zari: "Tissue zari ground with meenakari vines",
    dimensions: "Saree 5.5m + blouse piece 0.8m",
    care: "Dry-clean only. Tissue creases easily — roll, do not press hard.",
    availability: "One of one",
    colorFamily: "Gold",
    occasion: ["Haldi", "Daytime", "Festive"],
    accent: "#c9a21e",
    hero: {
      src: "/images/pieces/haldi-1.jpg",
      alt: "Turmeric-gold tissue Banarasi saree with multicoloured meenakari vines",
    },
    gallery: [
      {
        src: "/images/pieces/haldi-2.jpg",
        alt: "Border and meenakari detail on the turmeric tissue saree",
      },
    ],
    story: [
      "Tissue silk is woven with a zari weft, so the whole ground shimmers like beaten metal. On Haldi, that ground is the warm yellow of turmeric paste — the colour smeared on the hands of the bride and groom for luck.",
      "Over it climbs a thin meenakari vine in rose and green, light enough to keep the saree from ever feeling heavy.",
      "Made for the morning of a wedding, when everything is still ahead.",
    ],
    styling: [
      "Fresh flowers over fine jewellery — marigold suits it best.",
      "A contrast blouse in leaf-green picks up the meena.",
      "Drape loosely; tissue is meant to move and catch the light.",
    ],
  },

  {
    slug: "neelam-rani",
    name: "Neelam Rani",
    nameDeva: "नीलम रानी",
    subtitle: "Sapphire silk · rani-pink border",
    oneLineStory:
      "Sapphire and rose — a twilight field of stars, gathered at the hem in pink.",
    region: "Varanasi",
    weave: "Katan silk · contrast kadhua border",
    craftTime: "Nineteen days on the loom",
    karigar: "Woven in a family workshop in Sarai Mohana",
    motif: {
      name: "Tara-buti",
      meaning:
        "Tiny star-buds scattered across the field, then drawn together into a dense rani-pink border — the old Banarasi love of a contrast hem that frames the whole drape.",
    },
    palette: ["Sapphire", "Rani pink", "Gold"],
    materials: ["Pure Katan silk", "Half-fine zari"],
    zari: "Kadhua buti with contrast woven border",
    dimensions: "Saree 5.5m + blouse piece 0.8m",
    care: "Dry-clean only. Store flat with the contrast border unfolded.",
    availability: "One of one",
    colorFamily: "Blue",
    occasion: ["Festive", "Evening"],
    accent: "#1e6f8c",
    hero: {
      src: "/images/pieces/neelam-rani-1.jpg",
      alt: "Sapphire-blue Banarasi silk saree with a contrasting rani-pink zari border",
      position: "50% 62%",
    },
    gallery: [
      {
        src: "/images/pieces/neelam-rani-2.jpg",
        alt: "Detail of the rani-pink woven border against sapphire silk",
      },
    ],
    story: [
      "The contrast border is one of the oldest signatures of a Banaras weave — a second colour, woven in, that frames the body of the saree like a painting in a gilt edge.",
      "Here a sapphire field is scattered with star-buds and then bound at the hem in rani pink so deep it almost glows. The two jewel tones hold each other in tension; neither gives way.",
      "A saree for the evening, for lamplight, for being seen across a room.",
    ],
    styling: [
      "Echo the border with a rani-pink blouse, or stay sapphire for restraint.",
      "Diamond or white-stone jewellery reads cleanest against the blue.",
      "Pleat the pallu narrow so the contrast border runs as a clean line.",
    ],
  },

  {
    slug: "gulaal",
    name: "Gulaal",
    nameDeva: "गुलाल",
    subtitle: "Rose-pink silk · gold jaal",
    oneLineStory:
      "The pink thrown at spring — full-blown roses caught in a net of gold.",
    region: "Varanasi",
    weave: "Katan silk · floral jaal",
    craftTime: "Sixteen days on the loom",
    karigar: "Woven near Bajardiha",
    motif: {
      name: "Phool-jaal",
      meaning:
        "A continuous net of open roses across the field. Jaal means net — the whole cloth held in one flowering lattice, with no plain ground left to rest on.",
    },
    palette: ["Rose", "Gold"],
    materials: ["Pure Katan silk", "Half-fine zari"],
    zari: "All-over gold floral jaal",
    dimensions: "Saree 5.5m + blouse piece 0.8m",
    care: "Dry-clean only. Refold seasonally to avoid permanent creases.",
    availability: "One of one",
    colorFamily: "Pink",
    occasion: ["Day", "Gifting", "Festive"],
    accent: "#d2728a",
    hero: {
      src: "/images/pieces/gulaal-1.jpg",
      alt: "Rose-pink Banarasi silk saree covered in an all-over gold floral net",
      position: "52% 50%",
    },
    gallery: [
      {
        src: "/images/pieces/gulaal-2.jpg",
        alt: "Detail of the gold rose jaal across rose-pink silk",
      },
      {
        src: "/images/pieces/gulaal-3.jpg",
        alt: "The Gulaal saree folded, showing the density of the floral net",
      },
    ],
    story: [
      "Gulaal is the loose colour thrown at Holi — the pink that ends up on everyone, the colour of a city deciding to be happy.",
      "The jaal, an all-over net of gold roses, leaves almost no plain ground. It is a generous, unserious saree, and that is exactly the point.",
      "Wear it in daylight, at a lunch, at a haldi, anywhere spring is welcome.",
    ],
    styling: [
      "Pearls or plain gold; let the cloth carry the colour.",
      "An unbleached or ivory blouse keeps it light.",
      "Perfect as a first Banarasi — easy to wear, hard to forget.",
    ],
  },
];

export const colorFamilies: ColorFamily[] = [
  "Black",
  "Blue",
  "Teal",
  "Gold",
  "Pink",
];

export const occasions: string[] = [
  "Wedding",
  "Festive",
  "Evening",
  "Day",
  "Heirloom",
  "Gifting",
  "Haldi",
];

export function getAllPieces(): Piece[] {
  return pieces;
}

export function getPiece(slug: string): Piece | undefined {
  return pieces.find((p) => p.slug === slug);
}

export function getFeatured(): Piece[] {
  return pieces.filter((p) => p.featured);
}

export function getRelated(slug: string, count = 3): Piece[] {
  const current = getPiece(slug);
  if (!current) return pieces.slice(0, count);
  const sameFamily = pieces.filter(
    (p) => p.slug !== slug && p.colorFamily === current.colorFamily
  );
  const others = pieces.filter(
    (p) => p.slug !== slug && p.colorFamily !== current.colorFamily
  );
  return [...sameFamily, ...others].slice(0, count);
}
