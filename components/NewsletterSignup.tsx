import { useTranslations } from "next-intl";
import { Button } from "@/components/Button";

export function NewsletterSignup() {
  const t = useTranslations("Newsletter");

  return (
    <section className="bg-brown py-16 text-cream">
      <div className="container-page grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-center">
        <div>
          <p className="eyebrow text-sand">{t("eyebrow")}</p>
          <h2 className="serif-display mt-3 text-4xl font-semibold">{t("title")}</h2>
          <p className="mt-4 max-w-lg leading-7 text-cream/75">
            {t("body")}
          </p>
        </div>
        <form className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <label className="sr-only" htmlFor="newsletter-email">
            {t("email")}
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder={t("email")}
            className="min-h-12 rounded-md border border-cream/20 bg-cream px-4 text-charcoal"
          />
          <Button type="submit" variant="light">
            {t("button")}
          </Button>
        </form>
      </div>
    </section>
  );
}
