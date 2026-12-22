"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import type { Dictionary } from "@/data/i18n";
import type { Locale } from "@/data/types";

interface HeroSearchBarProps {
  locale: Locale;
  dict: Dictionary;
}

export function HeroSearchBar({ locale, dict }: HeroSearchBarProps) {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [mode, setMode] = useState<"all" | "rental" | "sale">("rental");
  const [type, setType] = useState("");
  const [area, setArea] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const qs = new URLSearchParams();
    if (mode !== "all") qs.set("category", mode);
    if (keyword.trim()) qs.set("q", keyword.trim());
    if (type) qs.set("type", type);
    if (area) qs.set("area", area);
    const query = qs.toString();
    router.push(`/${locale}/properties${query ? `?${query}` : ""}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 border border-rule bg-chalk p-4 sm:grid-cols-2 lg:grid-cols-[1.35fr_1.1fr_1.15fr_1fr_auto] lg:items-end"
    >
      <div className="min-w-0">
        <label htmlFor="hero-search-q" className="mb-1.5 block text-xs font-medium text-ink-muted">
          {dict.catalogue.filterKeyword}
        </label>
        <input
          id="hero-search-q"
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder={dict.hero.searchKeywordPlaceholder}
          className="h-11 w-full border border-rule bg-chalk px-3 text-sm text-ink placeholder:text-ink-muted/70 focus:border-navy focus:outline-none"
        />
      </div>

      <div className="min-w-0">
        <label htmlFor="hero-search-mode" className="mb-1.5 block text-xs font-medium text-ink-muted">
          {dict.form.pathwayLabel}
        </label>
        <select
          id="hero-search-mode"
          value={mode}
          onChange={(e) => setMode(e.target.value as "all" | "rental" | "sale")}
          className="h-11 w-full border border-rule bg-chalk px-3 text-sm text-ink focus:border-navy focus:outline-none"
        >
          <option value="all">{dict.hero.searchModeAll}</option>
          <option value="rental">{dict.hero.searchModeRental}</option>
          <option value="sale">{dict.hero.searchModeSale}</option>
        </select>
      </div>

      <div className="min-w-0">
        <label htmlFor="hero-search-type" className="mb-1.5 block text-xs font-medium text-ink-muted">
          {dict.catalogue.filterType}
        </label>
        <select
          id="hero-search-type"
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="h-11 w-full border border-rule bg-chalk px-3 text-sm text-ink focus:border-navy focus:outline-none"
        >
          <option value="">{dict.hero.searchTypeAll}</option>
          <option value="villa">{dict.propertyTypes.villa}</option>
          <option value="apartment">{dict.propertyTypes.apartment}</option>
          <option value="penthouse">{dict.propertyTypes.penthouse}</option>
        </select>
      </div>

      <div className="min-w-0">
        <label htmlFor="hero-search-area" className="mb-1.5 block text-xs font-medium text-ink-muted">
          {dict.catalogue.filterArea}
        </label>
        <select
          id="hero-search-area"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          className="h-11 w-full border border-rule bg-chalk px-3 text-sm text-ink focus:border-navy focus:outline-none"
        >
          <option value="">{dict.hero.searchAreaAll}</option>
          <option value="alcossebre">Alcossebre</option>
          <option value="las-fuentes">Las Fuentes</option>
          <option value="playa-romana">Playa Romana</option>
          <option value="cargador">Playa Cargador</option>
        </select>
      </div>

      <div>
        <button
          type="submit"
          className="btn-luxury inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-chalk hover:bg-navy-hover whitespace-nowrap"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>{dict.hero.searchSubmit}</span>
        </button>
      </div>
    </form>
  );
}
