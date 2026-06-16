import Image from "next/image";
import type { Metadata } from "next";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/Button";
import type { Locale } from "@/i18n/routing";
import { localizedAlternates } from "@/lib/seo";

type PageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pages.story" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/our-story")
  };
}

export default function OurStoryPage() {
  const t = useTranslations("Pages.story");
  const locale = useLocale() as Locale;
  const cards =
    locale === "es"
      ? [
          ["Por qué Bolivia", "Un país de paisajes altoandinos, tradiciones textiles extraordinarias y artesanos especializados."],
          ["Por qué alpaca", "Una fibra natural noble, reconocida por su suavidad, calidez, respirabilidad y lujo discreto."],
          ["Por qué lotes limitados", "Las series pequeñas ayudan a que cada pieza sea considerada, trazable y hecha con atención paciente."]
        ]
      : [
          ["Why Bolivia", "A country of highland landscapes, extraordinary fiber traditions and skilled textile makers."],
          ["Why alpaca", "A noble natural fiber known for softness, warmth, breathability and quiet luxury."],
          ["Why limited batches", "Small runs help each piece stay considered, traceable and made with patient attention."]
        ];

  return (
    <div className="bg-cream">
      <section className="grid lg:grid-cols-2">
        <div className="container-page flex py-16 lg:w-auto lg:max-w-none lg:items-center lg:pl-[max(28px,calc((100vw-1180px)/2))] lg:pr-14">
          <div className="max-w-xl">
            <p className="eyebrow">{t("eyebrow")}</p>
            <h1 className="serif-display mt-4 text-5xl font-semibold leading-tight text-brown md:text-6xl">
              {t("title")}
            </h1>
            <p className="mt-6 text-lg leading-8 text-charcoal/75">{t("body")}</p>
          </div>
        </div>
        <div className="relative min-h-[52vh]">
          <Image
            src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1600&q=85"
            alt="Warm neutral interior styled with woven textiles"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-3">
          {cards.map(([title, text]) => (
            <article key={title} className="rounded-md border border-soft bg-ivory p-7">
              <h2 className="serif-display text-3xl font-semibold text-brown">{title}</h2>
              <p className="mt-4 leading-7 text-charcoal/75">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-brown py-16 text-cream">
        <div className="container-page grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="serif-display text-4xl font-semibold">{t("commitmentTitle")}</h2>
          <div className="grid gap-6 text-cream/75">
            <p className="leading-8">{t("commitmentBody")}</p>
            <Button href="/shop" variant="light" className="w-full sm:w-auto">
              {t("cta")}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
