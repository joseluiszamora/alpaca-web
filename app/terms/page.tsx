import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms and conditions for Casa Alpaca Bolivia."
};

export default function TermsPage() {
  return (
    <section className="container-page bg-cream py-16">
      <p className="eyebrow">Legal</p>
      <h1 className="serif-display mt-4 text-5xl font-semibold text-brown">Terms</h1>
      <p className="mt-6 max-w-3xl leading-8 text-charcoal/75">
        This page is prepared as a placeholder for final store terms. Add verified policies for
        orders, payments, taxes, duties, returns, product availability and trade accounts before
        accepting live payments.
      </p>
    </section>
  );
}
