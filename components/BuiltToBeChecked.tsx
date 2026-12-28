"use client";
import { useLang } from "../context/LangContext";
import { Section, Head, Reveal, MONO, type L } from "./ui";

// الأفضل نقلها لـ data/content. بيانات الكرت توضيحية
const COPY = {
  eyebrow: { en: "Built to be checked", ar: "مبني ليُراجَع" } as L,
  heading: {
    en: "Numbers your auditor won't argue with.",
    ar: "أرقام لن يجادلك فيها مدققك.",
  } as L,
  accent: { en: "won't argue with.", ar: "لن يجادلك فيها مدققك." } as L,
  waiting: { en: "Waiting for review", ar: "بانتظار المراجعة" } as L,
  entries: { en: "3 entries", ar: "3 إدخالات" } as L,
  approve: { en: "Approve", ar: "وافق" } as L,
  ret: { en: "Return", ar: "أعد" } as L,
  gap: { en: "Gap found:", ar: "فجوة:" } as L,
  gapText: {
    en: "Business travel applies to you, but no data has been added for FY2026.",
    ar: "تنطبق عليك فئة سفر الأعمال لكن لم تُضف لها بيانات للسنة المالية 2026.",
  } as L,
  sample: { en: "Sample data", ar: "بيانات تجريبية" } as L,
};
const ITEMS: { t: L; b: L }[] = [
  {
    t: {
      en: "Nothing counts until someone approves it.",
      ar: "لا يُحتسب شيء قبل أن يوافق عليه أحد.",
    },
    b: {
      en: "Each entry waits for a reviewer. They can approve it or send it back with a note.",
      ar: "ينتظر كل إدخال مراجعاً يوافق عليه أو يعيده بملاحظة.",
    },
  },
  {
    t: {
      en: "Every number traces back to a document.",
      ar: "كل رقم يعود إلى مستند.",
    },
    b: {
      en: "Click any figure to see the bill, the emission factor and who entered it.",
      ar: "اضغط أي رقم لترى الفاتورة ومعامل الانبعاث ومن أدخله.",
    },
  },
  {
    t: {
      en: "Gaps show up before the auditor finds them.",
      ar: "الفجوات تظهر قبل أن يجدها المدقق.",
    },
    b: {
      en: "If a category applies to you but has no data for the year, the platform tells you.",
      ar: "إن انطبقت عليك فئة بلا بيانات للسنة، تنبّهك المنصة.",
    },
  },
  {
    t: { en: "Assumptions are written down.", ar: "الافتراضات مدوّنة." },
    b: {
      en: "Every report ends with the methods and factors used, so nobody has to guess.",
      ar: "ينتهي كل تقرير بالمنهجيات والمعاملات المستخدمة، فلا مجال للتخمين.",
    },
  },
];
const ROWS = [
  {
    n: "Electricity · Riyadh office",
    f: "SEC_bill_Feb.pdf · 41,800 kWh",
    v: "25.7",
    ok: true,
  },
  {
    n: "Diesel · Jeddah plant",
    f: "receipt_0312.jpg · 1,240 L",
    v: "3.3",
    ok: true,
  },
  {
    n: "Refrigerant · Dammam warehouse",
    f: "manual entry · 4 kg R-410A",
    v: "8.3",
    ok: false,
  },
];

// text-[#fff] بدل text-white لأنه الثيم الفاتح بـ globals.css بقلب text-white لغامق
export default function BuiltToBeChecked() {
  const { t } = useLang();
  return (
    <Section label={t(COPY.heading)}>
      <div className="mx-auto grid max-w-[1170px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Head
            stack
            eyebrow={t(COPY.eyebrow)}
            heading={t(COPY.heading)}
            accent={t(COPY.accent)}
          />
          <Reveal>
            <ul className="mt-10 border-t border-[#DDE3D5]">
              {ITEMS.map((it, i) => (
                <li
                  key={i}
                  className="flex gap-7 border-b border-[#DDE3D5] py-[22px]"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#00804D] text-[#fff]"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xl font-medium leading-snug">
                      {t(it.t)}
                    </p>
                    <p className="mt-1.5 text-base leading-normal text-[#021C3D]/65">
                      {t(it.b)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="rounded-3xl bg-white p-5 ring-1 ring-[#DDE3D5] md:p-7">
            <div className="flex items-center justify-between pb-5">
              <b className="text-xl font-medium">{t(COPY.waiting)}</b>
              <span
                className={`rounded-full bg-[#DBE64C] px-2.5 py-1 font-medium ${MONO} !text-[11px]`}
              >
                {t(COPY.entries)}
              </span>
            </div>
            {ROWS.map((r, i) => (
              <div
                key={i}
                className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#DDE3D5] py-4"
              >
                <div
                  dir="ltr"
                  className="min-w-0 basis-full text-left sm:flex-1 sm:basis-40 rtl:text-right"
                >
                  <p className="text-[15px]">{r.n}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#021C3D]/55">
                    {r.f}
                  </p>
                </div>
                <span dir="ltr" className="me-auto font-mono text-sm sm:me-0">
                  {r.v} tCO₂e
                </span>
                <span
                  className={`flex h-11 w-[92px] items-center justify-center rounded-full text-sm font-semibold sm:h-10 sm:w-[100px] ${r.ok ? "bg-[#021C3D] text-[#fff]" : "ring-1 ring-[#021C3D]/25"}`}
                >
                  {t(r.ok ? COPY.approve : COPY.ret)}
                </span>
              </div>
            ))}
            <p className="mt-2 rounded-2xl bg-[#F6F7ED] p-4 text-sm leading-relaxed text-[#021C3D]/70">
              <b className="text-[#021C3D]">{t(COPY.gap)}</b> {t(COPY.gapText)}
            </p>
            <p className="mt-3 text-xs text-[#021C3D]/50">{t(COPY.sample)}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
