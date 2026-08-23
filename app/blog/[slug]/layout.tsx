import { post as post1 } from "../../../content/blog/esg-reporting-saudi-arabia";
import { post as post2 } from "../../../content/blog/ghg-emissions-tracking-saudi-arabia";
import { post as post3 } from "../../../content/blog/net-zero-planning-saudi-arabia";
import { post as post4 } from "../../../content/blog/ifrs-s1-s2-saudi-arabia";
import { post as post5 } from "../../../content/blog/esg-software-middle-east";
import { post as post6 } from "../../../content/blog/carbon-footprint-measurement-saudi-arabia";

const posts = [post1, post2, post3, post4, post5, post6];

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
<<<<<<< HEAD
    title: post.title.en,
    description: post.description.en,
    alternates: {
      canonical: url,
=======
    title: post.title.en, 
    description: post.description.en,
    alternates: {
      canonical: url, 
>>>>>>> 48be3ef248e8ec8e3efcee2c5bc3b19f8c4c9b82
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
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
