import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Artisans",
  description:
    "Meet the Bolivian makers and small workshops behind our alpaca textiles."
};

export default function ArtisansPage() {
  const stats = [
    ["Region", "Bolivian Andes"],
    ["Production", "Small batches"],
    ["Partnership", "Direct workshop relationships"],
    ["Approach", "Responsible sourcing"]
  ];

  return (
    <div className="bg-cream">
      <section className="container-page py-16">
        <p className="eyebrow">Artisans</p>
        <h1 className="serif-display mt-4 max-w-4xl text-5xl font-semibold leading-tight text-brown md:text-6xl">
          Behind every piece is a skilled hand, a patient process and a tradition carried forward.
        </h1>
      </section>

      <section className="container-page grid gap-8 pb-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="image-frame relative min-h-[460px] rounded-md">
          <Image
            src="https://images.unsplash.com/photo-1598928636135-d146006ff4be?auto=format&fit=crop&w=1600&q=85"
            alt="Close-up of woven natural textile fibers"
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="grid gap-4">
          {stats.map(([label, value]) => (
            <div key={label} className="rounded-md border border-soft bg-ivory p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-clay">{label}</p>
              <p className="mt-2 text-xl font-semibold text-brown">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ivory py-16">
        <div className="container-page grid gap-8 md:grid-cols-3">
          {[
            ["Made in small batches", "Each run is planned with practical quantities and steady attention to finish."],
            ["Skilled Bolivian makers", "We center the people and workshops that understand fiber, tension, finishing and detail."],
            ["Responsible language", "We describe our sourcing carefully and avoid unverified certification claims."]
          ].map(([title, body]) => (
            <article key={title}>
              <h2 className="text-xl font-semibold text-brown">{title}</h2>
              <p className="mt-3 leading-7 text-charcoal/75">{body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
