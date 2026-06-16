"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navigation, site } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-soft/80 bg-cream/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-soft text-brown lg:hidden"
          aria-label="Open navigation menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <span className="block h-4 w-5 border-y-2 border-current" aria-hidden="true" />
        </button>

        <Link href="/" className="serif-display text-xl font-semibold tracking-wide text-brown">
          {site.name}
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-charcoal lg:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-clay">
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 text-sm font-semibold text-brown">
          <Link className="hidden rounded-md px-3 py-2 transition hover:bg-ivory md:inline-flex" href="/shop">
            Search
          </Link>
          <Link className="rounded-md px-3 py-2 transition hover:bg-ivory" href="/shop">
            Cart
          </Link>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 bg-brown/35 lg:hidden" role="dialog" aria-modal="true">
          <div className="h-full w-[min(88vw,360px)] bg-cream p-5 shadow-soft">
            <div className="mb-8 flex items-center justify-between">
              <Link
                href="/"
                className="serif-display text-xl font-semibold text-brown"
                onClick={() => setOpen(false)}
              >
                {site.name}
              </Link>
              <button
                className="h-11 rounded-md border border-soft px-4 text-sm font-semibold text-brown"
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>
            <nav className="grid gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-2 py-4 text-lg text-charcoal hover:bg-ivory"
                  onClick={() => setOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
