"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const locales: Locale[] = ["es", "en"];

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("Language");

  return (
    <div className={compact ? "flex gap-2" : "flex items-center gap-2"}>
      <span className="sr-only">{t("label")}</span>
      {locales.map((nextLocale, index) => (
        <span key={nextLocale} className="flex items-center gap-2">
          <button
            type="button"
            aria-label={`${t("label")}: ${t(nextLocale)}`}
            aria-current={locale === nextLocale ? "true" : undefined}
            className={
              locale === nextLocale
                ? "font-semibold text-clay"
                : "font-semibold text-brown/70 hover:text-brown"
            }
            onClick={() => router.replace(pathname, { locale: nextLocale })}
          >
            {t(nextLocale)}
          </button>
          {index === 0 ? <span className="text-brown/30">|</span> : null}
        </span>
      ))}
    </div>
  );
}
