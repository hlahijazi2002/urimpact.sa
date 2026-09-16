import { post as post1 } from "../../../content/blog/esg-reporting-saudi-arabia";
import { post as post2 } from "../../../content/blog/ghg-emissions-tracking-saudi-arabia";
import { post as post3 } from "../../../content/blog/net-zero-planning-saudi-arabia";
import { post as post4 } from "../../../content/blog/ifrs-s1-s2-saudi-arabia";
import { post as post5 } from "../../../content/blog/esg-software-middle-east";
import { post as post6 } from "../../../content/blog/carbon-footprint-measurement-saudi-arabia";
import { post as post7 } from "../../../content/blog/ai-tools-esg-reporting-middle-east";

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

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return {};

  const url = `https://urimpact.sa/blog/${post.slug}`;
  const urlAr = `https://urimpact.sa/ar/blog/${post.slug}`;

  return {
    title: post.title.en,
    description: post.description.en,
    alternates: {
      canonical: url,
      languages: {
        "en-SA": url,
        "ar-SA": urlAr,
      },
    },
    openGraph: {
      title: post.title.en,
      description: post.description.en,
      url: url,
      type: "article",
      publishedTime: post.date,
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

  const url = `https://urimpact.sa/blog/${post.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: post.title.en,
    description: post.description.en,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "en-SA",
    url: url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Organization",
      "@id": "https://urimpact.sa/#organization",
      name: "URIMPACT",
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://urimpact.sa/#organization",
      name: "URIMPACT",
      logo: {
        "@type": "ImageObject",
        url: "https://urimpact.sa/logo.png",
      },
    },
  };

  const faqSchema = post.faq
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faq.map((item) => ({
          "@type": "Question",
          name: item.question.en,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer.en,
          },
        })),
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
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
