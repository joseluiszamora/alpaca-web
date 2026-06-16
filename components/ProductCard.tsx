import Image from "next/image";
import type { Product } from "@/data/products";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { formatPrice } from "@/lib/utils";

export function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  return (
    <article className="group">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="image-frame relative aspect-[4/5] rounded-md">
          <Image
            src={product.images[0]}
            alt={`${product.name[locale]} in a warm interior setting`}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
          {product.tags[locale][0] ? (
            <span className="absolute left-3 top-3 rounded-sm bg-cream px-3 py-1 text-xs font-semibold text-brown">
              {product.tags[locale][0]}
            </span>
          ) : null}
        </div>
        <div className="mt-4">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-base font-semibold text-brown group-hover:text-clay">
              {product.name[locale]}
            </h3>
            <p className="text-sm font-semibold text-charcoal">{formatPrice(product.price)}</p>
          </div>
          <p className="mt-1 text-sm text-charcoal/70">{product.material[locale]}</p>
          <div className="mt-3 flex gap-2" aria-label={`${product.name[locale]} available colors`}>
            {product.colors[locale].slice(0, 4).map((color) => (
              <span
                key={color}
                className="h-4 w-4 rounded-full border border-brown/20 bg-sand"
                title={color}
              />
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}
