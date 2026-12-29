"use client";
import Link from "next/link";
import { useLang } from "../context/LangContext";
import { Section, Head, Reveal, MONO, type L } from "./ui";

// الباقات والأسعار قرار تجاري: راجعي المحتوى مع المدير قبل النشر
const COPY = {
  eyebrow: { en: "Plans", ar: "الباقات" } as L,
  heading: {
    en: "Start small. Add more when you're ready.",
    ar: "ابدأ صغيراً. وأضف عندما تكون جاهزاً.",
  } as L,
  accent: {
    en: "Add more when you're ready.",
    ar: "وأضف عندما تكون جاهزاً.",
  } as L,
  body: {
    en: "Begin with your own sites and energy. Add suppliers, reporting and planning as your programme grows. Your data carries over each time.",
    ar: "ابدأ بمواقعك وطاقتك. أضف الموردين والتقارير والتخطيط مع نمو برنامجك. وتنتقل بياناتك معك في كل مرة.",
  } as L,
  sar: { en: "SAR", ar: "ر.س" } as L,
  enquire: { en: "Enquire", ar: "استفسر" } as L,
};

const PLANS: {
  name: L;
  scope: L;
  price: string;
  billing: L;
  yearly: L;
  desc: L;
  features: L[];
  hi?: boolean;
}[] = [
  {
    name: { en: "Essentials", ar: "الأساسية" },
    scope: { en: "Scope 1 + 2", ar: "النطاق 1 + 2" },
    price: "750",
    billing: { en: "per month, billed annually", ar: "شهرياً، تُدفع سنوياً" },
    yearly: { en: "SAR 9,000 a year", ar: "9,000 ر.س سنوياً" },
    desc: {
      en: "For small and medium companies measuring their own sites.",
      ar: "للشركات الصغيرة والمتوسطة التي تقيس انبعاثات مواقعها.",
    },
    features: [
      { en: "Fuel, refrigerants and fleet", ar: "الوقود والمبردات والأسطول" },
      { en: "Purchased electricity", ar: "الكهرباء المشتراة" },
      { en: "Monthly and quarterly charts", ar: "رسوم شهرية وربع سنوية" },
      { en: "Exports and reports", ar: "تصدير وتقارير" },
      { en: "Up to 5 users", ar: "حتى 5 مستخدمين" },
    ],
  },
  {
    hi: true,
    name: { en: "Professional", ar: "الاحترافية" },
    scope: { en: "Scope 1 + 2 + 3", ar: "النطاق 1 + 2 + 3" },
    price: "2,500",
    billing: { en: "per month, billed annually", ar: "شهرياً، تُدفع سنوياً" },
    yearly: { en: "SAR 30,000 a year", ar: "30,000 ر.س سنوياً" },
    desc: {
      en: "Adds your supply chain and bill reading.",
      ar: "تضيف سلسلة التوريد وقراءة الفواتير.",
    },
    features: [
      { en: "All 15 Scope 3 categories", ar: "فئات النطاق 3 الخمس عشرة كلها" },
      { en: "Supplier data requests", ar: "طلب البيانات من الموردين" },
      { en: "GCC emission factors", ar: "معاملات انبعاث خليجية" },
      { en: "Reads bills and invoices for you", ar: "تقرأ الفواتير نيابة عنك" },
      { en: "GHG Protocol reports", ar: "تقارير GHG Protocol" },
      { en: "Up to 15 users", ar: "حتى 15 مستخدماً" },
    ],
  },
  {
    name: { en: "Enterprise", ar: "المؤسسات" },
    scope: {
      en: "Scope 1-3 + Business ROI",
      ar: "النطاق 1-3 + العائد",
    },
    price: "9,500",
    billing: { en: "per month, annual only", ar: "شهرياً، باشتراك سنوي فقط" },
    yearly: { en: "SAR 114,000 a year", ar: "114,000 ر.س سنوياً" },
    desc: {
      en: "Adds the business case: what each cut costs, and what it saves.",
      ar: "تضيف دراسة الجدوى: تكلفة كل خفض وما يوفّره.",
    },
    features: [
      {
        en: "Abatement cost, savings and payback",
        ar: "تكلفة الخفض والوفر ومدة الاسترداد",
      },
      {
        en: "Multiple entities and integrations",
        ar: "كيانات متعددة وتكاملات",
      },
      { en: "Your own success manager", ar: "مدير نجاح مخصص لك" },
      { en: "GRI and IFRS S1/S2 reports", ar: "تقارير GRI وIFRS S1/S2" },
      {
        en: "Gap checks and benchmarks",
        ar: "فحص الفجوات والمقارنات المرجعية",
      },
      { en: "Unlimited users", ar: "مستخدمون غير محدودين" },
    ],
  },
];

export default function Plans() {
  const { t } = useLang();
  return (
    <Section id="plans" label={t(COPY.heading)}>
      <div className="mx-auto max-w-[1170px]">
        <Head
          eyebrow={t(COPY.eyebrow)}
          heading={t(COPY.heading)}
          accent={t(COPY.accent)}
          body={t(COPY.body)}
        />
        <ul className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-3">
          {PLANS.map((p, i) => {
            const line = p.hi ? "border-[#fff]/10" : "border-[#021C3D]/10";
            const muted = p.hi ? "text-[#fff]/75" : "text-[#021C3D]/65";
            return (
              <Reveal key={i} delay={i * 0.08} className="h-full">
                {/* الهوفر: يرتفع شوي ويصير البوردر أخضر */}
                <li
                  className={`flex h-full list-none flex-col rounded-3xl border p-8 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-2.5 hover:border-[#00804D] hover:shadow-[0_24px_48px_-20px_rgba(2,28,61,0.3)] motion-reduce:hover:translate-y-0 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:content-start md:max-lg:gap-x-12 ${p.hi ? "border-[#021C3D] bg-[#021C3D] text-[#fff]" : "border-[#DDE3D5] bg-white text-[#021C3D]"}`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 md:max-lg:col-start-1">
                    <h3 className="text-[28px] font-medium leading-tight tracking-tight">
                      {t(p.name)}
                    </h3>
                    <span
                      className={`font-mono text-[13px] ${p.hi ? "text-[#DBE64C]" : "text-[#00804D]"}`}
                    >
                      {t(p.scope)}
                    </span>
                  </div>

                  <p className="mt-9 flex items-baseline gap-3 md:max-lg:col-start-1">
                    <span className="text-[22px] font-medium">
                      {t(COPY.sar)}
                    </span>
                    <span className="text-[72px] font-medium leading-none tracking-[-0.04em]">
                      {p.price}
                    </span>
                  </p>
                  <p className="mt-4 text-[15px] font-semibold md:max-lg:col-start-1">
                    {t(p.billing)}
                  </p>
                  <p className={`text-[15px] md:max-lg:col-start-1 ${muted}`}>
                    {t(p.yearly)}
                  </p>
                  <p
                    className={`mt-6 min-h-12 text-base leading-normal md:max-lg:col-start-1 ${muted}`}
                  >
                    {t(p.desc)}
                  </p>

                  <ul
                    className={`mt-8 border-t md:max-lg:col-start-2 md:max-lg:row-start-1 md:max-lg:row-span-6 md:max-lg:mt-0 md:max-lg:self-start md:max-lg:border-t-0 ${line}`}
                  >
                    {p.features.map((f, j) => (
                      <li
                        key={j}
                        className={`flex items-center gap-5 border-b py-2.5 text-[15px] ${line}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 flex-none rounded-full ${p.hi ? "bg-[#DBE64C]" : "bg-[#78C264]"}`}
                        />
                        {t(f)}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-8 md:max-lg:col-start-1 md:max-lg:mt-0">
                    <Link
                      href="/demo"
                      className={`flex h-[52px] items-center justify-center rounded-full text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00804D] ${p.hi ? "bg-[#DBE64C] text-[#021C3D] hover:bg-[#E6F060]" : "text-[#021C3D] ring-1 ring-[#021C3D]/25 hover:bg-[#021C3D]/5"}`}
                    >
                      {t(COPY.enquire)}
                    </Link>
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
