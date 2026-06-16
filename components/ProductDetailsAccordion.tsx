import type { Product } from "@/data/products";

export function ProductDetailsAccordion({ product }: { product: Product }) {
  const details = [
    ["Measurements", product.measurements],
    ["Materials", product.composition],
    ["Origin", `${product.originRegion}, ${product.originCountry}`],
    ["Time to Make", product.timeToMake],
    ["Care", product.careInstructions.join(" ")],
    ["Weight", product.weight],
    ["Shipping", product.shippingInfo]
  ];

  return (
    <div className="divide-y divide-soft rounded-md border border-soft bg-cream">
      {details.map(([title, value], index) => (
        <details key={title} open={index < 2} className="group">
          <summary className="flex cursor-pointer items-center justify-between px-5 py-4 text-sm font-semibold text-brown">
            {title}
            <span className="text-xl leading-none text-clay group-open:rotate-45">+</span>
          </summary>
          <p className="px-5 pb-5 text-sm leading-7 text-charcoal/75">{value}</p>
        </details>
      ))}
    </div>
  );
}
