"use client";
import Image from "next/image";
import { useLang } from "../context/LangContext";
import { content } from "../data/content";
import { Section, Head, Reveal, MONO, type L } from "./ui";

const COPY = {
  eyebrow: { en: "Who it's for", ar: "لمن هي" } as L,
  heading: {
    en: "Made for how Saudi companies actually report.",
    ar: "صُمّمت لكيفية تقرير الشركات السعودية فعلاً.",
  } as L,
  accent: { en: "actually report.", ar: "تقرير الشركات السعودية فعلاً." } as L,
  body: {
    en: "Local electricity factors, Arabic throughout, and reports shaped for Vision 2030 commitments and international investors.",
    ar: "معاملات كهرباء محلية، وعربي في كل مكان، وتقارير مناسبة لالتزامات رؤية 2030 والمستثمرين الدوليين.",
  } as L,
  working: { en: "Working with", ar: "نعمل مع" } as L,
};
const CARDS: { k: L; t: L; d: L; s: string }[] = [
  {
    k: { en: "Manufacturing", ar: "التصنيع" },
    t: { en: "Plants, fleets and fuel", ar: "مصانع وأساطيل ووقود" },
    d: {
      en: "Track every boiler, generator and truck, and see which line to fix first.",
      ar: "تتبّع كل مرجل ومولد وشاحنة، واعرف أي خط تصلحه أولاً.",
    },
    s: "bg-white text-[#021C3D] ring-1 ring-[#021C3D]/10",
  },
  {
    k: { en: "Real estate", ar: "العقارات" },
    t: { en: "Buildings and cooling", ar: "مبانٍ وتبريد" },
    d: {
      en: "Compare sites side by side and plan upgrades across a whole portfolio.",
      ar: "قارن المواقع جنباً إلى جنب وخطّط للتحسينات عبر المحفظة كاملة.",
    },
    s: "bg-[#1E4A8F] text-[#fff]",
  },
  {
    k: { en: "Cities & government", ar: "المدن والحكومة" },
    t: { en: "Programmes at scale", ar: "برامج على نطاق واسع" },
    d: {
      en: "Run greening and emissions programmes with results the public can check.",
      ar: "شغّل برامج التشجير والانبعاثات بنتائج يمكن للجمهور التحقق منها.",
    },
    s: "bg-[#00804D] text-[#fff]",
  },
  {
    k: { en: "Consultancies", ar: "الاستشاريون" },
    t: { en: "Many clients, one login", ar: "عملاء كثر، دخول واحد" },
    d: {
      en: "Switch between client companies and keep each one's data separate.",
      ar: "تنقّل بين شركات العملاء وأبقِ بيانات كل منها منفصلة.",
    },
    s: "bg-[#021C3D] text-[#fff]",
  },
];

const LOGOS: {
  src?: string;
  item?: number;
  alt?: string;
  w: number;
  h: number;
}[] = [
  { src: "/partners/KACST.svg", alt: "KACST", w: 156, h: 54 },
  {
    src: "/partners/Saudi_Ministry_of_National_Guard_Logo.svg",
    alt: "Ministry of National Guard",
    w: 132,
    h: 115,
  },
  { item: 4, w: 164, h: 52 },
  {
    src: "/partners/King_Abdulaziz_University.svg",
    alt: "King Abdulaziz University",
    w: 85,
    h: 103,
  },
  { item: 5, w: 164, h: 52 },
  {
    src: "/partners/king-khalid-university.svg",
    alt: "King Khalid University",
    w: 131,
    h: 96,
  },
  { item: 6, w: 156, h: 72 },
  {
    src: "/partners/Majmaah_University.svg",
    alt: "Majmaah University",
    w: 139,
    h: 91,
  },
  { item: 8, w: 161, h: 82 },
];

export default function WhoItsFor() {
  const { t } = useLang();
  const logos = LOGOS.map((l) => {
    const p = l.item === undefined ? undefined : content.partners.items[l.item];
    const src = l.src ?? p?.logo ?? "";
    // شعار وزارة البيئة عريض، فبنكبّر عرضه
    // وشعار المركز الوطني (NCVC) بنكبّره أكتر
    const size = src.includes("mewa")
      ? { w: 204, h: 52 }
      : src.includes("NCVC")
        ? { w: 230, h: 78 }
        : {};
    return { ...l, ...size, src, alt: l.alt ?? p?.name ?? "" };
  }).filter((l) => l.src);

  return (
    <Section id="solutions" label={t(COPY.heading)}>
      <div className="mx-auto max-w-[1170px]">
        <Head
          eyebrow={t(COPY.eyebrow)}
          heading={t(COPY.heading)}
          accent={t(COPY.accent)}
          body={t(COPY.body)}
        />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 md:mt-12 lg:grid-cols-4">
          {CARDS.map((c, i) => (
            <Reveal key={i} delay={i * 0.08} className="h-full">
              <li
                className={`flex h-full list-none flex-col rounded-3xl p-6 sm:min-h-[300px] sm:p-7 md:max-lg:min-h-[240px] ${c.s}`}
              >
                <span className={`opacity-80 ${MONO} !text-xs`}>{t(c.k)}</span>
                <h3 className="mt-10 text-[26px] font-medium leading-tight tracking-tight sm:mt-14 md:max-lg:mt-[78px]">
                  {t(c.t)}
                </h3>
                <p className="mt-3 text-[15px] leading-normal opacity-85">
                  {t(c.d)}
                </p>
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-16">
          <div className="overflow-hidden rounded-3xl border border-[#DDE3D5]">
            {/* لما توقف على لوجو، الباقي بصير باهت */}
            <div className="group/logos -mb-px -me-px grid grid-cols-2 md:grid-cols-5 md:max-lg:grid-cols-3">
              <div className="flex min-h-[172px] items-center border-b border-e border-[#DDE3D5] px-7 md:max-lg:col-span-3 md:max-lg:min-h-[151px]">
                <span className="max-w-[8ch] text-[28px] font-medium leading-[1.1] text-[#021C3D] md:max-lg:max-w-none">
                  {t(COPY.working)}
                </span>
              </div>
              {logos.map((l) => (
                <div
                  key={l.src}
                  data-logo
                  className="group/item flex min-h-[172px] items-center justify-center border-b border-e border-[#DDE3D5] p-2 md:max-lg:min-h-[151px]"
                >
                  <Image
                    src={l.src}
                    alt={l.alt}
                    title={l.alt}
                    width={l.w}
                    height={l.h}
                    unoptimized
                    style={{ width: l.w, height: l.h, maxWidth: "100%" }}
                    className="object-contain transition-opacity duration-300 group-has-[[data-logo]:hover]/logos:opacity-40 group-hover/item:opacity-100!"
                  />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
