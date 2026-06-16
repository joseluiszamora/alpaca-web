import { useTranslations } from "next-intl";
import { site } from "@/data/site";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const groups = [
  {
    titleKey: "shop",
    links: ["Throws", "Blankets", "Scarves", "New Arrivals", "Best Sellers"]
  },
  {
    titleKey: "about",
    links: ["Our Story", "Artisans", "Materials", "Bolivia"]
  },
  {
    titleKey: "help",
    links: ["Shipping", "Returns", "FAQ", "Contact"]
  },
  {
    titleKey: "trade",
    links: ["Wholesale", "Interior Designers", "Corporate Gifts"]
  }
];

function linkFor(label: string) {
  const slug = label.toLowerCase().replaceAll(" ", "-");
  if (["throws", "blankets", "scarves", "new-arrivals", "best-sellers"].includes(slug)) {
    return "/shop";
  }
  if (slug === "shipping" || slug === "returns") return "/shipping-returns";
  if (slug === "wholesale" || slug === "interior-designers" || slug === "corporate-gifts") {
    return "/trade";
  }
  if (slug === "bolivia") return "/our-story";
  if (slug === "materials") return "/materials/alpaca";
  return `/${slug}`;
}

const linkLabels: Record<Locale, Record<string, string>> = {
  en: {
    Throws: "Throws",
    Blankets: "Blankets",
    Scarves: "Scarves",
    "New Arrivals": "New Arrivals",
    "Best Sellers": "Best Sellers",
    "Our Story": "Our Story",
    Artisans: "Artisans",
    Materials: "Materials",
    Bolivia: "Bolivia",
    Shipping: "Shipping",
    Returns: "Returns",
    FAQ: "FAQ",
    Contact: "Contact",
    Wholesale: "Wholesale",
    "Interior Designers": "Interior Designers",
    "Corporate Gifts": "Corporate Gifts"
  },
  es: {
    Throws: "Mantas",
    Blankets: "Frazadas",
    Scarves: "Chalinas",
    "New Arrivals": "Novedades",
    "Best Sellers": "Más vendidos",
    "Our Story": "Nuestra historia",
    Artisans: "Artesanos",
    Materials: "Materiales",
    Bolivia: "Bolivia",
    Shipping: "Envíos",
    Returns: "Devoluciones",
    FAQ: "FAQ",
    Contact: "Contacto",
    Wholesale: "Mayoristas",
    "Interior Designers": "Interioristas",
    "Corporate Gifts": "Regalos corporativos"
  }
};

export function Footer({ locale }: { locale: Locale }) {
  const t = useTranslations("Footer");

  return (
    <footer className="bg-charcoal text-cream">
      <div className="container-page grid gap-12 py-14 lg:grid-cols-[1.25fr_2fr]">
        <div>
          <Link href="/" className="serif-display text-2xl font-semibold">
            {site.name}
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-cream/75">
            {t("tagline")}
          </p>
          <div className="mt-7 flex flex-wrap gap-4 text-sm text-cream/80">
            <a href="https://instagram.com" aria-label="Instagram">
              Instagram
            </a>
            <a href="https://pinterest.com" aria-label="Pinterest">
              Pinterest
            </a>
            <a href="https://tiktok.com" aria-label="TikTok">
              TikTok
            </a>
            <a href="https://facebook.com" aria-label="Facebook">
              Facebook
            </a>
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group) => (
            <div key={group.titleKey}>
              <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-sand">
                {t(group.titleKey)}
              </h2>
              <ul className="mt-4 grid gap-3 text-sm text-cream/75">
                {group.links.map((link) => (
                  <li key={link}>
                    <Link href={linkFor(link)} className="hover:text-cream">
                      {linkLabels[locale][link]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="container-page flex flex-col gap-4 py-6 text-xs text-cream/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 {site.name}. {t("rights")}</p>
          <div className="flex gap-5">
            <Link href="/privacy">{t("privacy")}</Link>
            <Link href="/terms">{t("terms")}</Link>
            <Link href="/accessibility">{t("accessibility")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
