"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useLang } from "../context/LangContext";

const ease = [0.22, 1, 0.36, 1] as const;

type L = { en: string; ar: string };

const COPY = {
  label: { en: "The business case", ar: "الجدوى الاقتصادية" },
  headline: {
    en: "What sustainability leadership is worth.",
    ar: "ما قيمة الريادة في الاستدامة؟",
  },
  learn: { en: "Learn", ar: "اعرف" },
  sources: {
    en: "Sources: MSCI ESG Research (2015–2024, 4,300+ issuers) · BCG and World Economic Forum (2025) · McKinsey & Company (2,269 companies, 2017–21). Global research findings shown for context; they describe associations, not guaranteed outcomes for any single company.",
    ar: "المصادر: أبحاث MSCI ESG (2015–2024، أكثر من 4,300 جهة مُصدِرة) · BCG والمنتدى الاقتصادي العالمي (2025) · ماكنزي (2,269 شركة، 2017–2021). نتائج أبحاث عالمية للاستئناس؛ تصف علاقات إحصائية وليست نتائج مضمونة لأي شركة بعينها.",
  },
};

const LEVERS: {
  key: "msci" | "bcg" | "mckinsey";
  label: L;
  value: string;
  unit: L | null;
  text: L;
  color: string;
  href: string;
}[] = [
  {
    key: "msci",
    label: { en: "Lower cost of capital", ar: "كلفة تمويل أقل" },
    value: "−1.1",
    unit: { en: "pts", ar: "نقطة" },
    text: {
      en: "Companies in the top ESG-rating quintile paid 6.8% on average to raise capital, versus 7.9% in the bottom quintile.",
      ar: "بلغ متوسط كلفة التمويل 6.8% للشركات في أعلى شريحة تصنيف ESG، مقابل 7.9% للشركات في أدنى شريحة.",
    },
    color: "#0E7A55",
    href: "https://www.msci.com/research-and-insights/paper/msci-esg-ratings-and-cost-of-capital",
  },
  {
    key: "bcg",
    label: { en: "Valuation premium", ar: "علاوة التقييم" },
    value: "+12–15%",
    unit: null,
    text: {
      en: "Companies with at least 50% green revenue enjoyed valuation premiums of 12–15% above their peers.",
      ar: "حصلت الشركات التي تشكّل الإيرادات الخضراء 50% أو أكثر من إيراداتها على علاوة تقييم بين 12% و15% فوق نظيراتها.",
    },
    color: "#0A6B8A",
    href: "https://www.bcg.com/press/2december2025-green-economy-path-7-trillion-2030",
  },
  {
    key: "mckinsey",
    label: { en: "Shareholder returns", ar: "عوائد المساهمين" },
    value: "+2",
    unit: { en: "pts / year", ar: "نقطة / سنوياً" },
    text: {
      en: "Companies that outperformed on growth, profit and ESG delivered 2 percentage points more annual shareholder return than peers that outperformed on financial metrics alone.",
      ar: "حققت الشركات المتفوقة في النمو والربحية وESG عائداً سنوياً للمساهمين أعلى بنقطتين مئويتين من نظيراتها المتفوقة مالياً فقط.",
    },
    color: "#5B49D6",
    href: "https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/the-triple-play-growth-profit-and-sustainability",
  },
];

function Wordmark({ id, active }: { id: "msci" | "bcg" | "mckinsey"; active: boolean }) {
  const tone = active
    ? "text-[#fff]"
    : "text-[#B4B4B4] dark:text-white/30";

  if (id === "msci") {
    return (
      <span
        dir="ltr"
        className={`text-3xl font-semibold tracking-[0.16em] transition-colors duration-500 ${tone}`}
      >
        MSCI
      </span>
    );
  }
  if (id === "bcg") {
    return (
      <span
        dir="ltr"
        className={`flex items-baseline gap-1.5 transition-colors duration-500 ${tone}`}
      >
        <span className="text-4xl font-black tracking-tight">BCG</span>
        <span className="text-xs font-semibold tracking-wider">× WEF</span>
      </span>
    );
  }
  return (
    <span
      dir="ltr"
      className={`font-serif text-xl leading-tight transition-colors duration-500 ${tone}`}
    >
      McKinsey
      <br />
      &amp; Company
    </span>
  );
}

function CountUp({ value, reduce }: { value: string; reduce: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduce) return;
    const nums = value.match(/\d+(?:\.\d+)?/g) || [];
    if (!nums.length) return;
    const parts = value.split(/\d+(?:\.\d+)?/);
    const targets = nums.map(Number);
    const decimals = nums.map((n) => (n.split(".")[1] || "").length);
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min((now - start) / 1500, 1);
      const e = 1 - Math.pow(1 - p, 4);
      setDisplay(
        parts.reduce(
          (acc, part, i) =>
            acc +
            part +
            (i < targets.length ? (targets[i] * e).toFixed(decimals[i]) : ""),
          "",
        ),
      );
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduce]);

  return (
    <span ref={ref} dir="ltr" className="inline-block tabular-nums">
      {display}
    </span>
  );
}

function Cube() {
  return (
    <span className="relative flex h-3 w-3 items-center justify-center">
      <motion.span
        aria-hidden="true"
        className="absolute h-[18px] w-[18px] rounded-[3px] border border-[#0E7A55]/50"
        animate={{ rotate: [45, 225], scale: [0.9, 1.2, 0.9], opacity: [0.7, 0.2, 0.7] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        aria-hidden="true"
        className="block h-2.5 w-2.5 rounded-[2px] bg-gradient-to-br from-[#00E5A0] to-[#00C2FF] shadow-[0_0_12px_rgba(0,229,160,0.6)]"
        animate={{ rotate: [45, 135, 225] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
      />
    </span>
  );
}

function RevealHeading({ text, reduce }: { text: string; reduce: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <h2
      ref={ref}
      aria-label={text}
      className="max-w-3xl text-4xl font-medium leading-[1.1] text-[#141414] dark:text-white md:text-5xl lg:text-6xl rtl:leading-[1.3] ltr:tracking-tight"
    >
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="me-[0.25em] inline-block overflow-hidden py-[0.08em] align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={{ y: reduce ? 0 : "110%" }}
            animate={inView ? { y: 0 } : undefined}
            transition={{ duration: 0.8, delay: i * 0.06, ease }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h2>
  );
}

function LeverCard({
  lever,
  index,
  isAr,
  reduce,
  canHover,
}: {
  lever: (typeof LEVERS)[number];
  index: number;
  isAr: boolean;
  reduce: boolean;
  canHover: boolean;
}) {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const inCenter = useInView(ref, { margin: "-35% 0px -35% 0px" });
  const active = canHover ? hover : inCenter;

  return (
    <motion.div
      ref={ref}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocusCapture={() => setHover(true)}
      onBlurCapture={() => setHover(false)}
      initial={{ opacity: 0, y: reduce ? 0 : 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease }}
      className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-2xl bg-white p-6 shadow-[0_1px_0_rgba(0,0,0,0.04)] dark:bg-[#0E1914] md:min-h-[380px] md:p-8"
    >
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ scaleX: active ? 1 : 0 }}
        transition={{ duration: reduce ? 0 : 0.65, ease }}
        style={{
          backgroundColor: lever.color,
          transformOrigin: isAr ? "100% 50%" : "0% 50%",
        }}
        className="absolute inset-0"
      />

      <div className="relative flex items-start justify-between gap-4">
        <h3
          className={`max-w-[11ch] text-xl font-medium leading-snug transition-colors duration-500 md:text-2xl ${
            active ? "text-[#fff]" : "text-[#141414] dark:text-white"
          }`}
        >
          {t(lever.label)}
        </h3>
        <Wordmark id={lever.key} active={active} />
      </div>

      <div className="relative mt-16 md:mt-0">
        <div
          className={`flex items-end gap-3 font-medium leading-none tracking-tight transition-colors duration-500 ${
            active ? "text-[#fff]" : "text-[#141414] dark:text-white"
          }`}
        >
          <span className="text-6xl lg:text-7xl">
            <CountUp value={lever.value} reduce={reduce} />
          </span>
          {lever.unit && (
            <span className="pb-1.5 text-base font-medium tracking-normal opacity-80">
              {t(lever.unit)}
            </span>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-4 md:min-h-[8.5rem]">
          <p
            className={`max-w-[19rem] text-base leading-relaxed md:min-h-[8.5rem] transition-colors duration-500 ${
              active ? "text-white/90" : "text-[#4A4A4A] dark:text-white/60"
            }`}
          >
            {t(lever.text)}
          </p>

          <a
            href={lever.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t(COPY.learn)} — ${t(lever.label)}`}
            className={`inline-flex items-center gap-3 rounded-full border border-white/80 py-1.5 ps-5 pe-1.5 text-sm font-medium text-[#fff] transition-all duration-500 hover:bg-white/10 ${
              active || !canHover
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-2 opacity-0"
            } ${!canHover && !active ? "border-[#141414]/30 text-[#141414] dark:border-white/30 dark:text-white" : ""}`}
          >
            {t(COPY.learn)}
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white"
              style={{ color: lever.color }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                aria-hidden="true"
                className="rtl:-scale-x-100"
              >
                <path d="M9 6l6 6-6 6" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function GrowthLevers() {
  const { lang, t } = useLang();
  const reduce = !!useReducedMotion();
  const isAr = lang === "ar";
  const [canHover, setCanHover] = useState(true);

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover)").matches);
  }, []);

  return (
    <div
      id="business-case"
      role="region"
      aria-label={t(COPY.label)}
      dir={isAr ? "rtl" : "ltr"}
      className="relative bg-[#F5F5F3] py-16 dark:bg-[#07110D] md:py-24 lg:py-28"
    >
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex items-center gap-4"
        >
          <Cube />
          <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#4A4A4A] dark:text-white/60 rtl:font-sans rtl:tracking-normal">
            {t(COPY.label)}
          </span>
        </motion.div>

        <RevealHeading text={t(COPY.headline)} reduce={reduce} />

        <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3 lg:gap-6">
          {LEVERS.map((lever, i) => (
            <LeverCard
              key={lever.key}
              lever={lever}
              index={i}
              isAr={isAr}
              reduce={reduce}
              canHover={canHover}
            />
          ))}
        </div>

        <p className="mt-8 max-w-4xl text-xs leading-relaxed text-[#6B6B6B] dark:text-white/50">
          {t(COPY.sources)}
        </p>
      </div>
    </div>
  );
}