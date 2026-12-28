"use client";
import Image from "next/image";
import { useLang } from "../context/LangContext";
import { Section, Head, Reveal, MONO, type L } from "./ui";

// الصور لازم تكون بمجلد /public: inside-solar.jpg و inside-forest.jpg
const COPY = {
  eyebrow: { en: "What's inside", ar: "ماذا بالداخل" } as L,
  heading: {
    en: "One place for every number your report needs.",
    ar: "مكان واحد لكل رقم يحتاجه تقريرك.",
  } as L,
  accent: { en: "your report needs.", ar: "يحتاجه تقريرك." } as L,
  body: {
    en: "Six parts that share the same data. Enter a bill once, and it shows up in your footprint, your supplier view, your reduction plan and your reports.",
    ar: "ست أجزاء تشترك في البيانات نفسها. أدخل الفاتورة مرة واحدة فتظهر في بصمتك وموردينك وخطتك وتقاريرك.",
  } as L,
};

type Cell = {
  label?: L;
  title?: L;
  desc?: L;
  bg: string;
  img?: string;
  glass?: { k: L; v: L };
  wide?: boolean;
  standards?: boolean;
};

// text-[#fff] بدل text-white لأنه الثيم الفاتح بـ globals.css بقلب text-white لغامق
const CELLS: Cell[] = [
  {
    label: { en: "Emissions", ar: "الانبعاثات" },
    title: {
      en: "Scope 1, 2 and 3 in one ledger.",
      ar: "النطاقات 1 و2 و3 في دفتر واحد.",
    },
    desc: {
      en: "Fuel, electricity, cooling, travel and purchased goods. Every entry is tied to a site, a month and the document it came from.",
      ar: "الوقود والكهرباء والتبريد والسفر والمشتريات. كل إدخال مرتبط بموقع وشهر والمستند الذي جاء منه.",
    },
    bg: "bg-white text-[#00361F]",
  },
  {
    bg: "bg-[#3A6EA5] text-[#fff]",
    img: "/inside-solar.jpeg",
    glass: {
      k: { en: "Site view", ar: "عرض المواقع" },
      v: { en: "Every facility on one map", ar: "كل منشأة على خريطة واحدة" },
    },
  },
  {
    label: { en: "Supply chain", ar: "سلسلة التوريد" },
    title: {
      en: "Find the few suppliers behind most of your footprint.",
      ar: "اعثر على الموردين القلائل خلف معظم بصمتك.",
    },
    desc: {
      en: "Rank suppliers by emissions, flag the risky ones, and track the fixes you agree with them.",
      ar: "رتّب الموردين حسب الانبعاثات، وحدّد الخطِرين، وتابع الإصلاحات المتفق عليها معهم.",
    },
    bg: "bg-[#E0F1EB] text-[#00361F]",
  },
  {
    label: { en: "Reduction plan", ar: "خطة الخفض" },
    title: {
      en: "A target year, a yearly pace, a price tag.",
      ar: "سنة مستهدفة، ووتيرة سنوية، وتكلفة.",
    },
    desc: {
      en: "See how much to cut each year, which actions get you there, and when each one pays for itself.",
      ar: "اعرف كم تخفض كل سنة، وأي الإجراءات توصلك، ومتى يسترد كل منها كلفته.",
    },
    bg: "bg-[#00361F] text-[#fff]",
  },
  {
    label: { en: "Nature-based", ar: "حلول طبيعية" },
    title: {
      en: "Trees for what you can't cut yet.",
      ar: "أشجار لما لا تستطيع خفضه بعد.",
    },
    bg: "bg-[#0B3D2E] text-[#fff]",
    img: "/inside-forest.jpeg",
    glass: {
      k: { en: "Checked by satellite", ar: "موثّق بالأقمار الصناعية" },
      v: { en: "Every tree, mapped", ar: "كل شجرة على الخريطة" },
    },
  },
  {
    label: { en: "ESG reports", ar: "تقارير ESG" },
    title: {
      en: "Answer once. Report to every framework.",
      ar: "أجب مرة، وارفع التقرير لكل معيار.",
    },
    desc: {
      en: "Guided forms for GRI, IFRS S1/S2 and CDP. Attach evidence and see what's left to do.",
      ar: "نماذج موجّهة لـ GRI وIFRS S1/S2 وCDP. أرفق الأدلة وشاهد ما تبقى.",
    },
    bg: "bg-[#AED6C6] text-[#00361F]",
  },
  {
    label: { en: "Standards", ar: "المعايير" },
    title: {
      en: "Built on the methods auditors already use.",
      ar: "مبني على المنهجيات التي يعتمدها المدققون.",
    },
    desc: {
      en: "GHG Protocol · ISO 14064 · GRI · IFRS S1/S2 · CDP · TCFD · SASB · CSRD · UN SDGs",
      ar: "GHG Protocol · ISO 14064 · GRI · IFRS S1/S2 · CDP · TCFD · SASB · CSRD · UN SDGs",
    },
    bg: "bg-[#00804D] text-[#fff]",
    wide: true,
    standards: true,
  },
];

const LABEL = `${MONO} !text-xs`;
const TITLE = "text-[28px] font-medium leading-[1.12] tracking-tight";

export default function Inside() {
  const { t } = useLang();
  return (
    <Section id="platform" label={t(COPY.heading)}>
      <Head
        eyebrow={t(COPY.eyebrow)}
        heading={t(COPY.heading)}
        accent={t(COPY.accent)}
        body={t(COPY.body)}
      />
      <Reveal>
        <ul className="mt-10 grid overflow-hidden rounded-[28px] border border-[#DDE3D5] sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
          {CELLS.map((c, i) => (
            <li
              key={i}
              className={`relative flex flex-col overflow-hidden ${c.img ? (c.label ? "min-h-[320px] p-4" : "min-h-[240px] p-4 sm:min-h-[320px]") : "p-6 sm:min-h-[320px] sm:p-7"} ${c.bg} ${c.wide ? "sm:col-span-2" : ""}`}
            >
              {c.img && (
                <>
                  <Image
                    src={c.img}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"
                  />
                </>
              )}
              <div className="relative flex flex-1 flex-col">
                {c.img && c.label && (
                  <div className="px-3 pt-3">
                    <span className={LABEL}>{t(c.label)}</span>
                    {c.title && (
                      <h3 className={`mt-3 ${TITLE}`}>{t(c.title)}</h3>
                    )}
                  </div>
                )}
                {!c.img && c.label && (
                  <>
                    <span className={`opacity-80 ${LABEL}`}>{t(c.label)}</span>
                    <div className="mt-auto pt-12 sm:pt-10">
                      {c.title && (
                        <h3 className={`max-w-[17ch] ${TITLE}`}>
                          {t(c.title)}
                        </h3>
                      )}
                      {c.desc && (
                        <p
                          className={`mt-4 text-[15px] leading-normal sm:mt-3 ${c.standards ? "max-w-[21rem]" : "opacity-90"}`}
                        >
                          {t(c.desc)}
                        </p>
                      )}
                    </div>
                  </>
                )}
                {c.glass && (
                  <div className="mt-auto rounded-2xl bg-white/15 p-4 ring-1 ring-white/30 backdrop-blur-md">
                    <span className={LABEL}>{t(c.glass.k)}</span>
                    <p className="mt-1 text-[22px] font-medium leading-snug">
                      {t(c.glass.v)}
                    </p>
                  </div>
                )}
              </div>
              {c.standards && (
                <Image
                  src="/standards-rings.svg"
                  alt=""
                  width={192}
                  height={192}
                  className="pointer-events-none mt-6 h-40 w-40 self-center sm:absolute sm:end-8 sm:top-1/2 sm:mt-0 sm:h-48 sm:w-48 sm:-translate-y-1/2"
                />
              )}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
