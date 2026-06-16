import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about alpaca materials, care, shipping and trade orders."
};

const faqs = [
  ["Where are the textiles made?", "Our catalog is designed around Bolivian production and small workshop partnerships."],
  ["Is every piece handmade?", "The site uses careful language around process. Individual product pages should reflect the verified production method for each item."],
  ["How should I care for alpaca?", "Dry cleaning is recommended for most premium alpaca textiles. Gentle airing and careful storage help preserve softness."],
  ["Do you ship internationally?", "Yes, the store is structured for worldwide shipping, with final rates and duties handled in a later checkout integration."],
  ["Can I order wholesale?", "Yes. Interior designers, boutiques, hotels and gifting buyers can apply through the Trade page."]
];

export default function FAQPage() {
  return (
    <div className="bg-cream">
      <section className="container-page py-16">
        <p className="eyebrow">FAQ</p>
        <h1 className="serif-display mt-4 text-5xl font-semibold text-brown md:text-6xl">
          Questions before you choose a piece.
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
