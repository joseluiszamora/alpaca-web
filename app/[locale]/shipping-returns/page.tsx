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
  const t = await getTranslations({ locale, namespace: "Pages.shipping" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/shipping-returns")
  };
}

export default function ShippingReturnsPage() {
  const t = useTranslations("Pages.shipping");
  const locale = useLocale() as Locale;
  const sections =
    locale === "es"
      ? [
          ["Envíos internacionales", "La mayoría de piezas se envían desde Bolivia o desde un aliado logístico con seguimiento. Los tiempos estimados varían según destino."],
          ["Impuestos y aduana", "Los pedidos internacionales pueden estar sujetos a impuestos, aranceles o cargos de importación definidos por el país de destino."],
          ["Devoluciones", "Las piezas sin uso pueden ser elegibles para devolución dentro del periodo indicado cuando se conecte la política final de checkout."],
          ["Soporte", "Para preguntas sobre pedidos, cuidado o trade, contacta a nuestro equipo antes de enviar una devolución."]
        ]
      : [
          ["Worldwide shipping", "Most pieces ship from Bolivia or a fulfillment partner with tracking. Delivery estimates vary by destination."],
          ["Duties and taxes", "International orders may be subject to local duties, taxes or import fees set by the destination country."],
          ["Returns", "Unused pieces may be eligible for return within the stated return window once a real checkout policy is connected."],
          ["Support", "For order questions, care advice or trade requests, contact our support team before shipping a return."]
        ];

  return (
    <div className="bg-cream">
      <section className="container-page py-16">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h1 className="serif-display mt-4 text-5xl font-semibold text-brown md:text-6xl">
          {t("title")}
        </h1>
      </section>
      <section className="container-page grid gap-5 pb-20 md:grid-cols-2">
        {sections.map(([title, body]) => (
          <article key={title} className="rounded-md border border-soft bg-ivory p-7">
            <h2 className="text-xl font-semibold text-brown">{title}</h2>
            <p className="mt-3 leading-7 text-charcoal/75">{body}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
