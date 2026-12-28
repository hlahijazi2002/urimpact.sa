"use client";
import type { ReactNode } from "react";
import { useLang } from "../context/LangContext";
import { Reveal, MONO, type L } from "./ui";

// الأفضل نقلها لـ data/content. المحادثة توضيحية، تأكدي إنها تطابق ميزة المنصة
const COPY = {
  eyebrow: { en: "Ask a question", ar: "اسأل" } as L,
  sub: {
    en: "Ask your data. Get a number back.",
    ar: "اسأل بياناتك. واحصل على رقم.",
  } as L,
  body: {
    en: "No digging through dashboards. Ask in English or Arabic and get an answer from your own approved data, with a link to the source.",
    ar: "بلا بحث بين اللوحات. اسأل بالعربية أو الإنجليزية واحصل على إجابة من بياناتك المعتمدة مع رابط المصدر.",
  } as L,
  ph: {
    en: "Ask about emissions, suppliers or gaps…",
    ar: "اسأل عن الانبعاثات أو الموردين أو الفجوات…",
  } as L,
  sample: {
    en: "Example conversation · sample data",
    ar: "محادثة توضيحية · بيانات تجريبية",
  } as L,
};

// text-[#fff] بدل text-white لأنه الثيم الفاتح بـ globals.css بقلب text-white لغامق
function Bubble({
  user,
  dir,
  children,
}: {
  user?: boolean;
  dir: "ltr" | "rtl";
  children: ReactNode;
}) {
  return (
    <div
      dir={dir}
      className={`rounded-2xl px-4 py-3 text-[15px] leading-normal text-[#fff] ${user ? "max-w-[88%] self-end rounded-br-[4px] bg-[#6753D6]" : "max-w-[82%] self-start rounded-bl-[4px] bg-[#fff]/[0.04] ring-1 ring-[#fff]/20"}`}
    >
      {children}
    </div>
  );
}
const Hl = ({ children }: { children: ReactNode }) => (
  <span className="font-semibold text-[#C4B8FF]">{children}</span>
);
const STAR = "M12 2l1.8 8.2L22 12l-8.2 1.8L12 22l-1.8-8.2L2 12l8.2-1.8z";

export default function AskYourData() {
  const { lang, t } = useLang();
  return (
    <section
      id="ask"
      aria-label="URIMPACT AI"
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="scroll-mt-20 py-4 md:py-6"
    >
      <div className="container-main">
        <div className="mx-auto grid max-w-[1170px] grid-cols-1 items-center gap-8 rounded-3xl bg-[#EFEDFD] px-5 pb-5 pt-10 sm:gap-10 sm:rounded-[32px] sm:p-7 md:p-12 lg:grid-cols-2 lg:gap-12 lg:px-16 lg:py-[72px]">
          <Reveal>
            <p
              className={`mb-6 flex items-center gap-2.5 text-[#021C3D]/65 sm:mb-7 ${MONO}`}
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#7B61FF]"
              />
              {t(COPY.eyebrow)}
            </p>
            <p
              dir="ltr"
              className="flex items-baseline gap-2.5 text-[min(9vw,2.125rem)] leading-none sm:gap-4 sm:text-5xl md:text-[62px]"
            >
              <span className="font-serif font-bold tracking-[0.08em] text-[#021C3D] sm:tracking-[0.12em]">
                URIMPACT
              </span>
              <span className="relative font-sans text-[#6753D6]">
                AI
                <svg
                  aria-hidden="true"
                  viewBox="0 0 34 34"
                  className="absolute -right-4 -top-3 h-6 w-6 sm:-right-6 sm:-top-5 sm:h-[34px] sm:w-[34px]"
                >
                  <path d={STAR} fill="#6753D6" transform="translate(0 6)" />
                  <path
                    d={STAR}
                    fill="#B66FD0"
                    transform="translate(22 0) scale(0.5)"
                  />
                </svg>
              </span>
            </p>
            <h2 className="mt-6 text-[26px] font-medium leading-tight tracking-tight text-[#021C3D] sm:mt-7 sm:text-[28px] md:text-[32px] rtl:font-bold rtl:leading-[1.4] rtl:tracking-normal">
              {t(COPY.sub)}
            </h2>
            <p className="mt-4 max-w-[480px] text-lg leading-[1.55] text-[#021C3D]/75 md:text-xl">
              {t(COPY.body)}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div
              dir="ltr"
              role="group"
              aria-label={t(COPY.sample)}
              className="flex flex-col gap-3.5 rounded-3xl bg-[#150F1F] bg-[radial-gradient(22%_18%_at_36%_0%,rgba(205,120,215,0.55),transparent_100%),radial-gradient(70%_55%_at_0%_0%,rgba(105,85,200,0.65),transparent_75%),radial-gradient(40%_35%_at_100%_55%,rgba(170,100,190,0.35),transparent_75%),radial-gradient(60%_35%_at_90%_100%,rgba(105,75,160,0.45),transparent_75%)] p-4 sm:p-5 md:p-6"
            >
              <Bubble user dir="ltr">
                Which site used the most diesel last quarter?
              </Bubble>
              <Bubble dir="ltr">
                <Hl>Jeddah plant:</Hl> 14,900 L of diesel in Q3, which is 39.9
                tCO₂e. That is 61% of your Scope 1 for the quarter. View the 12
                entries →
              </Bubble>
              <Bubble user dir="rtl">
                ما الفئات التي تنقصها بيانات هذا العام؟
              </Bubble>
              <Bubble dir="rtl">
                فئتان: <Hl>السفر للعمل</Hl> و<Hl>تنقل الموظفين</Hl>. لم تُضف
                لهما بيانات لعام ٢٠٢٦.
              </Bubble>
              <div
                aria-hidden="true"
                dir={lang === "ar" ? "rtl" : "ltr"}
                className="mt-1.5 flex h-14 items-center justify-between gap-2 rounded-full bg-[#fff]/[0.04] pe-4 ps-4 ring-1 ring-[#fff]/25"
              >
                <span className="min-w-0 truncate text-sm text-[#fff]/70">
                  {t(COPY.ph)}
                </span>
                <span className="flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full bg-[#7B61FF] text-[#fff]">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    className="rtl:-scale-x-100"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
