import type { Metadata } from "next";
import { ContactForm } from "@/components/Forms";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Casa Alpaca Bolivia for product, shipping, care and trade questions."
};

export default function ContactPage() {
  return (
    <div className="bg-cream">
      <section className="container-page grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Contact</p>
          <h1 className="serif-display mt-4 text-5xl font-semibold leading-tight text-brown md:text-6xl">
            We are here for product, care and trade questions.
          </h1>
          <p className="mt-6 text-lg leading-8 text-charcoal/75">
            Send a note and we will help with materials, sizing, shipping expectations or sourcing.
          </p>
        </div>
        <div className="rounded-md border border-soft bg-ivory p-6 md:p-8">
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
