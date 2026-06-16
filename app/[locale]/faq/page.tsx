import type { Metadata } from "next";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { localizedAlternates } from "@/lib/seo";

type PageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pages.faq" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/faq")
  };
}

export default function FAQPage() {
  const t = useTranslations("Pages.faq");
  const locale = useLocale() as Locale;
  const faqs =
    locale === "es"
      ? [
          ["¿Dónde se elaboran los textiles?", "El catálogo está pensado alrededor de producción boliviana y relaciones con pequeños talleres."],
          ["¿Cada pieza es hecha a mano?", "La web usa lenguaje cuidadoso sobre el proceso. Cada ficha debe reflejar el método verificado para ese producto."],
          ["¿Cómo cuido una pieza de alpaca?", "Para la mayoría de textiles premium de alpaca se recomienda lavado en seco. Airear suavemente y guardar bien ayuda a preservar la suavidad."],
          ["¿Hacen envíos internacionales?", "Sí. La tienda está estructurada para envíos internacionales, con tarifas e impuestos finales en una integración posterior de checkout."],
          ["¿Puedo comprar al por mayor?", "Sí. Interioristas, boutiques, hoteles y compradores corporativos pueden aplicar desde la página Trade."]
        ]
      : [
          ["Where are the textiles made?", "Our catalog is designed around Bolivian production and small workshop partnerships."],
          ["Is every piece handmade?", "The site uses careful language around process. Individual product pages should reflect the verified production method for each item."],
          ["How should I care for alpaca?", "Dry cleaning is recommended for most premium alpaca textiles. Gentle airing and careful storage help preserve softness."],
          ["Do you ship internationally?", "Yes, the store is structured for worldwide shipping, with final rates and duties handled in a later checkout integration."],
          ["Can I order wholesale?", "Yes. Interior designers, boutiques, hotels and gifting buyers can apply through the Trade page."]
        ];

  return (
    <div className="bg-cream">
      <section className="container-page py-16">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h1 className="serif-display mt-4 text-5xl font-semibold text-brown md:text-6xl">
          {t("title")}
        </h1>
      </section>
      <section className="container-page grid gap-4 pb-20">
        {faqs.map(([question, answer], index) => (
          <details key={question} open={index === 0} className="rounded-md border border-soft bg-ivory p-5">
            <summary className="cursor-pointer text-lg font-semibold text-brown">{question}</summary>
            <p className="mt-3 leading-7 text-charcoal/75">{answer}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
