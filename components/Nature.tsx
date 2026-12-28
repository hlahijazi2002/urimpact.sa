"use client";
import Image from "next/image";
import { useLang } from "../context/LangContext";
import { Section, Head, Reveal, MONO, type L } from "./ui";

// الصورة: لقطة جوية لصفوف مزروعة بـ /public/nature-aerial.jpeg
const COPY = {
  eyebrow: { en: "Nature-based solutions", ar: "حلول طبيعية" } as L,
  heading: {
    en: "Cut first. Then plant for the rest.",
    ar: "اخفض أولاً. ثم ازرع للباقي.",
  } as L,
  accent: { en: "Then plant for the rest.", ar: "ثم ازرع للباقي." } as L,
  body: {
    en: "Some emissions can't be removed this year. For those, we plant trees in Saudi Arabia and check every one of them by satellite and drone. You don't just get a certificate. You can see each tree.",
    ar: "بعض الانبعاثات لا يمكن إزالتها هذه السنة. لها نزرع أشجاراً في السعودية ونتحقق من كل شجرة بالأقمار الصناعية والدرون. لا تحصل على شهادة فقط، بل ترى كل شجرة.",
  } as L,
  zone: {
    en: "Satellite · Project zone 04",
    ar: "قمر صناعي · منطقة المشروع 04",
  } as L,
  last: { en: "Last checked", ar: "آخر فحص" } as L,
  lastV: { en: "This month, from orbit", ar: "هذا الشهر، من المدار" } as L,
  healthy: { en: "Healthy", ar: "سليمة" } as L,
  check: { en: "Check", ar: "للفحص" } as L,
};
const TREES = [
  {
    id: "0412",
    ok: true,
    s: { left: "20%", top: "22%", width: "13.3%", height: "9.4%" },
  },
  {
    id: "0418",
    ok: true,
    s: { left: "58%", top: "34%", width: "12.3%", height: "10.3%" },
  },
  {
    id: "0433",
    ok: false,
    s: { left: "32%", top: "52%", width: "14.4%", height: "9%" },
  },
];
const STEPS: { k: L; v: L }[] = [
  {
    k: { en: "Work out", ar: "احسب" },
    v: {
      en: "Your reduction plan shows what is left over each year, and how many trees that equals.",
      ar: "تبيّن خطة الخفض ما يتبقى كل سنة وكم شجرة يعادل ذلك.",
    },
  },
  {
    k: { en: "Plant", ar: "ازرع" },
    v: {
      en: "We plant in mapped zones with partners such as King Khalid University.",
      ar: "نزرع في مناطق محددة بالخرائط مع شركاء مثل جامعة الملك خالد.",
    },
  },
  {
    k: { en: "Check", ar: "تحقق" },
    v: {
      en: "Satellites and drones count each tree and track whether it is surviving.",
      ar: "تعدّ الأقمار الصناعية والدرون كل شجرة وتتابع بقاءها.",
    },
  },
  {
    k: { en: "Share", ar: "شارك" },
    v: {
      en: "You get a live project page and a report built to Verra and Gold Standard requirements.",
      ar: "تحصل على صفحة مشروع مباشرة وتقرير مبني وفق متطلبات Verra وGold Standard.",
    },
  },
];

// text-[#fff] بدل text-white لأنه الثيم الفاتح بـ globals.css بقلب text-white لغامق
export default function Nature() {
  const { t } = useLang();
  return (
    <Section id="nature" label={t(COPY.heading)}>
      <div className="mx-auto grid max-w-[1170px] items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative aspect-[6/7] overflow-hidden rounded-3xl bg-[#4d6b3a]">
            <Image
              src="/nature-aerial.jpeg"
              alt=""
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover"
            />
            <span
              className={`absolute start-[18px] top-[18px] rounded-full bg-[#021C3D]/70 px-2.5 py-1.5 font-medium text-[#fff] backdrop-blur ${MONO} !text-[11px]`}
            >
              {t(COPY.zone)}
            </span>
            {TREES.map((tr) => (
              <div
                key={tr.id}
                dir="ltr"
                style={tr.s}
                className="absolute rounded border border-[#DBE64C]"
              >
                <span
                  className={`absolute bottom-full left-[-1px] mb-0.5 whitespace-nowrap rounded-t-[3px] bg-[#DBE64C] px-1.5 py-0.5 text-[#021C3D] ${MONO} !text-[10px]`}
                >
                  Tree {tr.id} · {t(tr.ok ? COPY.healthy : COPY.check)}
                </span>
              </div>
            ))}
            <div className="absolute bottom-[18px] start-[18px] w-[300px] max-w-[calc(100%-36px)] rounded-2xl bg-white/20 px-4 py-3 text-[#fff] ring-1 ring-[#fff]/30 backdrop-blur-md">
              <span className={`font-medium ${MONO} !text-[10px]`}>
                {t(COPY.last)}
              </span>
              <p className="text-[22px] font-medium leading-snug tracking-tight">
                {t(COPY.lastV)}
              </p>
            </div>
          </div>
        </Reveal>
        <div>
          <Head
            stack
            eyebrow={t(COPY.eyebrow)}
            heading={t(COPY.heading)}
            accent={t(COPY.accent)}
            body={t(COPY.body)}
          />
          <Reveal delay={0.1}>
            <ol className="mt-10 border-t border-[#DDE3D5]">
              {STEPS.map((s, i) => (
                <li
                  key={i}
                  className="grid gap-1 border-b border-[#DDE3D5] py-5 sm:grid-cols-[116px_1fr] sm:gap-6"
                >
                  <span className={`pt-0.5 text-[#00804D] ${MONO} !text-xs`}>
                    {i + 1} · {t(s.k)}
                  </span>
                  <p className="text-base leading-6 text-[#021C3D]/70">
                    {t(s.v)}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
