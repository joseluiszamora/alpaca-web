import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { site } from "@/data/site";
import { routing } from "@/i18n/routing";

const staticPaths = [
  "",
  "/shop",
  "/our-story",
  "/artisans",
  "/materials/alpaca",
  "/trade",
  "/shipping-returns",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/accessibility"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const productPaths = products.map((product) => `/products/${product.slug}`);
  const paths = [...staticPaths, ...productPaths];

  return routing.locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${site.url}/${locale}${path}`,
      lastModified: new Date(),
      alternates: {
        languages: {
          es: `${site.url}/es${path}`,
          en: `${site.url}/en${path}`
        }
      }
    }))
  );
}
