"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { SlidersHorizontal, X, RotateCcw } from "lucide-react";
import { PropertyCard } from "./PropertyCard";
import type { Dictionary } from "@/data/i18n";
import type { Locale, PropertySummary } from "@/data/types";

interface CatalogueClientProps {
  properties: PropertySummary[];
  locale: Locale;
  dict: Dictionary;
  initialCategory?: "all" | "rental" | "sale";
}

export function CatalogueClient({
  properties,
  locale,
  dict,
  initialCategory = "all",
}: CatalogueClientProps) {
  const searchParams = useSearchParams();

  const [category, setCategory] = useState<"all" | "rental" | "sale">(initialCategory);
  const [keyword, setKeyword] = useState("");
  const [area, setArea] = useState("");
  const [type, setType] = useState("");
  const [minBeds, setMinBeds] = useState(0);
  const [minBaths, setMinBaths] = useState(0);
  const [minSqm, setMinSqm] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);
  const [sortBy, setSortBy] = useState<"curated" | "price-asc" | "price-desc" | "area-desc">("curated");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    const qCat = searchParams.get("category");
    const qKey = searchParams.get("q");
    const qArea = searchParams.get("area");
    const qType = searchParams.get("type");
    if (qCat === "rental" || qCat === "sale" || qCat === "all") setCategory(qCat);
    if (qKey) setKeyword(qKey);
    if (qArea && qArea !== "all") setArea(qArea);
    if (qType) setType(qType);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    const list = properties.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (area && p.areaId !== area) return false;
      if (type && p.type !== type) return false;
      if (minBeds > 0 && (p.bedrooms ?? 0) < minBeds) return false;
      if (minBaths > 0 && (p.bathrooms ?? 0) < minBaths) return false;
      if (minSqm > 0 && (p.builtAreaSqm ?? 0) < minSqm) return false;
      if (maxPrice > 0) {
        const val = p.category === "rental" ? p.nightlyFromEur : p.salePriceEur;
        if (val !== null && val > maxPrice) return false;
      }
      if (q) {
        const hay = `${p.title} ${p.ref} ${p.areaLabel} ${p.excerpt}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort(
        (a, b) => (a.nightlyFromEur ?? a.salePriceEur ?? 999999) - (b.nightlyFromEur ?? b.salePriceEur ?? 999999),
      );
    }
    if (sortBy === "price-desc") {
      return [...list].sort(
        (a, b) => (b.nightlyFromEur ?? b.salePriceEur ?? -1) - (a.nightlyFromEur ?? a.salePriceEur ?? -1),
      );
    }
    if (sortBy === "area-desc") {
      return [...list].sort((a, b) => (b.builtAreaSqm ?? -1) - (a.builtAreaSqm ?? -1));
    }
    return list;
  }, [properties, category, keyword, area, type, minBeds, minBaths, minSqm, maxPrice, sortBy]);

  const activeChips: Array<{ label: string; clear: () => void }> = [];
  if (keyword.trim()) activeChips.push({ label: `"${keyword.trim()}"`, clear: () => setKeyword("") });
  if (area) activeChips.push({ label: area, clear: () => setArea("") });
  if (type) activeChips.push({ label: dict.propertyTypes[type as keyof typeof dict.propertyTypes] ?? type, clear: () => setType("") });
  if (minBeds > 0) activeChips.push({ label: `${minBeds}+ ${dict.units.beds}`, clear: () => setMinBeds(0) });
  if (minBaths > 0) activeChips.push({ label: `${minBaths}+ ${dict.units.baths}`, clear: () => setMinBaths(0) });
  if (minSqm > 0) activeChips.push({ label: `${minSqm}+ m²`, clear: () => setMinSqm(0) });
  if (maxPrice > 0) activeChips.push({ label: `≤ €${maxPrice}`, clear: () => setMaxPrice(0) });

  function resetAll() {
    setKeyword("");
    setArea("");
    setType("");
    setMinBeds(0);
    setMinBaths(0);
    setMinSqm(0);
    setMaxPrice(0);
    setSortBy("curated");
  }

  const shown = filtered.slice(0, visibleCount);

  return (
    <div className="space-y-8">
      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5">
        <div role="tablist" aria-label={dict.catalogue.title} className="flex flex-wrap gap-2">
          {(["all", "rental", "sale"] as const).map((tab) => {
            const label =
              tab === "all"
                ? dict.catalogue.tabAll
                : tab === "rental"
                  ? dict.catalogue.tabRentals
                  : dict.catalogue.tabSales;
            const active = category === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setCategory(tab);
                  setVisibleCount(6);
                }}
                className={`btn-luxury inline-flex h-10 items-center rounded-full border px-5 text-sm font-medium ${
                  active
                    ? "border-navy bg-navy text-chalk"
                    : "border-rule bg-chalk text-ink hover:border-navy"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <p className="text-sm text-ink-muted tabular-nums">
            <strong className="text-navy">{filtered.length}</strong> {dict.catalogue.resultsCount}
          </p>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex lg:hidden h-10 items-center gap-2 rounded-full border border-navy px-4 text-sm font-medium text-navy"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>{dict.catalogue.openFilters}</span>
          </button>
        </div>
      </div>

      {/* Desktop horizontal editorial filter bar */}
      <div className="hidden lg:grid grid-cols-12 gap-3 border border-rule bg-stone/40 p-4">
        <div className="col-span-3">
          <label htmlFor="cat-q" className="mb-1 block text-xs font-medium text-ink-muted">
            {dict.catalogue.filterKeyword}
          </label>
          <input
            id="cat-q"
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="AV-733265, Romana..."
            className="h-10 w-full border border-rule bg-chalk px-3 text-sm text-ink focus:border-navy focus:outline-none"
          />
        </div>
        <div className="col-span-2">
          <label htmlFor="cat-area" className="mb-1 block text-xs font-medium text-ink-muted">
            {dict.catalogue.filterArea}
          </label>
          <select
            id="cat-area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="h-10 w-full border border-rule bg-chalk px-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          >
            <option value="">{dict.hero.searchAreaAll}</option>
            <option value="alcossebre">Alcossebre</option>
            <option value="las-fuentes">Las Fuentes</option>
            <option value="playa-romana">Playa Romana</option>
            <option value="cargador">Playa Cargador</option>
          </select>
        </div>
        <div className="col-span-2">
          <label htmlFor="cat-type" className="mb-1 block text-xs font-medium text-ink-muted">
            {dict.catalogue.filterType}
          </label>
          <select
            id="cat-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="h-10 w-full border border-rule bg-chalk px-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          >
            <option value="">{dict.hero.searchTypeAll}</option>
            <option value="villa">{dict.propertyTypes.villa}</option>
            <option value="apartment">{dict.propertyTypes.apartment}</option>
            <option value="penthouse">{dict.propertyTypes.penthouse}</option>
          </select>
        </div>
        <div className="col-span-1">
          <label htmlFor="cat-beds" className="mb-1 block text-xs font-medium text-ink-muted">
            {dict.units.beds}
          </label>
          <select
            id="cat-beds"
            value={minBeds}
            onChange={(e) => setMinBeds(Number(e.target.value))}
            className="h-10 w-full border border-rule bg-chalk px-2 text-sm text-ink focus:border-navy focus:outline-none"
          >
            <option value={0}>Any</option>
            <option value={1}>1+</option>
            <option value={2}>2+</option>
            <option value={3}>3+</option>
          </select>
        </div>
        <div className="col-span-1">
          <label htmlFor="cat-baths" className="mb-1 block text-xs font-medium text-ink-muted">
            {dict.units.baths}
          </label>
          <select
            id="cat-baths"
            value={minBaths}
            onChange={(e) => setMinBaths(Number(e.target.value))}
            className="h-10 w-full border border-rule bg-chalk px-2 text-sm text-ink focus:border-navy focus:outline-none"
          >
            <option value={0}>Any</option>
            <option value={1}>1+</option>
            <option value={2}>2+</option>
          </select>
        </div>
        <div className="col-span-1">
          <label htmlFor="cat-sqm" className="mb-1 block text-xs font-medium text-ink-muted">
            {dict.units.sqm}
          </label>
          <select
            id="cat-sqm"
            value={minSqm}
            onChange={(e) => setMinSqm(Number(e.target.value))}
            className="h-10 w-full border border-rule bg-chalk px-2 text-sm text-ink focus:border-navy focus:outline-none"
          >
            <option value={0}>Any</option>
            <option value={45}>45+</option>
            <option value={70}>70+</option>
            <option value={100}>100+</option>
          </select>
        </div>
        <div className="col-span-2">
          <label htmlFor="cat-sort" className="mb-1 block text-xs font-medium text-ink-muted">
            {dict.catalogue.sortLabel}
          </label>
          <select
            id="cat-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="h-10 w-full border border-rule bg-chalk px-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          >
            <option value="curated">{dict.catalogue.sortCurated}</option>
            <option value="price-asc">{dict.catalogue.sortPriceAsc}</option>
            <option value="price-desc">{dict.catalogue.sortPriceDesc}</option>
            <option value="area-desc">{dict.catalogue.sortAreaDesc}</option>
          </select>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeChips.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={chip.clear}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-navy/40 bg-stone/70 px-3 text-xs font-medium text-navy"
            >
              <span>{chip.label}</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ))}
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex h-8 items-center gap-1.5 px-2 text-xs font-semibold text-navy underline underline-offset-4"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{dict.catalogue.resetFilters}</span>
          </button>
        </div>
      ) : null}

      {/* Mobile bottom-sheet filter drawer */}
      {drawerOpen ? (
        <div className="fixed inset-0 z-50 flex items-end bg-ink/50 lg:hidden" role="dialog" aria-modal="true" aria-label={dict.catalogue.openFilters}>
          <div className="w-full max-h-[85vh] overflow-y-auto border-t border-rule bg-chalk p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-rule pb-3">
              <h2 className="font-serif text-xl text-navy">{dict.catalogue.openFilters}</h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={dict.catalogue.closeFilters}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rule text-navy"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div>
              <label htmlFor="m-q" className="mb-1 block text-xs font-medium text-ink-muted">
                {dict.catalogue.filterKeyword}
              </label>
              <input
                id="m-q"
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="h-11 w-full border border-rule bg-chalk px-3 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="m-area" className="mb-1 block text-xs font-medium text-ink-muted">
                  {dict.catalogue.filterArea}
                </label>
                <select
                  id="m-area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="h-11 w-full border border-rule bg-chalk px-3 text-sm"
                >
                  <option value="">{dict.hero.searchAreaAll}</option>
                  <option value="alcossebre">Alcossebre</option>
                  <option value="las-fuentes">Las Fuentes</option>
                  <option value="playa-romana">Playa Romana</option>
                  <option value="cargador">Playa Cargador</option>
                </select>
              </div>
              <div>
                <label htmlFor="m-type" className="mb-1 block text-xs font-medium text-ink-muted">
                  {dict.catalogue.filterType}
                </label>
                <select
                  id="m-type"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="h-11 w-full border border-rule bg-chalk px-3 text-sm"
                >
                  <option value="">{dict.hero.searchTypeAll}</option>
                  <option value="villa">{dict.propertyTypes.villa}</option>
                  <option value="apartment">{dict.propertyTypes.apartment}</option>
                  <option value="penthouse">{dict.propertyTypes.penthouse}</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="m-beds" className="mb-1 block text-xs font-medium text-ink-muted">
                  {dict.catalogue.filterBeds}
                </label>
                <select
                  id="m-beds"
                  value={minBeds}
                  onChange={(e) => setMinBeds(Number(e.target.value))}
                  className="h-11 w-full border border-rule bg-chalk px-3 text-sm"
                >
                  <option value={0}>Any</option>
                  <option value={1}>1+</option>
                  <option value={2}>2+</option>
                  <option value={3}>3+</option>
                </select>
              </div>
              <div>
                <label htmlFor="m-sort" className="mb-1 block text-xs font-medium text-ink-muted">
                  {dict.catalogue.sortLabel}
                </label>
                <select
                  id="m-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="h-11 w-full border border-rule bg-chalk px-3 text-sm"
                >
                  <option value="curated">{dict.catalogue.sortCurated}</option>
                  <option value="price-asc">{dict.catalogue.sortPriceAsc}</option>
                  <option value="price-desc">{dict.catalogue.sortPriceDesc}</option>
                  <option value="area-desc">{dict.catalogue.sortAreaDesc}</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex h-12 flex-1 items-center justify-center rounded-full border border-navy text-sm font-semibold text-navy"
              >
                {dict.catalogue.resetFilters}
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-navy text-sm font-semibold text-chalk"
              >
                {filtered.length} {dict.catalogue.resultsCount}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Data provenance banner */}
      <p className="border-l-2 border-navy bg-stone/60 px-4 py-3 text-xs leading-relaxed text-ink-muted">
        {dict.catalogue.liveNotice}
      </p>

      {/* Grid or Honest Empty State */}
      {shown.length > 0 ? (
        <>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <PropertyCard key={p.id} property={p} locale={locale} dict={dict} />
            ))}
          </div>

          {visibleCount < filtered.length ? (
            <div className="flex justify-center pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 6)}
                className="btn-luxury inline-flex h-12 items-center rounded-full border border-navy bg-chalk px-8 text-sm font-semibold text-navy hover:bg-navy hover:text-chalk"
              >
                {dict.catalogue.loadMore}
              </button>
            </div>
          ) : null}
        </>
      ) : (
        <div className="border border-rule bg-stone/40 p-10 text-center space-y-4">
          <h2 className="font-serif text-2xl text-navy">{dict.catalogue.emptyTitle}</h2>
          <p className="mx-auto max-w-[52ch] text-sm leading-relaxed text-ink-muted">
            {dict.catalogue.emptyBody}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setCategory("all");
                resetAll();
              }}
              className="btn-luxury inline-flex h-11 items-center rounded-full border border-navy bg-chalk px-5 text-sm font-semibold text-navy"
            >
              {dict.catalogue.resetFilters}
            </button>
            <Link
              href={`/${locale}/contact`}
              className="btn-luxury inline-flex h-11 items-center rounded-full bg-navy px-5 text-sm font-semibold text-chalk"
            >
              {dict.nav.cta}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
