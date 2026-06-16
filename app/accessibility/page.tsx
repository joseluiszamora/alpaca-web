import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Accessibility statement for Casa Alpaca Bolivia."
};

export default function AccessibilityPage() {
  return (
    <section className="container-page bg-cream py-16">
      <p className="eyebrow">Legal</p>
      <h1 className="serif-display mt-4 text-5xl font-semibold text-brown">Accessibility</h1>
      <p className="mt-6 max-w-3xl leading-8 text-charcoal/75">
        We aim for semantic structure, readable contrast, keyboard access and clear form labels.
        This statement should be reviewed before launch alongside an accessibility audit.
      </p>
    </section>
  );
}
