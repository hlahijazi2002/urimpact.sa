"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { Section, Head, Reveal, MONO, type L } from "./ui";

const COPY = {
  eyebrow: { en: "Why this exists", ar: "لماذا نوجد" } as L,
  heading: {
    en: "Most carbon reports start in a spreadsheet and end in a rush.",
    ar: "معظم تقارير الكربون تبدأ في جدول بيانات وتنتهي على عجل.",
  } as L,
  accent: { en: "and end in a rush.", ar: "وتنتهي على عجل." } as L,
  body: {
    en: "The data is spread across utility bills, fuel cards, purchase orders and supplier emails. Pulling it together by hand takes months, and the result is hard to check. Here is what usually goes wrong, and what we do about it.",
    ar: "البيانات موزعة بين فواتير الخدمات وبطاقات الوقود وأوامر الشراء ورسائل الموردين. تجميعها يدوياً يستغرق شهوراً ونتيجته يصعب التحقق منها. هذا ما يحدث غالباً، وهذا ما نفعله حياله.",
  } as L,
  withUs: { en: "With URIMPACT", ar: "مع URIMPACT" } as L,
  sources: {
    en: "Sources: BCG GAMMA survey (2021) · CDP and BCG, Scope 3 Upstream report (2024) · BCG and CO2 AI, carbon emissions survey (2025). Global research, shown for context. These are not URIMPACT customer results.",
    ar: "المصادر: استطلاع BCG GAMMA (2021) · تقرير CDP وBCG عن انبعاثات النطاق 3 (2024) · استطلاع BCG وCO2 AI (2025). أبحاث عالمية للاستئناس، وليست نتائج عملاء URIMPACT.",
  } as L,
};

const CARDS = [
  {
    title: { en: "Stuck in spreadsheets", ar: "عالقون في جداول البيانات" },
    src: ["BCG", "2021"],
    value: "86",
    unit: "%",
    desc: {
      en: "of companies surveyed still record and report their emissions by hand, in spreadsheets.",
      ar: "من الشركات المشمولة بالاستطلاع ما زالت تسجّل انبعاثاتها وتبلّغ عنها يدوياً في جداول بيانات.",
    },
    wt: { en: "One place for every bill", ar: "مكان واحد لكل فاتورة" },
    wd: {
      en: "Each entry has a date and a source document behind it.",
      ar: "لكل إدخال تاريخ ومستند مصدر خلفه.",
    },
    color: "#00804D",
  },
  {
    title: { en: "Hidden in the supply chain", ar: "مخفية في سلسلة التوريد" },
    src: ["CDP × BCG", "2024"],
    value: "26",
    unit: "×",
    desc: {
      en: "Supply chain emissions are, on average, 26 times a company's own operational emissions.",
      ar: "انبعاثات سلسلة التوريد تساوي في المتوسط 26 ضعف الانبعاثات التشغيلية للشركة نفسها.",
    },
    wt: { en: "All 15 categories checked", ar: "فحص الفئات الـ15 كلها" },
    wd: {
      en: "See which ones apply to you and which suppliers matter most.",
      ar: "اعرف أيها ينطبق عليك وأي الموردين الأكثر تأثيراً.",
    },
    color: "#1E4A8F",
  },
  {
    title: { en: "Full reports are rare", ar: "التقارير الكاملة نادرة" },
    src: ["BCG × CO2 AI", "2025"],
    value: "7",
    unit: "%",
    desc: {
      en: "of companies surveyed fully report their Scope 1, 2 and 3 emissions.",
      ar: "من الشركات المشمولة تبلّغ بالكامل عن انبعاثات النطاقات 1 و2 و3.",
    },
    wt: { en: "Every disclosure, step by step", ar: "كل إفصاح خطوة بخطوة" },
    wd: {
      en: "Guided IFRS S2 forms, and your emissions fill in on their own.",
      ar: "نماذج IFRS S2 الموجّهة، وتتعبأ انبعاثاتك تلقائياً.",
    },
    color: "#0B5C55",
  },
];

const DEFAULT = 1; // الكرت الملون بدون هوفر (اللي بالنص). -1 يعني الكل أبيض

// عدّاد بيبلش من صفر لما الرقم يظهر على الشاشة
function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (!inView) {
      el.textContent = "0";
      return;
    }
    const controls = animate(0, to, {
      duration: 0.6,
      ease: "easeOut",
      onUpdate: (v) => (el.textContent = String(Math.round(v))),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return <span ref={ref}>{to}</span>;
}

export default function WhyThisExists() {
  const { t } = useLang();
  const [active, setActive] = useState(DEFAULT);

  return (
    <Section id="problem" label={t(COPY.heading)}>
      <Head
        eyebrow={t(COPY.eyebrow)}
        heading={t(COPY.heading)}
        accent={t(COPY.accent)}
        body={t(COPY.body)}
      />
      <ul
        className="mt-10 grid gap-4 md:mt-12 lg:grid-cols-3 lg:gap-5"
        onMouseLeave={() => setActive(DEFAULT)}
      >
        {CARDS.map((c, i) => {
          const on = active === i;
          return (
            <Reveal key={i} delay={i * 0.1} className="h-full">
              <li
                tabIndex={0}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`relative isolate flex h-full min-h-[440px] list-none flex-col overflow-hidden rounded-[28px] bg-white p-7 ring-1 ring-[#021C3D]/10 transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00804D] md:p-8 md:max-lg:grid md:max-lg:min-h-0 md:max-lg:grid-cols-[1.25fr_1fr] md:max-lg:content-start md:max-lg:gap-x-7 ${on ? "text-[#F6F7ED]" : "text-[#021C3D]"}`}
              >
                {/* الطبقة الملونة اللي بتيجي من الجنب */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 -z-10 origin-left transition-transform duration-500 ease-out motion-reduce:transition-none rtl:origin-right ${on ? "scale-x-100" : "scale-x-0"}`}
                  style={{ backgroundColor: c.color }}
                />
                <div className="flex items-start justify-between gap-4 md:max-lg:col-span-2">
                  <h3 className="max-w-[12ch] text-2xl font-medium leading-snug md:max-lg:max-w-none md:max-lg:text-[26px]">
                    {t(c.title)}
                  </h3>
                  <span
                    dir="ltr"
                    className={`text-end leading-snug opacity-70 ${MONO} !text-[10px] md:max-lg:!text-[11px] md:max-lg:!leading-[18px]`}
                  >
                    {c.src[0]}
                    <br />
                    {c.src[1]}
                  </span>
                </div>
                <p
                  dir="ltr"
                  className="mt-auto flex items-end gap-2 pt-12 rtl:justify-end md:max-lg:col-start-1 md:max-lg:row-start-2 md:max-lg:mt-0 md:max-lg:gap-1 md:max-lg:pt-8"
                >
                  <span className="text-[clamp(4.5rem,8vw,7.5rem)] font-medium leading-none tracking-tight tabular-nums md:max-lg:text-[108px]">
                    <CountUp to={Number(c.value)} />
                  </span>
                  <span className="pb-2 text-4xl font-light md:text-5xl md:max-lg:text-[72px] md:max-lg:font-normal md:max-lg:leading-none">
                    {c.unit}
                  </span>
                </p>
                <p className="mt-5 text-base leading-relaxed opacity-75 md:max-lg:col-start-1 md:max-lg:row-start-3 md:max-lg:text-[17px] md:max-lg:leading-normal">
                  {t(c.desc)}
                </p>
                <div
                  className={`mt-7 border-t pt-5 transition-colors duration-500 md:max-lg:col-start-2 md:max-lg:row-start-2 md:max-lg:row-span-2 md:max-lg:mt-0 md:max-lg:self-end md:max-lg:pt-6 ${on ? "border-[#F6F7ED]/25" : "border-[#021C3D]/10"}`}
                >
                  <span
                    className={`font-medium ${MONO} !text-[10px] md:max-lg:!text-[11px] ${on ? "text-[#F6F7ED]" : "text-[#0A7D4B]"}`}
                  >
                    {t(COPY.withUs)}
                  </span>
                  <p className="mt-2 text-xl font-medium leading-snug md:max-lg:text-[23px]">
                    {t(c.wt)}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed opacity-75 md:max-lg:text-base">
                    {t(c.wd)}
                  </p>
                </div>
              </li>
            </Reveal>
          );
        })}
      </ul>
      <p className="mt-6 max-w-4xl text-xs leading-relaxed text-[#021C3D]/60">
        {t(COPY.sources)}
      </p>
    </Section>
  );
}
