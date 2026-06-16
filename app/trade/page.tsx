import type { Metadata } from "next";
import { TradeApplicationForm } from "@/components/Forms";

export const metadata: Metadata = {
  title: "Wholesale and Trade",
  description:
    "Trade access for interior designers, boutique stores, hotels and corporate gifting buyers."
};

export default function TradePage() {
  return (
    <div className="bg-cream">
      <section className="container-page grid gap-10 py-16 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="eyebrow">Wholesale / Trade</p>
          <h1 className="serif-display mt-4 text-5xl font-semibold leading-tight text-brown md:text-6xl">
            Alpaca textiles for interiors, boutiques and considered gifting.
          </h1>
          <p className="mt-6 text-lg leading-8 text-charcoal/75">
            We support interior designers, boutique retailers, hotels and corporate gifting buyers
            with small-batch Bolivian alpaca collections.
          </p>
        </div>
        <div className="rounded-md border border-soft bg-ivory p-6 md:p-8">
          <h2 className="serif-display text-3xl font-semibold text-brown">Apply for Trade Access</h2>
          <p className="mt-3 leading-7 text-charcoal/75">
            Tell us about your project or store and the type of pieces you are sourcing.
          </p>
          <div className="mt-7">
            <TradeApplicationForm />
          </div>
        </div>
      </section>
    </div>
  );
}
