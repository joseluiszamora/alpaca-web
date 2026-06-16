import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Shop Alpaca Throws, Blankets and Scarves",
  description:
    "Browse premium alpaca throws, bed blankets, scarves and limited editions handcrafted in Bolivia."
};

const filters = ["Product type", "Material", "Color", "Size", "Price", "Availability", "Collection", "Artisan group"];
const sorts = ["Featured", "Best Sellers", "Newest", "Price Low to High", "Price High to Low"];

export default function ShopPage() {
  return (
    <div className="bg-cream">
      <section className="border-b border-soft py-14">
        <div className="container-page">
          <p className="eyebrow">Shop</p>
          <h1 className="serif-display mt-3 max-w-3xl text-5xl font-semibold leading-tight text-brown md:text-6xl">
            Alpaca pieces for thoughtful homes.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-charcoal/75">
            Premium throws, blankets and accessories woven in small batches by Bolivian makers.
          </p>
        </div>
      </section>

      <section className="container-page grid gap-8 py-10 lg:grid-cols-[260px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-md border border-soft bg-ivory p-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-brown">Filters</h2>
            <div className="mt-5 grid gap-3">
              {filters.map((filter) => (
                <button
                  key={filter}
                  className="flex min-h-11 items-center justify-between rounded-md border border-soft bg-cream px-4 text-left text-sm font-semibold text-charcoal"
                >
                  {filter}
                  <span aria-hidden="true">+</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div>
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-charcoal/70">{products.length} pieces</p>
            <label className="flex items-center gap-3 text-sm font-semibold text-brown">
              Sort
              <select className="min-h-11 rounded-md border border-soft bg-cream px-3 text-charcoal">
                {sorts.map((sort) => (
                  <option key={sort}>{sort}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
