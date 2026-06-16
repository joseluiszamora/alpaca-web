import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Premium Alpaca Textiles from Bolivia",
  description:
    "Shop premium alpaca blankets, throws and accessories handcrafted in small batches by Bolivian artisans.",
  openGraph: {
    title: "Premium Alpaca Textiles from Bolivia",
    description: site.description,
    images: [site.ogImage]
  }
};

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
