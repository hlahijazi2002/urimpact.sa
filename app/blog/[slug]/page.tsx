"use client";
import { notFound } from "next/navigation";
import { useLang } from "../../../context/LangContext";
import { useParams } from "next/navigation";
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

export default function BlogPostPage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const params = useParams();
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) notFound();

  const relatedPosts = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main
      className="min-h-screen bg-[#050D0A] pt-32 pb-20"
      dir={isAr ? "rtl" : "ltr"}
    >
      <div className="container-main max-w-3xl">
        <span className="text-xs text-white/30">{post.date}</span>
        <h1 className="text-4xl font-black text-white mt-3 mb-6 leading-tight">
          {isAr ? post.title.ar : post.title.en}
        </h1>
        <p className="text-white/60 text-lg leading-relaxed border-b border-white/10 pb-8 mb-10">
          {isAr ? post.description.ar : post.description.en}
        </p>

        {/* Quick Answer — GEO */}
        {post.quickAnswer && (
          <div className="mb-10 p-5 rounded-xl border border-[#00E5A0]/20 bg-[#00E5A0]/5">
            <p className="text-[#050D0A] dark:text-white/80 text-sm leading-relaxed">
              {isAr ? post.quickAnswer.ar : post.quickAnswer.en}
            </p>
          </div>
        )}
        <div className="space-y-10">
          {post.sections.map((section, i) => (
            <div key={i}>
              <h2 className="text-2xl font-bold text-[#00E5A0] mb-4">
                {isAr ? section.heading.ar : section.heading.en}
              </h2>
              <p className="text-white/70 leading-relaxed text-base">
                {isAr ? section.body.ar : section.body.en}
              </p>
            </div>
          ))}
        </div>

        {/* FAQ */}
        {post.faq && (
          <div className="mt-16 pt-10 border-t border-white/10">
            <h3 className="text-xl font-bold text-white mb-6">
              {isAr ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
            </h3>
            <div className="space-y-4">
              {post.faq.map((item, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl border border-white/10 bg-white/3"
                >
                  <h4 className="text-white font-semibold text-sm mb-2">
                    {isAr ? item.question.ar : item.question.en}
                  </h4>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {isAr ? item.answer.ar : item.answer.en}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Articles */}
        <div className="mt-16 pt-10 border-t border-white/10">
          <h3 className="text-xl font-bold text-white mb-6">
            {isAr ? "مقالات ذات صلة" : "Related Articles"}
          </h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {relatedPosts.map((rp) => (
              <a
                key={rp.slug}
                href={`/${isAr ? "ar/" : ""}blog/${rp.slug}`}
                className="p-4 rounded-xl border border-white/10 bg-white/3 hover:border-[#00E5A0]/30 transition-all"
              >
                <h4 className="text-sm font-semibold text-white leading-snug">
                  {isAr ? rp.title.ar : rp.title.en}
                </h4>
              </a>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 p-8 rounded-2xl bg-gradient-to-r from-[#00E5A0]/10 to-[#00C2FF]/10 border border-[#00E5A0]/20 text-center">
          <p className="text-white/70 mb-4">
            {isAr
              ? "جاهزين تبسّطوا رحلة الاستدامة عندكم؟"
              : "Ready to simplify your sustainability journey?"}
          </p>
          <a
            href="/demo"
            className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-[#00E5A0] to-[#00C2FF] text-[#050D0A] font-semibold text-sm hover:shadow-[0_0_24px_rgba(0,229,160,0.4)] transition-all"
          >
            {isAr ? "اطلب عرض توضيحي" : "Request a Demo"}
          </a>
        </div>
      </div>
    </main>
  );
}
