import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/Button";
import { ProductCard } from "@/components/ProductCard";
import { categories, products } from "@/data/products";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export function HeroSection() {
  const t = useTranslations("Home");

  return (
    <section className="bg-cream">
      <div className="grid min-h-[calc(100vh-96px)] lg:grid-cols-[0.92fr_1.08fr]">
        <div className="container-page flex py-12 lg:w-auto lg:max-w-none lg:items-center lg:pl-[max(28px,calc((100vw-1180px)/2))] lg:pr-14">
          <div className="max-w-xl fade-in">
            <p className="eyebrow">{t("heroEyebrow")}</p>
            <h1 className="serif-display mt-5 text-5xl font-semibold leading-[1.02] text-brown sm:text-6xl lg:text-7xl">
              {t("heroTitle")}
            </h1>
            <p className="mt-6 text-lg leading-8 text-charcoal/75">
              {t("heroSubtitle")}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/shop">{t("primaryCta")}</Button>
              <Button href="/our-story" variant="secondary">
                {t("secondaryCta")}
              </Button>
            </div>
          </div>
        </div>
        <div className="relative min-h-[54vh] lg:min-h-full">
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85"
            alt="Premium alpaca throw styled in a warm home interior"
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brown/25 to-transparent" />
        </div>
      </div>
    </section>
  );
}

export function CategoryGrid() {
  const t = useTranslations("Home");
  const locale = useLocale() as Locale;

  return (
    <section className="section-pad bg-cream">
      <div className="container-page">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">{t("categoryEyebrow")}</p>
            <h2 className="serif-display mt-3 text-4xl font-semibold text-brown md:text-5xl">
              {t("categoryTitle")}
            </h2>
          </div>
          <p className="max-w-md leading-7 text-charcoal/70">
            {t("categoryIntro")}
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link key={category.href} href={category.href} className="group">
              <div className="image-frame aspect-[4/5] rounded-md">
                <Image
                  src={category.image}
                  alt={`${category.name[locale]} alpaca textile category`}
                  width={700}
                  height={875}
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-brown group-hover:text-clay">
                {category.name[locale]}
              </h3>
              <p className="mt-2 text-sm leading-6 text-charcoal/70">
                {category.description[locale]}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturedCollection() {
  const t = useTranslations("Home");
  const locale = useLocale() as Locale;

  return (
    <section className="section-pad bg-ivory">
      <div className="container-page">
        <div className="mb-10 text-center">
          <p className="eyebrow">{t("featuredEyebrow")}</p>
          <h2 className="serif-display mt-3 text-4xl font-semibold text-brown md:text-5xl">
            {t("featuredTitle")}
          </h2>
        </div>
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function StorySection() {
  const t = useTranslations("Home");

  return (
    <section className="section-pad bg-cream">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="relative grid grid-cols-2 gap-4">
          <div className="image-frame aspect-[4/5] rounded-md">
            <Image
              src="https://images.unsplash.com/photo-1598928636135-d146006ff4be?auto=format&fit=crop&w=1000&q=85"
              alt="Close textile texture with natural fiber detail"
              width={700}
              height={875}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="image-frame mt-12 aspect-[4/5] rounded-md">
            <Image
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85"
              alt="Warm mountain landscape evoking the Bolivian Andes"
              width={700}
              height={875}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div>
          <p className="eyebrow">{t("storyEyebrow")}</p>
          <h2 className="serif-display mt-3 text-4xl font-semibold leading-tight text-brown md:text-5xl">
            {t("storyTitle")}
          </h2>
          <p className="mt-6 leading-8 text-charcoal/75">
            {t("storyBody")}
          </p>
          <Button href="/artisans" className="mt-8">
            {t("storyCta")}
          </Button>
        </div>
      </div>
    </section>
  );
}

export function MaterialBenefits() {
  const t = useTranslations("Home");
  const locale = useLocale() as Locale;
  const benefits = {
    en: [
      "Naturally soft",
      "Lightweight yet warm",
      "Durable",
      "Breathable",
      "Hypoallergenic feel",
      "Luxurious natural fiber"
    ],
    es: [
      "Naturalmente suave",
      "Ligera y cálida",
      "Durable",
      "Respirable",
      "Sensación hipoalergénica",
      "Fibra natural de lujo"
    ]
  };
  const benefitBody =
    locale === "es"
      ? "Una cualidad natural que hace que cada textil se sienta elevado, útil y pensado para años de comodidad serena."
      : "A natural quality that helps every textile feel elevated, useful and made for years of quiet comfort.";

  return (
    <section className="section-pad bg-brown text-cream">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow text-sand">{t("materialEyebrow")}</p>
          <h2 className="serif-display mt-3 text-4xl font-semibold md:text-5xl">
            {t("materialTitle")}
          </h2>
          <p className="mt-5 leading-8 text-cream/75">
            {t("materialBody")}
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits[locale].map((benefit) => (
            <div key={benefit} className="rounded-md border border-cream/15 p-6">
              <h3 className="text-lg font-semibold">{benefit}</h3>
              <p className="mt-3 text-sm leading-6 text-cream/70">
                {benefitBody}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ArtisanHighlight() {
  const t = useTranslations("Home");
  const locale = useLocale() as Locale;
  const facts = {
    en: [
      ["Region", "Bolivian Andes"],
      ["Coordinates", "16° 30' S / 68° 09' W"],
      ["Artisans", "Small workshop partners"],
      ["Technique", "Traditional weaving"],
      ["Time", "2-10 days per piece"],
      ["Material", "Natural alpaca fiber"]
    ],
    es: [
      ["Región", "Andes bolivianos"],
      ["Coordenadas", "16° 30' S / 68° 09' W"],
      ["Artesanos", "Talleres aliados pequeños"],
      ["Técnica", "Tejido tradicional"],
      ["Tiempo", "2-10 días por pieza"],
      ["Material", "Fibra natural de alpaca"]
    ]
  };

  return (
    <section className="section-pad bg-ivory">
      <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow">{t("originEyebrow")}</p>
          <h2 className="serif-display mt-3 text-4xl font-semibold text-brown md:text-5xl">
            {t("originTitle")}
          </h2>
          <p className="mt-6 leading-8 text-charcoal/75">
            {t("originBody")}
          </p>
          <Button href="/our-story" variant="secondary" className="mt-8">
            {t("originCta")}
          </Button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {facts[locale].map(([label, value]) => (
            <div key={label} className="rounded-md border border-soft bg-cream p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-clay">{label}</p>
              <p className="mt-2 text-lg font-semibold text-brown">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
