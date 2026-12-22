"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { LOCALES, LOCALE_LABELS } from "@/data/site";
import type { Locale } from "@/data/types";
import type { Dictionary } from "@/data/i18n";

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navItems = [
    { href: `/${locale}/properties`, label: dict.nav.properties },
    { href: `/${locale}/rentals`, label: dict.nav.rentals },
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/sell`, label: dict.nav.sell },
  ];

  function buildLocalizedPath(targetLocale: Locale): string {
    if (!pathname) return `/${targetLocale}`;
    const segments = pathname.split("/");
    if (segments.length > 1 && LOCALES.includes(segments[1] as Locale)) {
      segments[1] = targetLocale;
      return segments.join("/") || `/${targetLocale}`;
    }
    return `/${targetLocale}${pathname === "/" ? "" : pathname}`;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-chalk/95 backdrop-blur-sm">
      <div className="editorial-wrap flex h-[74px] items-center justify-between gap-3">
        <Link
          href={`/${locale}`}
          className="shrink-0 focus-visible:outline-offset-4"
          aria-label="Albert Villas — Alcossebre"
        >
          <BrandMark />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1.5">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`btn-luxury inline-flex h-10 items-center rounded-full border px-4 text-sm font-medium whitespace-nowrap ${
                  active
                    ? "border-navy bg-navy text-chalk"
                    : "border-transparent text-ink hover:border-rule hover:bg-stone/70"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {/* Desktop / tablet pill language links (>= 380px) */}
          <div
            role="group"
            aria-label={dict.nav.langLabel}
            className="hidden min-[380px]:flex items-center rounded-full border border-rule bg-chalk p-0.5"
          >
            {LOCALES.map((loc) => {
              const active = loc === locale;
              return (
                <Link
                  key={loc}
                  href={buildLocalizedPath(loc)}
                  aria-current={active ? "true" : undefined}
                  aria-label={LOCALE_LABELS[loc].name}
                  className={`inline-flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-xs font-semibold transition-colors ${
                    active ? "bg-navy text-chalk" : "text-ink-muted hover:text-navy"
                  }`}
                >
                  {LOCALE_LABELS[loc].short}
                </Link>
              );
            })}
          </div>

          {/* Ultra-compact language select (< 380px) so 320px never overflows */}
          <div className="flex min-[380px]:hidden items-center">
            <label htmlFor="header-lang-select" className="sr-only">
              {dict.nav.langLabel}
            </label>
            <select
              id="header-lang-select"
              value={locale}
              onChange={(e) => router.push(buildLocalizedPath(e.target.value as Locale))}
              className="h-9 rounded-full border border-rule bg-chalk px-2.5 text-xs font-semibold text-navy"
            >
              {LOCALES.map((loc) => (
                <option key={loc} value={loc}>
                  {LOCALE_LABELS[loc].short}
                </option>
              ))}
            </select>
          </div>

          <Link
            href={`/${locale}/contact`}
            className="btn-luxury hidden sm:inline-flex h-10 items-center rounded-full bg-navy px-5 text-sm font-medium text-chalk hover:bg-navy-hover whitespace-nowrap"
          >
            {dict.nav.cta}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? dict.nav.menuClose : dict.nav.menuOpen}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full border border-rule bg-chalk text-navy"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen ? (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-rule bg-chalk"
        >
          <nav aria-label="Mobile" className="editorial-wrap flex flex-col py-4 gap-1">
            {navItems.map((item) => {
              const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex h-12 items-center border-b border-rule/60 text-base font-medium ${
                    active ? "text-navy font-semibold" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={`/${locale}/contact`}
              className="btn-luxury mt-4 inline-flex h-12 w-full items-center justify-center rounded-full bg-navy text-sm font-semibold text-chalk hover:bg-navy-hover"
            >
              {dict.nav.cta}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
