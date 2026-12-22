import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { COMPANY } from "@/data/site";
import type { Dictionary } from "@/data/i18n";
import type { Locale } from "@/data/types";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  return (
    <footer className="bg-navy text-chalk border-t border-navy-deep">
      <div className="editorial-wrap py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <Link href={`/${locale}`} aria-label="Albert Villas">
              <BrandMark inverted />
            </Link>
            <p className="max-w-[36ch] text-sm leading-relaxed text-chalk/80">
              {dict.footer.tagline}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={COMPANY.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw text-sm text-chalk/85 hover:text-azahar"
              >
                Instagram
              </a>
              <a
                href={COMPANY.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw text-sm text-chalk/85 hover:text-azahar"
              >
                Facebook
              </a>
              <a
                href={COMPANY.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw text-sm text-chalk/85 hover:text-azahar"
              >
                YouTube
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-sans text-sm font-semibold text-azahar">
              {dict.footer.exploreHeading}
            </h2>
            <ul className="space-y-2.5 text-sm text-chalk/85">
              <li>
                <Link href={`/${locale}/properties`} className="link-draw">
                  {dict.nav.properties}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/rentals`} className="link-draw">
                  {dict.nav.rentals}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/services`} className="link-draw">
                  {dict.nav.services}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="link-draw">
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/sell`} className="link-draw">
                  {dict.nav.sell}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="link-draw">
                  {dict.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3 text-sm text-chalk/85">
            <h2 className="font-sans text-sm font-semibold text-azahar">
              {dict.footer.contactHeading}
            </h2>
            <p className="leading-relaxed">{COMPANY.fullAddress}</p>
            <p>
              <a href={COMPANY.phoneOfficeHref} className="link-draw">
                {COMPANY.phoneOffice}
              </a>
            </p>
            <p>
              <a href={COMPANY.phoneWhatsAppHref} target="_blank" rel="noopener noreferrer" className="link-draw">
                WhatsApp {COMPANY.phoneWhatsApp}
              </a>
            </p>
            <p>
              <a href={`mailto:${COMPANY.emailRentals}`} className="link-draw">
                {COMPANY.emailRentals}
              </a>
            </p>
            <p>
              <a href={`mailto:${COMPANY.emailSales}`} className="link-draw">
                {COMPANY.emailSales}
              </a>
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3 text-sm text-chalk/85">
            <h2 className="font-sans text-sm font-semibold text-azahar">
              {dict.footer.legalHeading}
            </h2>
            <p className="leading-relaxed text-chalk/80">
              {COMPANY.hours.summer[locale]}
            </p>
            <p className="leading-relaxed text-chalk/80">
              {COMPANY.hours.winter[locale]}
            </p>
            <div className="pt-2">
              <Link href={`/${locale}/privacy`} className="link-draw text-chalk/90">
                {dict.footer.privacyLink}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-rule-dark pt-6 text-xs text-chalk/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {dict.footer.rights}</p>
          <p>{dict.footer.sourceNote}</p>
        </div>
      </div>
    </footer>
  );
}
