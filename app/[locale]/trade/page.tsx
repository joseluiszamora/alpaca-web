import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { TradeApplicationForm } from "@/components/Forms";
import type { Locale } from "@/i18n/routing";
import { localizedAlternates } from "@/lib/seo";

type PageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pages.trade" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/trade")
  };
}

export default function TradePage() {
  const t = useTranslations("Pages.trade");

  return (
    <div className="bg-cream">
      <section className="container-page grid gap-10 py-16 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1 className="serif-display mt-4 text-5xl font-semibold leading-tight text-brown md:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-6 text-lg leading-8 text-charcoal/75">{t("body")}</p>
        </div>
        <div className="rounded-md border border-soft bg-ivory p-6 md:p-8">
          <h2 className="serif-display text-3xl font-semibold text-brown">{t("formTitle")}</h2>
          <p className="mt-3 leading-7 text-charcoal/75">{t("formBody")}</p>
          <div className="mt-7">
            <TradeApplicationForm />
          </div>
        </div>
      </section>
    </div>
  );
}
