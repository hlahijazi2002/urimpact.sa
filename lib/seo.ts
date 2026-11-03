import { headers } from "next/headers";
import type { Metadata } from "next";

export const SITE = "https://urimpact.sa";
export type Locale = "en" | "ar";

export function getLocale(): Locale {
  return headers().get("x-locale") === "ar" ? "ar" : "en";
}

export function getPath(): string {
  const p = headers().get("x-pathname") || "/";
  return p.startsWith("/") ? p : `/${p}`;
}

export function urlFor(path: string, locale: Locale): string {
  const clean = path === "/" || path === "" ? "" : path.replace(/\/$/, "");
  return locale === "ar" ? `${SITE}/ar${clean}` : `${SITE}${clean}`;
}

export function localizedAlternates(path: string, locale: Locale) {
  return {
    canonical: urlFor(path, locale),
    languages: {
      "en-SA": urlFor(path, "en"),
      "ar-SA": urlFor(path, "ar"),
      "x-default": urlFor(path, "en"),
    },
  };
}

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "URIMPACT — ESG & Carbon Accounting Platform",
  type: "image/png",
};

type Copy = { title: string; description: string };

export function pageMetadata(
  path: string,
  copy: { en: Copy; ar: Copy }
): Metadata {
  const locale = getLocale();
  const c = copy[locale];
  const url = urlFor(path, locale);
  return {
    title: c.title,
    description: c.description,
    alternates: localizedAlternates(path, locale),
    openGraph: {
      type: "website",
      url,
      siteName: "URIMPACT",
      title: `${c.title} | URIMPACT`,
      description: c.description,
      locale: locale === "ar" ? "ar_SA" : "en_SA",
      alternateLocale: [locale === "ar" ? "en_SA" : "ar_SA"],
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${c.title} | URIMPACT`,
      description: c.description,
      images: [OG_IMAGE.url],
    },
  };
}
