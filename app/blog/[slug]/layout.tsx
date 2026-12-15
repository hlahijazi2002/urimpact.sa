import { post as post1 } from "../../../content/blog/esg-reporting-saudi-arabia";
import { post as post2 } from "../../../content/blog/ghg-emissions-tracking-saudi-arabia";
import { post as post3 } from "../../../content/blog/net-zero-planning-saudi-arabia";
import { post as post4 } from "../../../content/blog/ifrs-s1-s2-saudi-arabia";
import { post as post5 } from "../../../content/blog/esg-software-middle-east";
import { post as post6 } from "../../../content/blog/carbon-footprint-measurement-saudi-arabia";
import { post as post7 } from "../../../content/blog/ai-tools-esg-reporting-middle-east";

import type { Metadata } from "next";
import { SITE, OG_IMAGE, getLocale, urlFor, localizedAlternates } from "@/lib/seo";

type BlogPost = {
  slug: string;
  title: { en: string; ar: string };
  date: string;
  description: { en: string; ar: string };
  sections: {
    heading: { en: string; ar: string };
    body: { en: string; ar: string };
  }[];
  faq?: {
    question: { en: string; ar: string };
    answer: { en: string; ar: string };
  }[];
  quickAnswer?: { en: string; ar: string };
};

const posts: BlogPost[] = [post1, post2, post3, post4, post5, post6, post7];

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return {};

  const locale = getLocale();
  const path = `/blog/${post.slug}`;
  const url = urlFor(path, locale);
  const title = post.title[locale];
  const description = post.description[locale];

  return {
    title,
    description,
    alternates: localizedAlternates(path, locale),
    openGraph: {
      type: "article",
      url,
      siteName: "URIMPACT",
      title,
      description,
      locale: locale === "ar" ? "ar_SA" : "en_SA",
      alternateLocale: [locale === "ar" ? "en_SA" : "ar_SA"],
      publishedTime: post.date,
      modifiedTime: post.date,
      authors: ["URIMPACT"],
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export default function BlogPostLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { slug: string };
}) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return <>{children}</>;

  const locale = getLocale();
  const isAr = locale === "ar";
  const url = urlFor(`/blog/${post.slug}`, locale);
  const inLanguage = isAr ? "ar-SA" : "en-SA";

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: post.title[locale],
    description: post.description[locale],
    image: [`${SITE}${OG_IMAGE.url}`],
    datePublished: post.date,
    dateModified: post.date,
    inLanguage,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "URIMPACT",
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "URIMPACT",
      logo: { "@type": "ImageObject", url: `${SITE}/logo.png` },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: isAr ? "الرئيسية" : "Home",
        item: urlFor("/", locale),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: isAr ? "المدونة" : "Blog",
        item: urlFor("/blog", locale),
      },
      { "@type": "ListItem", position: 3, name: post.title[locale], item: url },
    ],
  };

  const faqSchema = post.faq
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage,
        mainEntity: post.faq.map((item) => ({
          "@type": "Question",
          name: item.question[locale],
          acceptedAnswer: { "@type": "Answer", text: item.answer[locale] },
        })),
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {children}
    </>
  );
}
