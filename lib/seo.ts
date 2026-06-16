import { site } from "@/data/site";
import type { Locale } from "@/i18n/routing";

export function localizedAlternates(locale: Locale, path = "") {
  const normalizedPath = path.startsWith("/") || path === "" ? path : `/${path}`;

  return {
    canonical: `${site.url}/${locale}${normalizedPath}`,
    languages: {
      es: `${site.url}/es${normalizedPath}`,
      en: `${site.url}/en${normalizedPath}`,
      "x-default": `${site.url}/es${normalizedPath}`
    }
  };
}
