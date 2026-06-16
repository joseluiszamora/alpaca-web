import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/Button";
import { ProductDetailsAccordion } from "@/components/ProductDetailsAccordion";
import { ProductCard } from "@/components/ProductCard";
import { getProductBySlug, products } from "@/data/products";
import type { Locale } from "@/i18n/routing";
import { localizedAlternates } from "@/lib/seo";
import { formatPrice } from "@/lib/utils";

type ProductPageProps = {
  params: Promise<{ locale: Locale; slug: string }>;
};

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return {
    title: product.name[locale],
    description: product.shortDescription[locale],
    alternates: localizedAlternates(locale, `/products/${product.slug}`),
    openGraph: {
      title: product.name[locale],
      description: product.shortDescription[locale],
      images: [product.images[0]]
    }
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { locale, slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const t = await getTranslations({ locale, namespace: "Product" });
  const related = products.filter((item) => item.slug !== product.slug).slice(0, 3);
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name[locale],
    image: product.images,
    description: product.shortDescription[locale],
    brand: "Casa Alpaca Bolivia",
    material: product.composition[locale],
    offers: {
      "@type": "Offer",
      priceCurrency: product.currency,
      price: product.price,
      availability: "https://schema.org/InStock"
    }
  };

  return (
    <div className="bg-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <section className="container-page grid gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="grid gap-4">
          <div className="image-frame relative aspect-[4/5] rounded-md md:aspect-[5/4]">
            <Image
              src={product.images[0]}
              alt={`${product.name[locale]} styled in a refined home interior`}
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {product.images.slice(1, 4).map((image, index) => (
              <div key={image} className="image-frame relative aspect-square rounded-md">
                <Image
                  src={image}
                  alt={`${product.name[locale]} detail view ${index + 1}`}
                  fill
                  sizes="(min-width: 1024px) 18vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="eyebrow">{product.subtitle[locale]}</p>
          <h1 className="serif-display mt-3 text-5xl font-semibold leading-tight text-brown">
            {product.name[locale]}
          </h1>
          <p className="mt-4 text-2xl font-semibold text-charcoal">{formatPrice(product.price)}</p>
          <p className="mt-5 text-lg leading-8 text-charcoal/75">
            {product.shortDescription[locale]}
          </p>

          <div className="mt-7">
            <h2 className="text-sm font-semibold text-brown">{t("color")}</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.colors[locale].map((color) => (
                <button
                  key={color}
                  className="min-h-11 rounded-md border border-soft bg-ivory px-4 text-sm font-semibold text-charcoal hover:border-clay"
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-[120px_1fr]">
            <label className="grid gap-2 text-sm font-semibold text-brown">
              {t("quantity")}
              <input
                type="number"
                min="1"
                defaultValue="1"
                className="min-h-12 rounded-md border border-soft bg-cream px-4"
              />
            </label>
            <div className="flex items-end">
              <Button className="w-full">{t("addToCart")}</Button>
            </div>
          </div>

          <div className="mt-5 rounded-md border border-soft bg-ivory p-4 text-sm leading-6 text-charcoal/75">
            <p className="font-semibold text-brown">{product.inventoryStatus[locale]}</p>
            <p>{product.shippingInfo[locale]}</p>
          </div>
        </div>
      </section>

      <section className="container-page grid gap-8 border-t border-soft py-16 lg:grid-cols-[0.7fr_1fr]">
        <div>
          <p className="eyebrow">{t("story")}</p>
          <h2 className="serif-display mt-3 text-4xl font-semibold text-brown">
            {t("storyTitle")}
          </h2>
        </div>
        <p className="text-lg leading-8 text-charcoal/75">{product.story[locale]}</p>
      </section>

      <section className="container-page grid gap-10 py-16 lg:grid-cols-2">
        <div>
          <p className="eyebrow">{t("details")}</p>
          <h2 className="serif-display mt-3 text-4xl font-semibold text-brown">
            {t("detailsTitle")}
          </h2>
          <ProductDetailsAccordion
            product={product}
            locale={locale}
            labels={{
              measurements: t("labels.measurements"),
              materials: t("labels.materials"),
              origin: t("labels.origin"),
              timeToMake: t("labels.timeToMake"),
              care: t("labels.care"),
              weight: t("labels.weight"),
              shipping: t("labels.shipping")
            }}
          />
        </div>
        <div className="rounded-md bg-ivory p-6">
          <div className="image-frame relative aspect-[4/3] rounded-md">
            <Image
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85"
              alt="Bolivian highland landscape connected to alpaca textile origin"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <h2 className="mt-6 text-xl font-semibold text-brown">{t("artisan")}</h2>
          <p className="mt-3 leading-7 text-charcoal/75">{t("artisanBody")}</p>
          <Button href="/artisans" variant="secondary" className="mt-6">
            {t("artisanCta")}
          </Button>
        </div>
      </section>

      <section className="bg-ivory py-16">
        <div className="container-page">
          <h2 className="serif-display text-4xl font-semibold text-brown">{t("recommended")}</h2>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} locale={locale} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
