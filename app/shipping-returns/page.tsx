import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping and Returns",
  description:
    "International shipping, duties, returns and support information for Bolivian alpaca textiles."
};

export default function ShippingReturnsPage() {
  return (
    <div className="bg-cream">
      <section className="container-page py-16">
        <p className="eyebrow">Help</p>
        <h1 className="serif-display mt-4 text-5xl font-semibold text-brown md:text-6xl">
          Shipping & Returns
        </h1>
      </section>
      <section className="container-page grid gap-5 pb-20 md:grid-cols-2">
        {[
          ["Worldwide shipping", "Most pieces ship from Bolivia or a fulfillment partner with tracking. Delivery estimates vary by destination."],
          ["Duties and taxes", "International orders may be subject to local duties, taxes or import fees set by the destination country."],
          ["Returns", "Unused pieces may be eligible for return within the stated return window once a real checkout policy is connected."],
          ["Support", "For order questions, care advice or trade requests, contact our support team before shipping a return."]
        ].map(([title, body]) => (
          <article key={title} className="rounded-md border border-soft bg-ivory p-7">
            <h2 className="text-xl font-semibold text-brown">{title}</h2>
            <p className="mt-3 leading-7 text-charcoal/75">{body}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
