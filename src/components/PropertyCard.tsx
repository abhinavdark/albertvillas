import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/data/i18n";
import type { Locale, PropertySummary } from "@/data/types";

interface PropertyCardProps {
  property: PropertySummary;
  locale: Locale;
  dict: Dictionary;
  aspect?: "landscape" | "portrait" | "wide";
}

export function PropertyCard({
  property,
  locale,
  dict,
  aspect = "landscape",
}: PropertyCardProps) {
  const aspectClass =
    aspect === "portrait"
      ? "aspect-[4/5]"
      : aspect === "wide"
        ? "aspect-[16/10]"
        : "aspect-[4/3]";

  const priceDisplay = property.nightlyFromEur
    ? `${dict.catalogue.perNightFrom} €${property.nightlyFromEur}`
    : property.salePriceEur
      ? `€${property.salePriceEur.toLocaleString("es-ES")}`
      : dict.catalogue.priceOnRequest;

  return (
    <Link
      href={`/${locale}/properties/${property.slug}`}
      className="group card-luxury flex h-full flex-col border border-rule bg-chalk"
    >
      <div className={`img-frame relative w-full ${aspectClass}`}>
        <Image
          src={property.coverImage}
          alt={property.coverAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          quality={72}
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 text-xs text-ink-muted">
          <span>{property.areaLabel}</span>
          <span className="tabular-nums font-medium">{property.ref}</span>
        </div>

        <h3 className="mt-2.5 font-serif text-xl leading-snug text-ink group-hover:text-navy transition-colors sm:text-[1.35rem]">
          {property.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted">
          {property.excerpt}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-rule pt-3 text-xs text-ink">
            {property.bedrooms !== null ? (
              <span>
                {property.bedrooms} {dict.units.beds}
              </span>
            ) : null}
            {property.bathrooms !== null ? (
              <span>
                {property.bathrooms} {dict.units.baths}
              </span>
            ) : null}
            {property.builtAreaSqm !== null ? (
              <span>
                {property.builtAreaSqm} {dict.units.sqm}
              </span>
            ) : property.capacity !== null ? (
              <span>
                {property.capacity} {dict.units.guests}
              </span>
            ) : null}
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="font-serif text-lg text-navy tabular-nums">{priceDisplay}</span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-rule text-navy transition-colors group-hover:border-navy group-hover:bg-navy group-hover:text-chalk">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
