import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import {
  ArtisanHighlight,
  CategoryGrid,
  FeaturedCollection,
  HeroSection,
  MaterialBenefits,
  StorySection
} from "@/components/Sections";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { TrustBadges } from "@/components/TrustBadges";
import { site } from "@/data/site";
import type { Locale } from "@/i18n/routing";
import { localizedAlternates } from "@/lib/seo";

type PageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Home" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale),
    openGraph: {
      title: t("metaTitle"),
      description: t("metaDescription"),
      images: [site.ogImage]
    }
  };
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryGrid />
      <FeaturedCollection />
      <StorySection />
      <MaterialBenefits />
      <ArtisanHighlight />
      <TrustBadges />
      <NewsletterSignup />
    </>
  );
}
