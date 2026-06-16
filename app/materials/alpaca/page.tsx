import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Alpaca Materials Guide",
  description:
    "Learn why alpaca fiber is soft, warm, breathable and suited for premium home textiles."
};

export default function MaterialsPage() {
  const sections = [
    ["What is alpaca?", "Alpaca is a natural animal fiber prized for its soft hand feel, warmth and refined drape."],
    ["Baby alpaca vs alpaca", "Baby alpaca refers to a finer grade of fiber, not necessarily the age of the animal. It is valued for softness and lightness."],
    ["Warmth and breathability", "Alpaca helps hold warmth while remaining lighter than many dense wool textiles."],
    ["Durability", "With thoughtful care, alpaca pieces can remain beautiful for years of regular use."],
    ["Care guide", "Dry clean when possible, air between uses, avoid high heat and store folded in breathable materials."],
    ["Compared with wool or cashmere", "Alpaca offers a smooth feel and warm performance, sitting naturally in the world of premium fibers."]
  ];

  return (
    <div className="bg-cream">
      <section className="container-page py-16">
        <p className="eyebrow">Materials</p>
        <h1 className="serif-display mt-4 max-w-4xl text-5xl font-semibold leading-tight text-brown md:text-6xl">
          Why alpaca feels soft, warm and quietly luxurious.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-charcoal/75">
          Material education helps every piece make sense: in the hand, in the home and in the price.
        </p>
      </section>
      <section className="container-page grid gap-5 pb-20 md:grid-cols-2">
        {sections.map(([title, body]) => (
          <article key={title} className="rounded-md border border-soft bg-ivory p-7">
            <h2 className="serif-display text-3xl font-semibold text-brown">{title}</h2>
            <p className="mt-4 leading-7 text-charcoal/75">{body}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
