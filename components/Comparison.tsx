"use client";
import type { ReactNode } from "react";
import { useLang } from "../context/LangContext";
import { Section, Head, Reveal, Arrow, type L } from "./ui";
import Link from "next/link";

const COPY = {
  eyebrow: { en: "Problem and solution", ar: "المشكلة والحل" } as L,
  heading: {
    en: "Traditional vs. automated reporting.",
    ar: "التقارير التقليدية مقابل الآلية.",
  } as L,
  accent: { en: "automated reporting.", ar: "الآلية." } as L,
  body: {
    en: "The bills are the same and so is the deadline. What changes is how much of the work you do by hand.",
    ar: "الفواتير نفسها والموعد النهائي نفسه. ما يتغير هو حجم العمل الذي تنجزه يدوياً.",
  } as L,
  trad: { en: "Traditional reporting", ar: "التقارير التقليدية" } as L,
  auto: { en: "Automated with URIMPACT", ar: "آلي مع URIMPACT" } as L,
  tradShort: { en: "Traditional", ar: "الطريقة التقليدية" } as L,
  autoShort: { en: "With URIMPACT", ar: "مع URIMPACT" } as L,
  ctaT: {
    en: "Still reporting from a spreadsheet?",
    ar: "ما زلت تعدّ تقاريرك من جدول بيانات؟",
  } as L,
  ctaB: {
    en: "In a 30-minute demo, we upload one of your bills and show you the report it feeds.",
    ar: "في عرض مدته 30 دقيقة نرفع إحدى فواتيرك ونريك التقرير الذي تغذّيه.",
  } as L,
  cta: { en: "Book a reporting demo", ar: "احجز عرض التقارير" } as L,
};
const P: Record<string, ReactNode> = {
  keyboard: (
    <>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8" />
    </>
  ),
  table: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M3 15h18M9 3v18" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  folder: (
    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </>
  ),
  scan: (
    <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M8 12h8" />
  ),
  calc: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" />
    </>
  ),
  bell: (
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0" />
  ),
  link: (
    <path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />
  ),
  check: (
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 14l2 2 4-4" />
  ),
};
const Ic = ({ n }: { n: string }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="flex-none"
  >
    {P[n]}
  </svg>
);
const ROWS: { a: string; at: L; ad: L; b: string; bt: L; bd: L }[] = [
  {
    a: "keyboard",
    at: { en: "Bills typed in by hand", ar: "فواتير تُكتب يدوياً" },
    ad: {
      en: "Someone copies figures from PDFs, receipts and emails into a spreadsheet.",
      ar: "يَنسخ شخص الأرقام من ملفات PDF والإيصالات والرسائل إلى جدول بيانات.",
    },
    b: "scan",
    bt: { en: "Bills read for you", ar: "فواتير تُقرأ نيابة عنك" },
    bd: {
      en: "Upload a PDF or a photo. The platform reads the numbers and you confirm them.",
      ar: "ارفع ملف PDF أو صورة. تقرأ المنصة الأرقام وتؤكدها أنت.",
    },
  },
  {
    a: "table",
    at: { en: "Formulas built cell by cell", ar: "معادلات تُبنى خلية خلية" },
    ad: {
      en: "Emission factors are looked up, pasted in and easy to get wrong.",
      ar: "تُبحث معاملات الانبعاث وتُلصق ويسهل الخطأ فيها.",
    },
    b: "calc",
    bt: { en: "Emissions calculated for you", ar: "انبعاثات تُحسب نيابة عنك" },
    bd: {
      en: "GHG Protocol methods and local grid factors, sorted into Scope 1, 2 and 3.",
      ar: "منهجيات GHG Protocol ومعاملات الشبكة المحلية، مصنّفة ضمن النطاقات 1 و2 و3.",
    },
  },
  {
    a: "clock",
    at: { en: "Gaps found at the audit", ar: "فجوات تُكتشف عند التدقيق" },
    ad: {
      en: "Missing data turns up late, when there is little time left to fix it.",
      ar: "تظهر البيانات الناقصة متأخرة حين يضيق الوقت للإصلاح.",
    },
    b: "bell",
    bt: { en: "Gaps flagged early", ar: "فجوات تُرصد مبكراً" },
    bd: {
      en: "If a category applies to you but has no data for the year, the platform tells you.",
      ar: "إن انطبقت عليك فئة بلا بيانات للسنة، تنبّهك المنصة.",
    },
  },
  {
    a: "folder",
    at: { en: "Sources lost in folders", ar: "مصادر ضائعة في المجلدات" },
    ad: {
      en: "Checking one figure means digging through old emails and shared drives.",
      ar: "التحقق من رقم واحد يعني البحث في رسائل قديمة ومجلدات مشتركة.",
    },
    b: "link",
    bt: { en: "A source behind every number", ar: "مصدر خلف كل رقم" },
    bd: {
      en: "Click any figure to see the bill, the emission factor and who entered it.",
      ar: "اضغط أي رقم لترى الفاتورة ومعامل الانبعاث ومن أدخله.",
    },
  },
  {
    a: "copy",
    at: { en: "A rewrite for each framework", ar: "إعادة كتابة لكل معيار" },
    ad: {
      en: "The same answers are reworked for GRI, then IFRS, then CDP.",
      ar: "تُعاد صياغة الإجابات نفسها لـ GRI ثم IFRS ثم CDP.",
    },
    b: "check",
    bt: {
      en: "Answer once, report to all of them",
      ar: "أجب مرة وارفع لجميعها",
    },
    bd: {
      en: "The same data feeds your GRI, IFRS S1/S2 and CDP reports.",
      ar: "البيانات نفسها تغذّي تقارير GRI وIFRS S1/S2 وCDP.",
    },
  },
];

// بالجوال: كل مقارنة كرت لحالها. من md وطالع: جدول بعمودين
const CELL = "px-5 py-6 md:flex md:gap-[26px] md:border-t md:px-9 md:py-8";
const TAG = "mb-3 block text-sm font-medium md:hidden";

// text-[#fff] بدل text-white لأنه الثيم الفاتح بـ globals.css بقلب text-white لغامق
export default function Comparison() {
  const { t } = useLang();
  return (
    <Section id="comparison" label={t(COPY.heading)}>
      <div className="mx-auto max-w-[1170px]">
        <Head
          eyebrow={t(COPY.eyebrow)}
          heading={t(COPY.heading)}
          accent={t(COPY.accent)}
          body={t(COPY.body)}
        />
        <Reveal>
          <div className="mt-10 flex flex-col gap-3 md:mt-14 md:block md:overflow-hidden md:rounded-3xl">
            <div className="hidden md:grid md:grid-cols-2">
              <div className="flex min-h-[104px] items-center gap-4 bg-white px-9">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[#F6F7ED] text-[#021C3D]/65"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </span>
                <h3 className="text-[28px] font-medium tracking-tight">
                  {t(COPY.trad)}
                </h3>
              </div>
              <div className="flex min-h-[104px] items-center gap-4 bg-[#00804D] px-9 text-[#fff]">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[#DBE64C] text-[#021C3D]"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <h3 className="text-[28px] font-medium tracking-tight">
                  {t(COPY.auto)}
                </h3>
              </div>
            </div>
            {ROWS.map((r, i) => (
              <div
                key={i}
                className="grid overflow-hidden rounded-3xl md:grid-cols-2 md:rounded-none"
              >
                <div className={`${CELL} border-[#021C3D]/10 bg-white`}>
                  <span className={`${TAG} text-[#021C3D]/65`}>
                    {t(COPY.tradShort)}
                  </span>
                  <div className="flex gap-4 md:contents">
                    <span className="mt-0.5 text-[#021C3D]/65">
                      <Ic n={r.a} />
                    </span>
                    <div>
                      <p className="text-xl font-medium leading-snug">
                        {t(r.at)}
                      </p>
                      <p className="mt-1.5 text-balance text-base leading-6 text-[#021C3D]/65 md:mt-2">
                        {t(r.ad)}
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className={`${CELL} border-[#fff]/15 bg-[#00804D] text-[#fff]`}
                >
                  <span className={`${TAG} text-[#DBE64C]`}>
                    {t(COPY.autoShort)}
                  </span>
                  <div className="flex gap-4 md:contents">
                    <span className="mt-0.5 text-[#DBE64C]">
                      <Ic n={r.b} />
                    </span>
                    <div>
                      <p className="text-xl font-medium leading-snug">
                        {t(r.bt)}
                      </p>
                      <p className="mt-1.5 text-balance text-base leading-6 text-[#fff]/90 md:mt-2">
                        {t(r.bd)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <div>
            <h3 className="text-[32px] font-medium leading-tight tracking-tight">
              {t(COPY.ctaT)}
            </h3>
            <p className="mt-2 text-base text-[#021C3D]/65">{t(COPY.ctaB)}</p>
          </div>
          <Link
            href="/demo"
            className="inline-flex h-[52px] items-center gap-3 rounded-full bg-[#1E4A8F] px-6 text-base font-semibold text-[#fff] transition-all hover:-translate-y-0.5 hover:bg-[#25579F]"
          >
            {t(COPY.cta)} <Arrow />
          </Link>
        </div>
      </div>
    </Section>
  );
}
