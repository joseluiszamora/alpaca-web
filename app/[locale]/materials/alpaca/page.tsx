import type { Metadata } from "next";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { localizedAlternates } from "@/lib/seo";

type PageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pages.materials" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/materials/alpaca")
  };
}

export default function MaterialsPage() {
  const t = useTranslations("Pages.materials");
  const locale = useLocale() as Locale;
  const sections =
    locale === "es"
      ? [
          ["¿Qué es la alpaca?", "La alpaca es una fibra natural apreciada por su tacto suave, calidez y caída refinada."],
          ["Baby alpaca vs alpaca", "Baby alpaca se refiere a un grado más fino de fibra, no necesariamente a la edad del animal. Se valora por su suavidad y ligereza."],
          ["Calidez y respirabilidad", "La alpaca ayuda a conservar calor mientras se siente más ligera que muchos textiles densos de lana."],
          ["Durabilidad", "Con cuidado adecuado, las piezas de alpaca pueden mantenerse hermosas durante años de uso regular."],
          ["Guía de cuidado", "Lavar en seco cuando sea posible, airear entre usos, evitar calor alto y guardar doblada en materiales transpirables."],
          ["Comparada con lana o cashmere", "La alpaca ofrece tacto suave y desempeño cálido, con un lugar natural dentro de las fibras premium."]
        ]
      : [
          ["What is alpaca?", "Alpaca is a natural animal fiber prized for its soft hand feel, warmth and refined drape."],
          ["Baby alpaca vs alpaca", "Baby alpaca refers to a finer grade of fiber, not necessarily the age of the animal. It is valued for softness and lightness."],
          ["Warmth and breathability", "Alpaca helps hold warmth while remaining lighter than many dense wool textiles."],
          ["Durability", "With thoughtful care, alpaca pieces can remain beautiful for years of regular use."],
          ["Care guide", "Dry clean when possible, air between uses, avoid high heat and store folded in breathable materials."],
          ["Compared with wool or cashmere", "Alpaca offers a smooth feel and warm performance, sitting naturally in the world of premium fibers."]
        ];

  return (
    <div className="bg-cream">
      <section className="container-page py-16">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h1 className="serif-display mt-4 max-w-4xl text-5xl font-semibold leading-tight text-brown md:text-6xl">
          {t("title")}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-charcoal/75">
          {t("body")}
        </p>
      </section>
      <section className="container-page grid gap-5 pb-20 md:grid-cols-2">
        {sections.map(([title, body]) => (
          <article key={title} className="rounded-md border border-soft bg-ivory p-7">
            <h2 className="serif-display text-3xl font-semibold text-brown">{title}</h2>
            <p className="mt-4 leading-7 text-charcoal/75">{body}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
