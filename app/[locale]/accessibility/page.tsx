import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { localizedAlternates } from "@/lib/seo";

type PageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pages.accessibility" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/accessibility")
  };
}

export default function AccessibilityPage() {
  const t = useTranslations("Pages.accessibility");

  return (
    <section className="container-page bg-cream py-16">
      <p className="eyebrow">{t("eyebrow")}</p>
      <h1 className="serif-display mt-4 text-5xl font-semibold text-brown">{t("title")}</h1>
      <p className="mt-6 max-w-3xl leading-8 text-charcoal/75">{t("body")}</p>
    </section>
  );
}
