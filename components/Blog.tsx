"use client";
import Link from "next/link";
import { useLang } from "../context/LangContext";
import { Section, Head, Reveal, Arrow, type L } from "./ui";

const COPY = {
  eyebrow: { en: "Blog", ar: "المدونة" } as L,
  heading: {
    en: "Read up before you report.",
    ar: "اقرأ قبل أن تُعدّ تقريرك.",
  } as L,
  accent: { en: "before you report.", ar: "قبل أن تُعدّ تقريرك." } as L,
  read: { en: "Read article", ar: "اقرأ المقال" } as L,
  foot: {
    en: "ESG and sustainability resources for enterprises in Saudi Arabia.",
    ar: "موارد ESG والاستدامة للمؤسسات في السعودية.",
  } as L,
  all: { en: "See all articles", ar: "كل المقالات" } as L,
};

const POSTS: { slug: string; date: string; t: L; d: L }[] = [
  {
    slug: "best-ai-tools-esg-reporting-middle-east",
    date: "2026-09-13",
    t: {
      en: "Best AI Tools for ESG Reporting in the Middle East (2026 Guide)",
      ar: "أفضل أدوات الذكاء الاصطناعي لتقارير ESG في الشرق الأوسط (دليل 2026)",
    },
    d: {
      en: "A practical guide to evaluating AI-powered ESG reporting tools for Saudi and Middle East enterprises — what to look for, common pitfalls, and how automation changes GHG accounting and compliance.",
      ar: "دليل عملي لتقييم أدوات تقارير ESG المدعومة بالذكاء الاصطناعي: ما يجب البحث عنه، والأخطاء الشائعة، وكيف تغيّر الأتمتة محاسبة الانبعاثات والامتثال.",
    },
  },
  {
    slug: "esg-software-middle-east-enterprises",
    date: "2026-07-26",
    t: {
      en: "ESG Software for Middle East Enterprises: What to Look For in 2026",
      ar: "برمجيات ESG لمؤسسات الشرق الأوسط: ما الذي تبحث عنه في 2026",
    },
    d: {
      en: "A guide to selecting the right ESG software for enterprises in Saudi Arabia and the Middle East, covering key features, integration capabilities, and regional considerations.",
      ar: "دليل لاختيار برمجيات ESG المناسبة للمؤسسات في السعودية والشرق الأوسط، يغطي الميزات والتكامل والاعتبارات الإقليمية.",
    },
  },
  {
    slug: "ifrs-s1-s2-saudi-arabia",
    date: "2026-07-25",
    t: {
      en: "IFRS S1 and S2: What Saudi Companies Need to Know",
      ar: "معيارا IFRS S1 وS2: ما تحتاج الشركات السعودية معرفته",
    },
    d: {
      en: "A practical guide to the new IFRS sustainability disclosure standards and what they mean for enterprises operating in Saudi Arabia.",
      ar: "دليل عملي لمعايير IFRS الجديدة للإفصاح عن الاستدامة وما تعنيه للمؤسسات العاملة في السعودية.",
    },
  },
  {
    slug: "net-zero-planning-saudi-arabia",
    date: "2026-07-24",
    t: {
      en: "Net Zero Planning in Saudi Arabia: How Enterprises Can Get Started",
      ar: "التخطيط للحياد الصفري في السعودية: كيف تبدأ المؤسسات",
    },
    d: {
      en: "A practical guide for Saudi enterprises on building a credible Net Zero roadmap aligned with Vision 2030 and international climate commitments.",
      ar: "دليل عملي لبناء خارطة طريق موثوقة للحياد الصفري متوافقة مع رؤية 2030 والالتزامات المناخية الدولية.",
    },
  },
  {
    slug: "esg-reporting-saudi-arabia",
    date: "2026-07-22",
    t: {
      en: "ESG Reporting in Saudi Arabia: What Enterprises Need to Know in 2026",
      ar: "تقارير ESG في السعودية: ما تحتاج المؤسسات معرفته في 2026",
    },
    d: {
      en: "A complete guide to ESG reporting requirements for enterprises in Saudi Arabia, aligned with Vision 2030, GRI, and IFRS S1/S2.",
      ar: "دليل شامل لمتطلبات تقارير ESG للمؤسسات في السعودية، متوافق مع رؤية 2030 وGRI وIFRS S1/S2.",
    },
  },
  {
    slug: "ghg-emissions-tracking-saudi-arabia",
    date: "2026-07-22",
    t: {
      en: "GHG Emissions Tracking: A Complete Guide for Saudi Enterprises in 2026",
      ar: "تتبّع انبعاثات غازات الدفيئة: دليل كامل للمؤسسات السعودية في 2026",
    },
    d: {
      en: "Learn how Saudi enterprises can accurately track Scope 1, 2, and 3 GHG emissions using globally recognized methodologies aligned with the GHG Protocol and Vision 2030.",
      ar: "تعرّف كيف تتتبع المؤسسات السعودية انبعاثات النطاقات 1 و2 و3 بدقة وفق GHG Protocol ورؤية 2030.",
    },
  },
  {
    slug: "carbon-footprint-measurement-saudi-businesses",
    date: "2026-07-22",
    t: {
      en: "Carbon Footprint Measurement for Saudi Businesses: A Practical Guide for 2026",
      ar: "قياس البصمة الكربونية للأعمال السعودية: دليل عملي لـ 2026",
    },
    d: {
      en: "Learn how Saudi businesses can accurately measure their carbon footprint across all emission scopes, using globally recognized methodologies aligned with the GHG Protocol and Vision 2030 sustainability goals.",
      ar: "تعرّف كيف تقيس الأعمال السعودية بصمتها الكربونية عبر كل النطاقات بمنهجيات معتمدة عالمياً.",
    },
  },
];

export default function Blog() {
  const { lang, t } = useLang();
  const isAr = lang === "ar";
  const href = (s: string) => `${isAr ? "/ar" : ""}/blog/${s}`;
  const date = (d: string) =>
    new Date(d).toLocaleDateString(isAr ? "ar-u-ca-gregory" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });
  const [top, ...rest] = POSTS;

  return (
    <Section id="blog" label={t(COPY.heading)}>
      <div className="mx-auto max-w-[1170px]">
        <Head
          eyebrow={t(COPY.eyebrow)}
          heading={t(COPY.heading)}
          accent={t(COPY.accent)}
        />
        <Reveal>
          <Link
            href={href(top.slug)}
            className="group -mx-2 mt-10 grid gap-5 rounded-3xl bg-[#1F4A90] p-6 text-[#fff] sm:mx-0 sm:gap-8 sm:p-7 md:mt-14 md:p-11 lg:grid-cols-[1.3fr_1fr] lg:gap-10"
          >
            <div>
              <p className="text-sm text-[#fff]/80">{date(top.date)}</p>
              <h3 className="mt-4 text-[29px] font-medium leading-[1.08] tracking-[-0.02em] sm:mt-5 sm:max-w-[480px] sm:text-3xl md:text-[44px] rtl:leading-[1.4] rtl:tracking-normal">
                {t(top.t)}
              </h3>
            </div>
            <div>
              <p className="text-base leading-[1.55] text-[#fff]/80 sm:text-lg md:text-xl">
                {t(top.d)}
              </p>
              <span className="mt-5 inline-flex items-center gap-2.5 text-[15px] font-medium text-[#DBE64C] sm:mt-6">
                {t(COPY.read)}{" "}
                <span className="inline-flex transition-transform duration-300 group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 rtl:group-hover:-translate-x-1.5">
                  <Arrow />
                </span>
              </span>
            </div>
          </Link>
        </Reveal>
        <ul className="-mx-2 mt-4 grid gap-4 sm:mx-0 md:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.08} className="h-full">
              <li className="h-full list-none">
                <Link
                  href={href(p.slug)}
                  className="group flex h-full flex-col rounded-3xl bg-white p-6 text-[#021C3D] transition-shadow hover:shadow-[0_20px_40px_-24px_rgba(2,28,61,0.35)] sm:p-7 md:min-h-[322px]"
                >
                  <p className="text-sm text-[#021C3D]/65">{date(p.date)}</p>
                  <h3 className="mt-3 text-2xl font-medium leading-[1.18] tracking-tight md:max-w-[310px] md:text-balance">
                    {t(p.t)}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.55] text-[#021C3D]/65">
                    {t(p.d)}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2.5 pt-6 text-[15px] font-medium text-[#00804D]">
                    {t(COPY.read)}{" "}
                    <span className="inline-flex transition-transform duration-300 group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 rtl:group-hover:-translate-x-1.5">
                      <Arrow />
                    </span>
                  </span>
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
        <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p className="text-lg text-[#021C3D]/65 sm:text-xl">{t(COPY.foot)}</p>
          <Link
            href={isAr ? "/ar/blog" : "/blog"}
            className="group inline-flex h-[52px] w-full items-center justify-center gap-3 rounded-full px-6 text-base font-medium text-[#1F4A90] ring-1 ring-[#1F4A90]/35 transition-colors hover:bg-[#1F4A90]/5 sm:w-auto"
          >
            {t(COPY.all)}{" "}
            <span className="inline-flex transition-transform duration-300 group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 rtl:group-hover:-translate-x-1.5">
              <Arrow />
            </span>
          </Link>
        </div>
      </div>
    </Section>
  );
}
