import { cache } from "react";
import { PROPERTIES } from "@/data/properties";
import { LOCALES } from "@/data/site";
import type { Locale, PropertyRecord, PropertySummary, PropertyType } from "@/data/types";

const BY_SLUG = new Map<string, PropertyRecord>(PROPERTIES.map((p) => [p.slug, p]));
const LOCALE_SET = new Set<string>(LOCALES);

export function isValidLocale(value: string): value is Locale {
  return LOCALE_SET.has(value);
}

export const getAllProperties = cache((): PropertyRecord[] => PROPERTIES);

export const getPropertyBySlug = cache((slug: string): PropertyRecord | undefined =>
  BY_SLUG.get(slug),
);

export function toPropertySummary(record: PropertyRecord, locale: Locale): PropertySummary {
  return {
    id: record.id,
    ref: record.ref,
    slug: record.slug,
    category: record.category,
    type: record.type,
    areaId: record.areaId,
    areaLabel: record.areaLabel,
    title: record.title[locale],
    excerpt: record.excerpt[locale],
    nightlyFromEur: record.nightlyFromEur,
    salePriceEur: record.salePriceEur,
    bedrooms: record.bedrooms,
    bathrooms: record.bathrooms,
    capacity: record.capacity,
    builtAreaSqm: record.builtAreaSqm,
    plotAreaSqm: record.plotAreaSqm,
    petFriendly: Boolean(record.petFriendly),
    seaView: Boolean(record.seaView),
    privatePool: Boolean(record.privatePool),
    beachfront: Boolean(record.beachfront),
    featured: Boolean(record.featured),
    coverImage: record.images[0] ?? "/images/733265-1.webp",
    coverAlt: record.imageAlts[0]?.[locale] ?? record.title[locale],
    dataSource: record.dataSource,
  };
}

export const getPropertySummaries = cache((locale: Locale): PropertySummary[] =>
  PROPERTIES.map((p) => toPropertySummary(p, locale)),
);

export const getFeaturedSummaries = cache((locale: Locale): PropertySummary[] =>
  PROPERTIES.filter((p) => p.featured).map((p) => toPropertySummary(p, locale)),
);

export const getRelatedSummaries = cache((slug: string, locale: Locale, limit = 3): PropertySummary[] => {
  const current = BY_SLUG.get(slug);
  const candidates = PROPERTIES.filter((p) => p.slug !== slug);
  candidates.sort((a, b) => {
    const aScore = (a.areaId === current?.areaId ? 2 : 0) + (a.type === current?.type ? 1 : 0);
    const bScore = (b.areaId === current?.areaId ? 2 : 0) + (b.type === current?.type ? 1 : 0);
    return bScore - aScore;
  });
  return candidates.slice(0, limit).map((p) => toPropertySummary(p, locale));
});

export function getTypeCounts(): Record<PropertyType, number> {
  const counts: Record<PropertyType, number> = {
    villa: 0,
    apartment: 0,
    penthouse: 0,
    townhouse: 0,
    plot: 0,
  };
  for (const p of PROPERTIES) {
    counts[p.type] += 1;
  }
  return counts;
}

export function getStaticLocaleParams(): Array<{ locale: Locale }> {
  return LOCALES.map((locale) => ({ locale }));
}
