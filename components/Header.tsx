"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { navigation, site } from "@/data/site";
import { Link as LocaleLink } from "@/i18n/navigation";

export function Header() {
  const [open, setOpen] = useState(false);
  const t = useTranslations("Navigation");

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-soft/80 bg-cream/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-soft text-brown lg:hidden"
          aria-label={t("openMenu")}
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <span className="block h-4 w-5 border-y-2 border-current" aria-hidden="true" />
        </button>

        <LocaleLink href="/" className="serif-display text-xl font-semibold tracking-wide text-brown">
          {site.name}
        </LocaleLink>

        <nav className="hidden items-center gap-7 text-sm font-medium text-charcoal lg:flex">
          {navigation.map((item) => (
            <LocaleLink key={item.href} href={item.href} className="transition hover:text-clay">
              {t(item.key)}
            </LocaleLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 text-sm font-semibold text-brown">
          <div className="hidden px-2 md:block">
            <LanguageSwitcher />
          </div>
          <LocaleLink className="hidden rounded-md px-3 py-2 transition hover:bg-ivory md:inline-flex" href="/shop">
            {t("search")}
          </LocaleLink>
          <LocaleLink className="rounded-md px-3 py-2 transition hover:bg-ivory" href="/shop">
            {t("cart")}
          </LocaleLink>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 bg-brown/35 lg:hidden" role="dialog" aria-modal="true">
          <div className="h-full w-[min(88vw,360px)] bg-cream p-5 shadow-soft">
            <div className="mb-8 flex items-center justify-between">
              <LocaleLink
                href="/"
                className="serif-display text-xl font-semibold text-brown"
                onClick={() => setOpen(false)}
              >
                {site.name}
              </LocaleLink>
              <button
                className="h-11 rounded-md border border-soft px-4 text-sm font-semibold text-brown"
                onClick={() => setOpen(false)}
              >
                {t("close")}
              </button>
            </div>
            <nav className="grid gap-1">
              {navigation.map((item) => (
                <LocaleLink
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-2 py-4 text-lg text-charcoal hover:bg-ivory"
                  onClick={() => setOpen(false)}
                >
                  {t(item.key)}
                </LocaleLink>
              ))}
            </nav>
            <div className="mt-8 border-t border-soft pt-6 text-sm">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
