import type { MetadataRoute } from "next";
import { LOCALES, SITE_URL } from "@/data/site";
import { getAllProperties } from "@/lib/repository";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/properties", "/rentals", "/services", "/about", "/sell", "/contact", "/privacy"];
  const properties = getAllProperties();

  const entries: MetadataRoute.Sitemap = [];
  for (const locale of LOCALES) {
    for (const r of routes) {
      entries.push({
        url: `${SITE_URL}/${locale}${r}`,
        changeFrequency: r === "" || r === "/properties" ? "weekly" : "monthly",
        priority: r === "" ? 1 : r === "/properties" || r === "/rentals" ? 0.9 : 0.7,
      });
    }
    for (const prop of properties) {
      entries.push({
        url: `${SITE_URL}/${locale}/properties/${prop.slug}`,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  return entries;
}
