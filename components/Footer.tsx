import Link from "next/link";
import { site } from "@/data/site";

const groups = [
  {
    title: "Shop",
    links: ["Throws", "Blankets", "Scarves", "New Arrivals", "Best Sellers"]
  },
  {
    title: "About",
    links: ["Our Story", "Artisans", "Materials", "Bolivia"]
  },
  {
    title: "Help",
    links: ["Shipping", "Returns", "FAQ", "Contact"]
  },
  {
    title: "Trade",
    links: ["Wholesale", "Interior Designers", "Corporate Gifts"]
  }
];

function linkFor(label: string) {
  const slug = label.toLowerCase().replaceAll(" ", "-");
  if (["throws", "blankets", "scarves", "new-arrivals", "best-sellers"].includes(slug)) {
    return "/shop";
  }
  if (slug === "shipping" || slug === "returns") return "/shipping-returns";
  if (slug === "wholesale" || slug === "interior-designers" || slug === "corporate-gifts") {
    return "/trade";
  }
  if (slug === "bolivia") return "/our-story";
  if (slug === "materials") return "/materials/alpaca";
  return `/${slug}`;
}

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="container-page grid gap-12 py-14 lg:grid-cols-[1.25fr_2fr]">
        <div>
          <Link href="/" className="serif-display text-2xl font-semibold">
            {site.name}
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-cream/75">
            Premium alpaca textiles crafted in small batches by Bolivian makers for homes
            around the world.
          </p>
          <div className="mt-7 flex flex-wrap gap-4 text-sm text-cream/80">
            <a href="https://instagram.com" aria-label="Instagram">
              Instagram
            </a>
            <a href="https://pinterest.com" aria-label="Pinterest">
              Pinterest
            </a>
            <a href="https://tiktok.com" aria-label="TikTok">
              TikTok
            </a>
            <a href="https://facebook.com" aria-label="Facebook">
              Facebook
            </a>
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-sand">
                {group.title}
              </h2>
              <ul className="mt-4 grid gap-3 text-sm text-cream/75">
                {group.links.map((link) => (
                  <li key={link}>
                    <Link href={linkFor(link)} className="hover:text-cream">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="container-page flex flex-col gap-4 py-6 text-xs text-cream/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/accessibility">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
