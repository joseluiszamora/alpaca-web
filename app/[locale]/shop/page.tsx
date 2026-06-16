import type { Metadata } from "next";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";
import type { Locale } from "@/i18n/routing";
import { localizedAlternates } from "@/lib/seo";

type PageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Shop" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/shop")
  };
}

export default function ShopPage() {
  const t = useTranslations("Shop");
  const locale = useLocale() as Locale;
  const filters =
    locale === "es"
      ? [
          "Tipo de producto",
          "Material",
          "Color",
          "Tamaño",
          "Precio",
          "Disponibilidad",
          "Colección",
          "Grupo artesano"
        ]
      : [
          "Product type",
          "Material",
          "Color",
          "Size",
          "Price",
          "Availability",
          "Collection",
          "Artisan group"
        ];
  const sorts =
    locale === "es"
      ? ["Destacados", "Más vendidos", "Novedades", "Precio menor a mayor", "Precio mayor a menor"]
      : ["Featured", "Best Sellers", "Newest", "Price Low to High", "Price High to Low"];

  return (
    <div className="bg-cream">
      <section className="border-b border-soft py-14">
        <div className="container-page">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1 className="serif-display mt-3 max-w-3xl text-5xl font-semibold leading-tight text-brown md:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-charcoal/75">
            {t("body")}
          </p>
        </div>
      </section>

      <section className="container-page grid gap-8 py-10 lg:grid-cols-[260px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-md border border-soft bg-ivory p-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-brown">
              {t("filters")}
            </h2>
            <div className="mt-5 grid gap-3">
              {filters.map((filter) => (
                <button
                  key={filter}
                  className="flex min-h-11 items-center justify-between rounded-md border border-soft bg-cream px-4 text-left text-sm font-semibold text-charcoal"
                >
                  {filter}
                  <span aria-hidden="true">+</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div>
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-charcoal/70">{t("pieces", { count: products.length })}</p>
            <label className="flex items-center gap-3 text-sm font-semibold text-brown">
              {t("sort")}
              <select className="min-h-11 rounded-md border border-soft bg-cream px-3 text-charcoal">
                {sorts.map((sort) => (
                  <option key={sort}>{sort}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} locale={locale} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
