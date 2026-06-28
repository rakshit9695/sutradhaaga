export type PieceImage = {
  src: string;
  alt: string;
  /** object-position hint to keep the weave centred when cropping. */
  position?: string;
};

export type ColorFamily = "Black" | "Blue" | "Teal" | "Gold" | "Pink";

export type Piece = {
  slug: string;
  name: string;
  nameDeva?: string;
  /** Short material line, e.g. "Black Katan silk · antique gold zari". */
  subtitle: string;
  oneLineStory: string;

  region: string;
  weave: string;
  /** Time at the loom, written as prose, e.g. "Twenty-three days". */
  craftTime: string;
  karigar: string;

  motif: { name: string; meaning: string };
  palette: string[];
  materials: string[];
  zari: string;
  dimensions: string;
  care: string;
  availability: string;

  colorFamily: ColorFamily;
  occasion: string[];
  /** A colour pulled from the cloth, for subtle per-piece accents. */
  accent: string;

  hero: PieceImage;
  gallery: PieceImage[];
  lifestyle?: PieceImage;

  story: string[];
  styling: string[];

  featured?: boolean;
};
