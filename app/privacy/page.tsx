import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy information for Casa Alpaca Bolivia."
};

export default function PrivacyPage() {
  return (
    <section className="container-page bg-cream py-16">
      <p className="eyebrow">Legal</p>
      <h1 className="serif-display mt-4 text-5xl font-semibold text-brown">Privacy Policy</h1>
      <p className="mt-6 max-w-3xl leading-8 text-charcoal/75">
        This page is prepared as a placeholder for the store privacy policy. Before launch, connect
        it to the final checkout, analytics, email and customer support tools used by the business.
      </p>
    </section>
  );
}
