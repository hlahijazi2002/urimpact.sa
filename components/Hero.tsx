"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLang } from "../context/LangContext";

const ease = [0.22, 1, 0.36, 1] as const;

type L = { en: string; ar: string };

const PHOTO = "/hero-photo.jpeg";

// الأفضل نقلها لـ data/content
const COPY = {
  line1: { en: "Know your carbon.", ar: "اعرف بصمتك الكربونية." } as L,
  line2: { en: "Then bring it down.", ar: "ثم اخفضها." } as L,
  sub: {
    en: "AI based Carbon and ESG reporting for companies in Saudi Arabia. Track your emissions, plan your cuts, and report in English or Arabic.",
    ar: "تقارير الكربون وESG المدعومة بالذكاء الاصطناعي للشركات في السعودية. تتبّع انبعاثاتك، وخطّط لخفضها، وارفع تقاريرك بالعربية أو الإنجليزية.",
  } as L,
  demo: { en: "Book a demo", ar: "احجز عرضاً" } as L,
  how: { en: "See how it works", ar: "شاهد كيف تعمل" } as L,
};

const FACTS: { label: L; value: L }[] = [
  {
    label: { en: "Start with", ar: "ابدأ بـ" },
    value: { en: "A photo of a bill", ar: "صورة فاتورة" },
  },
  {
    label: { en: "Covers", ar: "يغطي" },
    value: { en: "Scope 1, 2 and 3", ar: "النطاقات 1 و2 و3" },
  },
  {
    label: { en: "Reports to", ar: "يرفع تقارير" },
    value: { en: "GRI, IFRS S1/S2, CDP", ar: "GRI وIFRS S1/S2 وCDP" },
  },
  {
    label: { en: "Works in", ar: "يعمل بـ" },
    value: { en: "English and العربية", ar: "العربية والإنجليزية" },
  },
];

function Headline({ lines }: { lines: { text: string; accent?: boolean }[] }) {
  const reduce = !!useReducedMotion();
  let n = 0;

  return (
    <h1
      aria-label={lines.map((l) => l.text).join(" ")}
      className="mx-auto max-w-6xl text-[min(10.5vw,2.75rem)] font-medium leading-[0.98] tracking-[-0.045em] sm:text-[clamp(2.8rem,8.8vw,7.4rem)] sm:leading-[0.94] md:text-[10.9vw] lg:text-[clamp(3.5rem,8.8vw,7.4rem)] rtl:font-bold rtl:leading-[1.25] rtl:tracking-normal"
    >
      {lines.map((line, li) => (
        <span
          key={li}
          aria-hidden="true"
          className="block"
          style={{ color: line.accent ? "#DBE64C" : "#F6F7ED" }}
        >
          {line.text.split(" ").map((w, i) => {
            const idx = n++;
            return (
              <span
                key={i}
                className="-my-[0.1em] me-[0.2em] inline-block overflow-hidden py-[0.1em] align-bottom last:me-0"
              >
                <motion.span
                  className="inline-block"
                  initial={{ y: reduce ? 0 : "115%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.2 + idx * 0.08, ease }}
                >
                  {w}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}

function Arrow() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
      className="rtl:-scale-x-100"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function Hero() {
  const { lang, t } = useLang();
  const isAr = lang === "ar";
  const reduce = !!useReducedMotion();

  return (
    <section
      id="hero"
      dir={isAr ? "rtl" : "ltr"}
      className="relative isolate flex min-h-[max(780px,100svh)] flex-col overflow-hidden sm:min-h-[max(1020px,100svh)] md:max-lg:min-h-0"
      style={{ backgroundColor: "#021C3D", color: "#fff" }}
    >
      {/* الخلفية: كحلي، ثم الصورة بتذوب من تحت، وفوقها التوهج */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ backgroundColor: "#021C3D" }}
      >
        <div className="absolute inset-x-0 bottom-0 h-[62%] [-webkit-mask-image:linear-gradient(to_bottom,transparent,#000_45%)] [mask-image:linear-gradient(to_bottom,transparent,#000_45%)] sm:h-[86%] sm:[-webkit-mask-image:linear-gradient(to_bottom,transparent,#000_58%)] sm:[mask-image:linear-gradient(to_bottom,transparent,#000_58%)]">
          <Image
            src={PHOTO}
            alt=""
            fill
            priority
            sizes="100vw"
            quality={80}
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#1E5A32]/50 mix-blend-multiply" />
          <div className="absolute inset-0 bg-[#0F3D2E]/30" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(55%_45%_at_100%_0%,rgba(42,92,180,0.7),transparent_70%),radial-gradient(60%_42%_at_6%_46%,rgba(100,170,85,0.65),transparent_75%),radial-gradient(55%_35%_at_32%_66%,rgba(40,105,60,0.45),transparent_75%)]" />
      </div>

      <div className="container-main flex flex-1 flex-col md:max-lg:px-10 pt-[7.25rem] sm:pt-32 md:pt-44 lg:pt-48">
        <div className="text-center">
          <Headline
            key={lang}
            lines={[
              { text: t(COPY.line1) },
              { text: t(COPY.line2), accent: true },
            ]}
          />
          <motion.p
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease }}
            className="mx-auto mt-4 max-w-[680px] text-lg leading-[1.5] sm:mt-6 md:mt-9 md:max-w-[660px] md:text-xl lg:mt-6 lg:max-w-[680px]"
            style={{ color: "rgba(246,247,237,0.72)" }}
          >
            {t(COPY.sub)}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05, ease }}
            className="mt-6 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center"
          >
            <Link
              href="/demo"
              className="inline-flex h-[52px] w-full items-center justify-center gap-3 rounded-full bg-[#DBE64C] px-6 text-base font-medium transition-colors duration-300 hover:bg-[#E6F060] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DBE64C] sm:w-auto"
              style={{ color: "#021C3D" }}
            >
              {t(COPY.demo)}
              <Arrow />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex h-[52px] w-full items-center justify-center rounded-full px-6 text-base font-semibold ring-1 ring-white/35 transition-colors duration-300 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
              style={{ color: "#fff" }}
            >
              {t(COPY.how)}
            </a>
          </motion.div>
        </div>

        <div
          aria-hidden="true"
          dir="ltr"
          className="pointer-events-none mx-[calc(50%-50vw+1rem)] mt-20 select-none sm:mx-[calc(50%-50vw)] sm:mt-10 md:mx-[calc(50%-50vw+1.75rem)] md:mt-[4.5rem] lg:mx-[calc(50%-50vw)] lg:mt-[5.5rem]"
        >
          <svg viewBox="0 0 1000 152" className="block h-auto w-full">
            <text
              x="500"
              y="149"
              textAnchor="middle"
              textLength="984"
              lengthAdjust="spacingAndGlyphs"
              fontSize="204"
              fontWeight="700"
              fill="rgba(255,255,255,0.2)"
            >
              URIMPACT
            </text>
          </svg>
        </div>

        <div className="hidden min-h-[32px] flex-1 lg:block" />

        {/* شريط الحقائق الزجاجي */}
        <motion.ul
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3, ease }}
          className="relative z-10 mx-auto -mt-5 mb-24 grid w-full max-w-[1100px] grid-cols-2 overflow-hidden rounded-[20px] sm:mt-4 sm:mb-8 lg:mt-0 sm:rounded-3xl bg-white/10 ring-1 ring-white/30 backdrop-blur-xl md:mb-10 lg:mb-12 lg:grid-cols-4"
        >
          {FACTS.map((f, i) => (
            <li
              key={i}
              className="border-white/15 px-5 py-4 md:px-6 md:py-[22px] max-lg:[&:nth-child(odd)]:border-e max-lg:[&:nth-child(n+3)]:border-t lg:border-e lg:last:border-e-0"
            >
              <span className="block font-mono text-[11px] uppercase tracking-[0.12em] opacity-65 rtl:font-sans rtl:text-xs rtl:normal-case rtl:tracking-normal">
                {t(f.label)}
              </span>
              <span className="mt-1.5 block text-lg font-medium leading-snug sm:text-base md:text-[22px]">
                {t(f.value)}
              </span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
