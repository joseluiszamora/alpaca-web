import type { Product } from "@/data/products";
import type { Locale } from "@/i18n/routing";

type DetailLabels = {
  measurements: string;
  materials: string;
  origin: string;
  timeToMake: string;
  care: string;
  weight: string;
  shipping: string;
};

export function ProductDetailsAccordion({
  product,
  locale,
  labels
}: {
  product: Product;
  locale: Locale;
  labels: DetailLabels;
}) {
  const details = [
    [labels.measurements, product.measurements[locale]],
    [labels.materials, product.composition[locale]],
    [labels.origin, `${product.originRegion[locale]}, ${product.originCountry[locale]}`],
    [labels.timeToMake, product.timeToMake[locale]],
    [labels.care, product.careInstructions[locale].join(" ")],
    [labels.weight, product.weight[locale]],
    [labels.shipping, product.shippingInfo[locale]]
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
