# Recomendaciones de idioma para la web de productos de alpaca

Guía práctica para implementar un selector de idioma Español/Inglés en una web desarrollada con Next.js, pensada para vender mantas y productos de alpaca desde Bolivia hacia Estados Unidos, Europa y otros mercados internacionales.

---

## 1. Objetivo de la estrategia de idioma

La web debe permitir que el usuario navegue cómodamente en español o inglés, pero la estrategia no debe limitarse a traducir botones y textos. Para una tienda internacional, el idioma afecta:

- La experiencia del usuario.
- El posicionamiento SEO en Google.
- La confianza comercial.
- La percepción de marca.
- La conversión de visitantes en compradores.
- La claridad sobre precios, envíos, materiales y origen del producto.

La recomendación principal es implementar una arquitectura internacionalizada desde el inicio, aunque al principio solo existan dos idiomas: español e inglés.

---

## 2. Recomendación principal

Usar rutas por idioma:

```txt
/es
/en

/es/mantas
/en/blankets

/es/productos/manta-alpaca-premium
/en/products/premium-alpaca-blanket
```

La mejor estrategia para este proyecto es:

```txt
Framework: Next.js con App Router
Librería de internacionalización: next-intl
Idiomas iniciales: español e inglés
Idioma principal de origen: español
Idioma comercial internacional: inglés
Tipo de routing: sub-path routing
Prefijo de idioma: siempre visible
```

Ejemplo:

```txt
https://tudominio.com/es
https://tudominio.com/en
```

Esto es mejor que tener un simple selector que cambia textos en pantalla sin modificar la URL.

---

## 3. Por qué usar rutas separadas por idioma

No se recomienda manejar el idioma solo con un estado interno, localStorage o cookies, por ejemplo:

```txt
Malo para SEO:
tudominio.com/productos
```

con contenido que cambia internamente según el idioma.

Esto puede ser cómodo para desarrollo, pero es débil para una web comercial internacional porque Google y otros buscadores necesitan identificar claramente cada versión lingüística.

La estrategia recomendada es:

```txt
Bueno para SEO:
tudominio.com/es/productos
tudominio.com/en/products
```

Ventajas:

- Cada idioma tiene una URL propia.
- Google puede indexar cada versión correctamente.
- Se pueden configurar etiquetas `hreflang`.
- Los enlaces compartidos mantienen el idioma correcto.
- Las campañas de marketing pueden dirigir al idioma adecuado.
- El usuario entiende en qué versión está navegando.
- Es más escalable si luego agregas francés, alemán o italiano.

---

## 4. Estructura recomendada del proyecto

Estructura base sugerida:

```txt
src/
  app/
    [locale]/
      layout.tsx
      page.tsx
      productos/
        page.tsx
      mantas/
        page.tsx
      nosotros/
        page.tsx
      contacto/
        page.tsx

  components/
    LanguageSwitcher.tsx
    Header.tsx
    Footer.tsx

  i18n/
    routing.ts
    navigation.ts
    request.ts

  messages/
    es.json
    en.json
```

La carpeta `[locale]` permite que todo el sitio dependa del idioma seleccionado.

Ejemplo:

```txt
src/app/[locale]/page.tsx
```

renderiza:

```txt
/es
/en
```

---

## 5. Configuración recomendada con next-intl

### 5.1 Instalar dependencia

```bash
npm install next-intl
```

### 5.2 Configurar `next.config.ts`

```ts
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig = {};

export default withNextIntl(nextConfig);
```

### 5.3 Crear configuración de rutas

Archivo recomendado:

```txt
src/i18n/routing.ts
```

Contenido:

```ts
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "es",
  localePrefix: "always",
});
```

Recomendación:

```txt
localePrefix: 'always'
```

Esto genera URLs claras:

```txt
/es
/en
```

En una marca internacional, es preferible que ambos idiomas tengan prefijo. Evita ambigüedades y facilita el SEO.

---

## 6. Configurar middleware o proxy

En versiones modernas de Next.js, puede usarse `proxy.ts`. En versiones anteriores puede llamarse `middleware.ts`.

Archivo:

```txt
src/proxy.ts
```

Contenido:

```ts
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
```

Este archivo permite detectar y redirigir rutas según el idioma configurado.

---

## 7. Configurar navegación localizada

Archivo:

```txt
src/i18n/navigation.ts
```

Contenido:

```ts
import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
```

Usa este `Link` en vez del `Link` normal de Next.js cuando necesites respetar el idioma actual.

Ejemplo:

```tsx
import { Link } from "@/i18n/navigation";

export function Menu() {
  return (
    <nav>
      <Link href="/productos">Productos</Link>
      <Link href="/nosotros">Nosotros</Link>
      <Link href="/contacto">Contacto</Link>
    </nav>
  );
}
```

---

## 8. Cargar archivos de traducción

Archivo:

```txt
src/i18n/request.ts
```

Contenido:

```ts
import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
```

---

## 9. Archivos de traducción

### 9.1 Español

Archivo:

```txt
src/messages/es.json
```

Ejemplo:

```json
{
  "Navigation": {
    "home": "Inicio",
    "products": "Productos",
    "blankets": "Mantas",
    "about": "Nosotros",
    "contact": "Contacto"
  },
  "Home": {
    "title": "Mantas de alpaca hechas en Bolivia",
    "subtitle": "Textiles de lujo elaborados por artesanos bolivianos",
    "cta": "Ver colección"
  },
  "Product": {
    "material": "Material",
    "origin": "Origen",
    "shipping": "Envío internacional",
    "care": "Cuidados"
  },
  "Language": {
    "label": "Idioma",
    "es": "Español",
    "en": "Inglés"
  }
}
```

### 9.2 Inglés

Archivo:

```txt
src/messages/en.json
```

Ejemplo:

```json
{
  "Navigation": {
    "home": "Home",
    "products": "Products",
    "blankets": "Blankets",
    "about": "About",
    "contact": "Contact"
  },
  "Home": {
    "title": "Alpaca blankets made in Bolivia",
    "subtitle": "Luxury textiles handcrafted by Bolivian artisans",
    "cta": "View collection"
  },
  "Product": {
    "material": "Material",
    "origin": "Origin",
    "shipping": "International shipping",
    "care": "Care instructions"
  },
  "Language": {
    "label": "Language",
    "es": "Spanish",
    "en": "English"
  }
}
```

---

## 10. Layout principal por idioma

Archivo:

```txt
src/app/[locale]/layout.tsx
```

Contenido sugerido:

```tsx
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
```

El atributo:

```tsx
<html lang={locale}>
```

es importante para accesibilidad, SEO y navegadores.

---

## 11. Uso de traducciones en páginas

Archivo:

```txt
src/app/[locale]/page.tsx
```

Ejemplo:

```tsx
import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("Home");

  return (
    <main>
      <h1>{t("title")}</h1>
      <p>{t("subtitle")}</p>
      <button>{t("cta")}</button>
    </main>
  );
}
```

---

## 12. Selector de idioma recomendado

Archivo:

```txt
src/components/LanguageSwitcher.tsx
```

Contenido:

```tsx
"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <label>
      <span className="sr-only">Language</span>
      <select
        value={locale}
        onChange={(event) => {
          router.replace(pathname, { locale: event.target.value });
        }}
      >
        <option value="es">Español</option>
        <option value="en">English</option>
      </select>
    </label>
  );
}
```

Este selector mantiene al usuario en la misma sección del sitio, pero cambia el idioma.

Ejemplo:

```txt
/es/mantas  ->  /en/mantas
```

Más adelante, si se implementan slugs localizados, podría cambiar así:

```txt
/es/mantas  ->  /en/blankets
```

---

## 13. Ubicación visual del selector de idioma

Recomendación para escritorio:

```txt
Header superior derecho
```

Recomendación para móvil:

```txt
Dentro del menú hamburguesa y/o en la parte inferior del menú móvil
```

Texto recomendado:

```txt
ES | EN
```

O también:

```txt
Español | English
```

Para una tienda elegante, no conviene usar un selector demasiado grande. Puede ser discreto, pero visible.

---

## 14. Estrategia de contenido: no traducir literalmente

La traducción debe ser comercial, no literal.

Ejemplo débil:

```txt
Español:
Mantas de alpaca hechas por artesanos bolivianos

Inglés literal:
Alpaca blankets made by Bolivian artisans
```

Ejemplo más comercial:

```txt
Luxury alpaca blankets handcrafted in Bolivia
```

En inglés, el contenido debe resaltar valores importantes para compradores de Estados Unidos y Europa:

- Luxury
- Handmade
- Handcrafted
- Artisan-made
- Natural fiber
- Softness
- Warmth
- Heritage
- Small-batch production
- Andean tradition
- Ethical sourcing
- Timeless design
- Made in Bolivia

---

## 15. Tono recomendado por idioma

### Español

El español puede ser más cercano, cultural y explicativo.

Ejemplo:

```txt
Mantas de alpaca elaboradas por artesanos bolivianos, inspiradas en la tradición textil andina y pensadas para acompañarte por muchos años.
```

### Inglés

El inglés debe ser más aspiracional, elegante y orientado a valor internacional.

Ejemplo:

```txt
Luxury alpaca blankets handcrafted in Bolivia, designed to bring natural warmth, softness, and timeless Andean heritage into your home.
```

---

## 16. Glosario recomendado español-inglés

| Español              | Inglés recomendado                                     | Comentario                                      |
| -------------------- | ------------------------------------------------------ | ----------------------------------------------- |
| Manta                | Blanket / Throw                                        | `Throw` funciona bien para decoración de hogar. |
| Manta de alpaca      | Alpaca blanket                                         | Término directo y claro.                        |
| Chalina              | Scarf                                                  | Mejor que `shawl` si es angosta.                |
| Aguayo               | Aguayo textile / Andean textile                        | Mantener identidad cultural.                    |
| Artesanal            | Handcrafted / Artisan-made                             | Mejor que solo `handmade` para lujo.            |
| Hecho a mano         | Handmade / Handcrafted                                 | `Handcrafted` suena más premium.                |
| Lana de alpaca       | Alpaca wool / Alpaca fiber                             | `Fiber` puede sonar más técnico y fino.         |
| Fibra natural        | Natural fiber                                          | Muy útil para mercado internacional.            |
| Bolivia              | Bolivia                                                | Usar con orgullo como origen.                   |
| Andes                | Andes / Andean                                         | Agrega valor cultural.                          |
| Señora de pollera    | Traditional Bolivian women / Cholita-inspired heritage | Evitar traducciones literales confusas.         |
| Producto de lujo     | Luxury product                                         | Correcto para mercado premium.                  |
| Edición limitada     | Limited edition                                        | Útil si hay baja producción.                    |
| Comercio justo       | Fair trade                                             | Usar solo si se puede respaldar.                |
| Producción ética     | Ethical production / Ethically made                    | Usar solo si hay trazabilidad real.             |
| Cuidado del producto | Care instructions                                      | Más natural que `product care`.                 |
| Envío internacional  | International shipping                                 | Claro y directo.                                |
| Envío desde Bolivia  | Ships from Bolivia                                     | Comercialmente útil.                            |

---

## 17. Palabras recomendadas para la versión en inglés

Usar con frecuencia moderada:

```txt
Luxury
Handcrafted
Artisan-made
Natural alpaca fiber
Soft
Warm
Timeless
Andean heritage
Made in Bolivia
Small batch
Premium quality
```

Evitar abuso de palabras genéricas como:

```txt
Amazing
Best
Cheap
Super
Very nice
```

Para una marca premium, el inglés debe sonar sobrio y elegante.

---

## 18. Ejemplo de copy para página principal

### Español

```txt
Mantas de alpaca hechas en Bolivia

Textiles de lujo elaborados por artesanos bolivianos con fibra natural de alpaca, tradición andina y acabados pensados para durar.

Ver colección
```

### Inglés

```txt
Luxury alpaca blankets handcrafted in Bolivia

Premium alpaca textiles made by Bolivian artisans, blending natural softness, Andean heritage, and timeless warmth for your home.

View collection
```

---

## 19. Ejemplo de copy para producto

### Español

```txt
Manta premium de alpaca

Una manta suave, cálida y elegante, elaborada con fibra de alpaca por artesanos bolivianos. Su diseño combina tradición andina y una estética atemporal para espacios modernos.
```

### Inglés

```txt
Premium alpaca blanket

A soft, warm, and elegant alpaca blanket handcrafted by Bolivian artisans. Its design blends Andean heritage with a timeless aesthetic for modern interiors.
```

---

## 20. SEO por idioma

Cada página debe tener metadata independiente por idioma:

```txt
/es/mantas
Title: Mantas de alpaca hechas en Bolivia
Description: Descubre mantas premium de alpaca elaboradas por artesanos bolivianos con fibra natural y tradición andina.

/en/blankets
Title: Luxury alpaca blankets handmade in Bolivia
Description: Discover premium alpaca blankets handcrafted by Bolivian artisans with natural alpaca fiber and timeless Andean heritage.
```

No uses el mismo título traducido automáticamente. Adapta cada título al mercado.

---

## 21. Metadata recomendada en Next.js

Ejemplo:

```tsx
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `https://tudominio.com/${locale}`,
      languages: {
        es: "https://tudominio.com/es",
        en: "https://tudominio.com/en",
      },
    },
  };
}
```

---

## 22. Configuración de `hreflang`

Google recomienda usar URLs diferentes para cada idioma y agregar anotaciones `hreflang`.

Ejemplo conceptual:

```html
<link rel="alternate" hreflang="es" href="https://tudominio.com/es/mantas" />
<link rel="alternate" hreflang="en" href="https://tudominio.com/en/blankets" />
<link
  rel="alternate"
  hreflang="x-default"
  href="https://tudominio.com/es/mantas"
/>
```

Recomendación inicial:

```txt
x-default -> /es
```

Cuando la web esté más enfocada a ventas internacionales, podría considerarse:

```txt
x-default -> /en
```

La decisión depende de cuál sea el mercado principal de la campaña.

---

## 23. Sitemap por idioma

El sitemap debe incluir URLs en ambos idiomas.

Ejemplo:

```txt
https://tudominio.com/es
https://tudominio.com/en
https://tudominio.com/es/mantas
https://tudominio.com/en/blankets
https://tudominio.com/es/nosotros
https://tudominio.com/en/about
```

Idealmente, cada URL debe indicar sus alternativas por idioma.

---

## 24. Slugs localizados

Hay dos posibles estrategias.

### Opción A: slugs iguales

```txt
/es/mantas
/en/mantas
```

Ventajas:

- Más simple.
- Menos errores técnicos.
- Más rápido de implementar.

Desventajas:

- Menos natural para usuarios en inglés.
- SEO menos optimizado.

### Opción B: slugs traducidos

```txt
/es/mantas
/en/blankets

/es/nosotros
/en/about

/es/contacto
/en/contact
```

Ventajas:

- Mejor experiencia de usuario.
- Mejor para SEO internacional.
- Más profesional.

Desventajas:

- Requiere mapa de rutas traducidas.
- Mayor complejidad.

Recomendación:

```txt
Fase 1: usar slugs simples o parcialmente traducidos.
Fase 2: implementar slugs totalmente localizados.
```

---

## 25. Rutas recomendadas para la web

| Español       | Inglés       |
| ------------- | ------------ |
| /es           | /en          |
| /es/mantas    | /en/blankets |
| /es/chalinas  | /en/scarves  |
| /es/productos | /en/products |
| /es/nosotros  | /en/about    |
| /es/artesanos | /en/artisans |
| /es/origen    | /en/origin   |
| /es/cuidados  | /en/care     |
| /es/envios    | /en/shipping |
| /es/contacto  | /en/contact  |

---

## 26. Productos y variantes por idioma

Los datos técnicos del producto pueden guardarse en una base de datos, pero los campos comerciales deberían estar localizados.

Ejemplo de modelo conceptual:

```ts
type Product = {
  id: string;
  slug: {
    es: string;
    en: string;
  };
  name: {
    es: string;
    en: string;
  };
  description: {
    es: string;
    en: string;
  };
  material: {
    es: string;
    en: string;
  };
  careInstructions: {
    es: string;
    en: string;
  };
  priceUsd: number;
  images: string[];
};
```

Ejemplo:

```json
{
  "slug": {
    "es": "manta-premium-alpaca",
    "en": "premium-alpaca-blanket"
  },
  "name": {
    "es": "Manta premium de alpaca",
    "en": "Premium alpaca blanket"
  }
}
```

---

## 27. Idioma y moneda

Idioma y moneda no son lo mismo.

Para una web internacional:

```txt
Idioma: Español / Inglés
Moneda principal recomendada: USD
```

Aunque el usuario navegue en español, si el objetivo es vender al exterior, lo más práctico es mostrar precios en dólares.

Ejemplo:

```txt
USD 250
```

Opcionalmente, más adelante se puede agregar conversión estimada:

```txt
Approx. €230
```

Pero para el MVP, es mejor mantener USD.

---

## 28. Idioma y unidades de medida

Para Estados Unidos conviene mostrar pulgadas además de centímetros.

Ejemplo en español:

```txt
Medidas: 180 x 130 cm
```

Ejemplo en inglés:

```txt
Size: 71 x 51 in / 180 x 130 cm
```

Recomendación:

```txt
Español: centímetros primero.
Inglés: pulgadas primero, centímetros después.
```

---

## 29. Contenido clave que debe estar traducido

Prioridad alta:

- Página principal.
- Nombre de productos.
- Descripción de productos.
- Materiales.
- Medidas.
- Precio.
- Envíos.
- Políticas de devolución.
- Cuidado del producto.
- Preguntas frecuentes.
- Historia de la marca.
- Página de contacto.
- Mensajes del checkout.
- Emails transaccionales.

Prioridad media:

- Blog.
- Historias de artesanos.
- Contenido editorial.
- Guías de regalo.

Prioridad baja inicial:

- Artículos extensos.
- Contenido institucional secundario.

---

## 30. Emails y mensajes transaccionales

También deben respetar el idioma del usuario.

Ejemplos:

```txt
Confirmación de pedido
Order confirmation

Pedido enviado
Order shipped

Gracias por tu compra
Thank you for your purchase
```

Cuando un usuario compra desde `/en`, debería recibir emails en inglés.

Cuando compra desde `/es`, debería recibir emails en español.

Guardar el idioma preferido del cliente:

```ts
customer.preferredLocale = "en";
```

---

## 31. Checkout y confianza internacional

En inglés, el checkout debe ser muy claro en:

- Shipping from Bolivia.
- Estimated delivery time.
- Duties and taxes.
- Return policy.
- Secure payment.
- Product material.
- Care instructions.

Ejemplo en inglés:

```txt
Ships from Bolivia. International delivery times may vary depending on destination and customs processing.
```

Ejemplo en español:

```txt
Enviamos desde Bolivia. Los tiempos de entrega internacional pueden variar según el país de destino y los procesos de aduana.
```

---

## 32. Recomendaciones para evitar errores comunes

No hacer:

```txt
- Traducir todo literalmente.
- Mezclar español e inglés en la misma página.
- Usar solo banderas para representar idiomas.
- Cambiar idioma sin cambiar URL.
- Olvidar metadata por idioma.
- Olvidar hreflang.
- Usar textos automáticos sin revisión humana.
- Traducir nombres culturales de forma forzada.
```

Hacer:

```txt
- Usar URLs por idioma.
- Revisar manualmente el inglés comercial.
- Mantener glosario fijo.
- Definir tono de marca por idioma.
- Traducir SEO y no solo contenido visible.
- Mantener consistencia en botones y llamadas a la acción.
- Revisar medidas, moneda y tiempos de envío.
```

---

## 33. Sobre el uso de banderas

Evita usar únicamente banderas para representar idiomas.

Problema:

```txt
🇺🇸 puede representar Estados Unidos, pero el idioma es inglés.
🇪🇸 puede representar España, pero el idioma es español.
```

Para tu caso, es mejor:

```txt
ES | EN
```

O:

```txt
Español | English
```

Si se usan banderas, que sean decorativas y acompañadas de texto.

---

## 34. Accesibilidad del selector

El selector debe ser accesible para lectores de pantalla.

Recomendaciones:

- Usar texto visible o `aria-label`.
- No depender solo de íconos.
- Mantener buen contraste.
- Permitir navegación con teclado.
- No ocultarlo completamente en móvil.

Ejemplo:

```tsx
<select aria-label="Select language">
  <option value="es">Español</option>
  <option value="en">English</option>
</select>
```

---

## 35. Recomendación para detección automática

Puedes detectar el idioma del navegador, pero no debe imponerse de forma agresiva.

Mejor experiencia:

```txt
1. Usuario entra a tudominio.com
2. Se detecta idioma del navegador
3. Se redirige a /es o /en
4. Si el usuario cambia idioma manualmente, se respeta su elección
```

La elección manual del usuario debe tener prioridad sobre la detección automática.

---

## 36. Persistencia de idioma

Recomendación:

```txt
Fuente principal de verdad: URL
Persistencia secundaria: cookie
```

Ejemplo:

```txt
/en/products
```

significa que la página está en inglés, independientemente de la cookie.

La cookie solo ayuda cuando el usuario vuelve a entrar al dominio principal.

---

## 37. Flujo ideal de usuario

```txt
Usuario entra a tudominio.com
        ↓
Se detecta idioma o se usa idioma por defecto
        ↓
Redirección a /es o /en
        ↓
Usuario navega
        ↓
Usuario cambia idioma con selector
        ↓
Se mantiene en la misma página equivalente
        ↓
La preferencia queda guardada
```

Ejemplo:

```txt
Usuario está en /es/mantas
Cambia a inglés
Sistema lo lleva a /en/blankets
```

---

## 38. Checklist técnico de implementación

```txt
[ ] Instalar next-intl
[ ] Crear carpeta src/app/[locale]
[ ] Crear src/i18n/routing.ts
[ ] Crear src/i18n/navigation.ts
[ ] Crear src/i18n/request.ts
[ ] Crear src/proxy.ts o src/middleware.ts según versión
[ ] Crear src/messages/es.json
[ ] Crear src/messages/en.json
[ ] Envolver layout con NextIntlClientProvider
[ ] Agregar <html lang={locale}>
[ ] Crear selector de idioma
[ ] Reemplazar textos hardcodeados por useTranslations
[ ] Crear metadata por idioma
[ ] Configurar alternates/hreflang
[ ] Crear sitemap con URLs por idioma
[ ] Revisar SEO de home
[ ] Revisar SEO de productos
[ ] Revisar copy comercial en inglés
[ ] Probar navegación en móvil
[ ] Probar cambio de idioma en rutas internas
```

---

## 39. Checklist de contenido

```txt
[ ] Definir tono en español
[ ] Definir tono en inglés
[ ] Crear glosario oficial
[ ] Traducir navegación
[ ] Traducir home
[ ] Traducir página de productos
[ ] Traducir fichas de producto
[ ] Traducir página de envíos
[ ] Traducir políticas de devolución
[ ] Traducir página de cuidados
[ ] Traducir preguntas frecuentes
[ ] Traducir mensajes de error
[ ] Traducir botones y CTAs
[ ] Traducir emails de pedido
[ ] Revisar inglés con enfoque comercial premium
```

---

## 40. Recomendación para el MVP

Para la primera versión de la web, implementar:

```txt
1. /es y /en
2. Selector visible en el header
3. Traducciones en JSON con next-intl
4. Home traducida
5. Catálogo traducido
6. Ficha de producto traducida
7. Página de envíos traducida
8. Página de contacto traducida
9. Metadata por idioma
10. hreflang básico
```

No es necesario implementar desde el primer día:

```txt
- 5 idiomas.
- CMS multilingüe complejo.
- Conversión automática de moneda.
- Traducción automática en tiempo real.
- Blog bilingüe completo.
```

---

## 41. Recomendación para fases futuras

### Fase 1: MVP bilingüe

```txt
Español + Inglés
Rutas /es y /en
Contenido básico traducido manualmente
```

### Fase 2: SEO internacional

```txt
Slugs traducidos
Sitemap avanzado
Páginas de colección por mercado
Blog bilingüe
```

### Fase 3: Expansión internacional

```txt
Agregar francés, alemán o italiano si hay señales de mercado
Agregar precios regionales
Agregar páginas específicas para USA y Europa
```

Posibles rutas futuras:

```txt
/en-us
/en-eu
/fr
/de
/it
```

Pero no conviene empezar con demasiados idiomas si todavía no hay ventas validadas.

---

## 42. Recomendación final

La estrategia ideal para tu web es:

```txt
Usar Next.js App Router + next-intl + rutas /es y /en + traducción comercial manual + SEO por idioma.
```

La versión en inglés debe ser tratada como una versión comercial internacional, no como una traducción literal del español.

Para vender mantas de alpaca de alta calidad, el inglés debe comunicar:

```txt
Luxury
Natural alpaca fiber
Handcrafted in Bolivia
Andean heritage
Timeless warmth
Artisan-made quality
```

Esta estrategia te permitirá construir una web más profesional, preparada para SEO internacional y alineada con un producto premium de origen boliviano.

---

## 43. Fuentes de referencia

- Next.js — Internationalization: https://nextjs.org/docs/app/guides/internationalization
- Next.js — Metadata and OG images: https://nextjs.org/docs/app/getting-started/metadata-and-og-images
- next-intl — Routing setup: https://next-intl.dev/docs/routing/setup
- next-intl — Proxy / middleware: https://next-intl.dev/docs/routing/middleware
- next-intl — Metadata, server actions and route handlers: https://next-intl.dev/docs/environments/actions-metadata-route-handlers
- Google Search Central — Managing multi-regional and multilingual sites: https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites
