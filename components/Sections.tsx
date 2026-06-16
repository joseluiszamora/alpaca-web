import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { ProductCard } from "@/components/ProductCard";
import { categories, products } from "@/data/products";

export function HeroSection() {
  return (
    <section className="bg-cream">
      <div className="grid min-h-[calc(100vh-96px)] lg:grid-cols-[0.92fr_1.08fr]">
        <div className="container-page flex py-12 lg:w-auto lg:max-w-none lg:items-center lg:pl-[max(28px,calc((100vw-1180px)/2))] lg:pr-14">
          <div className="max-w-xl fade-in">
            <p className="eyebrow">Natural warmth. Andean craft. Made to last.</p>
            <h1 className="serif-display mt-5 text-5xl font-semibold leading-[1.02] text-brown sm:text-6xl lg:text-7xl">
              Alpaca textiles, woven in the Bolivian Andes.
            </h1>
            <p className="mt-6 text-lg leading-8 text-charcoal/75">
              Premium blankets and throws handcrafted by Bolivian artisans using one of the
              world&apos;s softest natural fibers.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/shop">Shop Alpaca Throws</Button>
              <Button href="/our-story" variant="secondary">
                Our Story
              </Button>
            </div>
          </div>
        </div>
        <div className="relative min-h-[54vh] lg:min-h-full">
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85"
            alt="Premium alpaca throw styled in a warm home interior"
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brown/25 to-transparent" />
        </div>
      </div>
    </section>
  );
}

export function CategoryGrid() {
  return (
    <section className="section-pad bg-cream">
      <div className="container-page">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Shop by category</p>
            <h2 className="serif-display mt-3 text-4xl font-semibold text-brown md:text-5xl">
              Quiet luxury for every layer.
            </h2>
          </div>
          <p className="max-w-md leading-7 text-charcoal/70">
            Our alpaca pieces are made slowly, in limited batches, using soft natural fibers and
            traditional weaving techniques.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link key={category.name} href={category.href} className="group">
              <div className="image-frame aspect-[4/5] rounded-md">
                <Image
                  src={category.image}
                  alt={`${category.name} alpaca textile category`}
                  width={700}
                  height={875}
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-brown group-hover:text-clay">
                {category.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-charcoal/70">{category.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturedCollection() {
  return (
    <section className="section-pad bg-ivory">
      <div className="container-page">
        <div className="mb-10 text-center">
          <p className="eyebrow">Featured collection</p>
          <h2 className="serif-display mt-3 text-4xl font-semibold text-brown md:text-5xl">
            Made slowly. Made to be kept.
          </h2>
        </div>
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function StorySection() {
  return (
    <section className="section-pad bg-cream">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="relative grid grid-cols-2 gap-4">
          <div className="image-frame aspect-[4/5] rounded-md">
            <Image
              src="https://images.unsplash.com/photo-1598928636135-d146006ff4be?auto=format&fit=crop&w=1000&q=85"
              alt="Close textile texture with natural fiber detail"
              width={700}
              height={875}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="image-frame mt-12 aspect-[4/5] rounded-md">
            <Image
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85"
              alt="Warm mountain landscape evoking the Bolivian Andes"
              width={700}
              height={875}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div>
          <p className="eyebrow">From Bolivia</p>
          <h2 className="serif-display mt-3 text-4xl font-semibold leading-tight text-brown md:text-5xl">
            From the highlands of Bolivia to homes around the world.
          </h2>
          <p className="mt-6 leading-8 text-charcoal/75">
            Our textiles begin in the Andes, where alpaca fiber has been treasured for
            generations. Each piece is woven in small batches by skilled artisans, preserving
            traditional techniques while creating timeless pieces for modern homes.
          </p>
          <Button href="/artisans" className="mt-8">
            Meet the Artisans
          </Button>
        </div>
      </div>
    </section>
  );
}

export function MaterialBenefits() {
  const benefits = [
    "Naturally soft",
    "Lightweight yet warm",
    "Durable",
    "Breathable",
    "Hypoallergenic feel",
    "Luxurious natural fiber"
  ];

  return (
    <section className="section-pad bg-brown text-cream">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow text-sand">Why alpaca?</p>
          <h2 className="serif-display mt-3 text-4xl font-semibold md:text-5xl">
            Softness with substance.
          </h2>
          <p className="mt-5 leading-8 text-cream/75">
            Alpaca is prized for its natural warmth, airy hand feel and refined texture. It
            creates pieces that feel generous without becoming heavy.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <div key={benefit} className="rounded-md border border-cream/15 p-6">
              <h3 className="text-lg font-semibold">{benefit}</h3>
              <p className="mt-3 text-sm leading-6 text-cream/70">
                A natural quality that helps every textile feel elevated, useful and made for
                years of quiet comfort.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ArtisanHighlight() {
  const facts = [
    ["Region", "Bolivian Andes"],
    ["Coordinates", "16° 30' S / 68° 09' W"],
    ["Artisans", "Small workshop partners"],
    ["Technique", "Traditional weaving"],
    ["Time", "2-10 days per piece"],
    ["Material", "Natural alpaca fiber"]
  ];

  return (
    <section className="section-pad bg-ivory">
      <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow">Origin</p>
          <h2 className="serif-display mt-3 text-4xl font-semibold text-brown md:text-5xl">
            Woven by skilled hands, shaped by place.
          </h2>
          <p className="mt-6 leading-8 text-charcoal/75">
            Woven by skilled artisans in small batches, each piece carries the warmth, patience
            and texture of the Andes.
          </p>
          <Button href="/our-story" variant="secondary" className="mt-8">
            Explore the Origin
          </Button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {facts.map(([label, value]) => (
            <div key={label} className="rounded-md border border-soft bg-cream p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-clay">{label}</p>
              <p className="mt-2 text-lg font-semibold text-brown">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
