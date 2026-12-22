export type Locale = "es" | "en" | "de" | "fr";

export type ListingCategory = "sale" | "rental";

export type PropertyType =
  | "villa"
  | "apartment"
  | "penthouse"
  | "townhouse"
  | "plot";

export type AreaId =
  | "alcossebre"
  | "las-fuentes"
  | "playa-romana"
  | "cargador"
  | "playa-del-moro"
  | "alcala-de-xivert"
  | "peniscola"
  | "torrenostra";

export interface LocalizedText {
  es: string;
  en: string;
  de: string;
  fr: string;
}

export interface PropertyRecord {
  id: string;
  ref: string;
  slug: string;
  category: ListingCategory;
  type: PropertyType;
  areaId: AreaId;
  areaLabel: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  description: LocalizedText;
  /** Real verified nightly starting rate for holiday rentals, or null if enquiry-only */
  nightlyFromEur: number | null;
  /** Asking price in EUR for sales listings, or null for holiday rentals / enquiry */
  salePriceEur: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  capacity: number | null;
  builtAreaSqm: number | null;
  plotAreaSqm: number | null;
  petFriendly?: boolean;
  seaView?: boolean;
  privatePool?: boolean;
  beachfront?: boolean;
  featured?: boolean;
  /** Verified source URL on Albert Villas portal */
  sourceUrl?: string;
  /** Local optimized WebP image paths under /images/ */
  images: string[];
  imageAlts: LocalizedText[];
  amenities: LocalizedText[];
  /** Honest data provenance flag */
  dataSource: "live-rental-portal" | "portfolio-reference";
}

/** Lightweight projection serialized to client components to minimize RSC payload */
export interface PropertySummary {
  id: string;
  ref: string;
  slug: string;
  category: ListingCategory;
  type: PropertyType;
  areaId: AreaId;
  areaLabel: string;
  title: string;
  excerpt: string;
  nightlyFromEur: number | null;
  salePriceEur: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  capacity: number | null;
  builtAreaSqm: number | null;
  plotAreaSqm: number | null;
  petFriendly: boolean;
  seaView: boolean;
  privatePool: boolean;
  beachfront: boolean;
  featured: boolean;
  coverImage: string;
  coverAlt: string;
  dataSource: "live-rental-portal" | "portfolio-reference";
}

export interface AreaEnclave {
  id: AreaId;
  name: string;
  distanceNote: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
  image: string;
  imageAlt: LocalizedText;
}

export interface ServiceDepartment {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  deliverables: LocalizedText[];
}
