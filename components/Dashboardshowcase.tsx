"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type PanInfo,
} from "framer-motion";
import { useLang } from "../context/LangContext";

const ease = [0.22, 1, 0.36, 1] as const;
const AUTOPLAY_MS = 9000;

type L = { en: string; ar: string };
type TabId =
  | "dashboard"
  | "ghg"
  | "decarb"
  | "esg"
  | "gap"
  | "business"
  | "supply";

const svgProps = {
  width: 14,
  height: 14,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  "aria-hidden": true,
} as const;

const TABS: { id: TabId; label: L; desc: L; icon: React.ReactNode }[] = [
  {
    id: "dashboard",
    label: { en: "Overview", ar: "نظرة عامة" },
    desc: {
      en: "Executive ESG & emissions dashboard",
      ar: "لوحة ESG والانبعاثات التنفيذية",
    },
    icon: (
      <svg {...svgProps}>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    id: "ghg",
    label: { en: "GHG Module", ar: "وحدة الغازات الدفيئة" },
    desc: {
      en: "Scope 1, 2 & 3 emissions tracking",
      ar: "تتبع انبعاثات النطاق 1 و2 و3",
    },
    icon: (
      <svg {...svgProps}>
        <path d="M2 20h20M6 20V10l6-6 6 6v10" />
      </svg>
    ),
  },
  {
    id: "decarb",
    label: { en: "Net Zero Roadmap", ar: "خارطة صفر الكربون" },
    desc: {
      en: "Decarbonization planning & initiatives",
      ar: "تخطيط إزالة الكربون والمبادرات",
    },
    icon: (
      <svg {...svgProps}>
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    id: "esg",
    label: { en: "ESG Scorecard", ar: "بطاقة ESG" },
    desc: {
      en: "Environmental, social & governance KPIs",
      ar: "مؤشرات الأداء البيئية والاجتماعية والحوكمة",
    },
    icon: (
      <svg {...svgProps}>
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    id: "gap",
    label: { en: "Gap Analysis", ar: "تحليل الفجوات" },
    desc: {
      en: "Compliance gaps & improvement priorities",
      ar: "فجوات الامتثال وأولويات التحسين",
    },
    icon: (
      <svg {...svgProps}>
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
  {
    id: "business",
    label: { en: "Business Sustainability", ar: "استدامة الأعمال" },
    desc: {
      en: "Strategic sustainability performance metrics",
      ar: "مقاييس الأداء الاستراتيجي للاستدامة",
    },
    icon: (
      <svg {...svgProps}>
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
  {
    id: "supply",
    label: { en: "Supply Chain", ar: "سلسلة التوريد" },
    desc: {
      en: "Supplier sustainability tracker",
      ar: "تتبع استدامة الموردين",
    },
    icon: (
      <svg {...svgProps}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
];

const UI = {
  label: { en: "Live Platform", ar: "المنصة الحية" },
  headline: {
    en: "Visualize Sustainability in Real Time",
    ar: "تصوّر الاستدامة في الوقت الفعلي",
  },
  body: {
    en: "Explore URIMPACT's dashboards — from carbon emissions and decarbonization roadmaps to gap analysis and supplier assessments.",
    ar: "استكشف لوحات تحكم URIMPACT — من تتبع انبعاثات الكربون إلى خطط إزالة الكربون وتقييم الموردين وتحليل الفجوات.",
  },
  cta: { en: "Get Full Platform Access", ar: "احجز عرضك التجريبي الآن" },
  expand: { en: "Tap to view", ar: "اضغط للعرض" },
  swipe: { en: "Swipe to explore", ar: "اسحب للتنقل" },
};

function Cube({ reduce }: { reduce: boolean }) {
  return (
    <span className="relative flex h-3 w-3 items-center justify-center">
      <motion.span
        aria-hidden="true"
        className="absolute h-[18px] w-[18px] rounded-[3px] border border-[#0E7A55]/50 dark:border-[#2FF0B0]/50"
        animate={
          reduce
            ? undefined
            : { rotate: [45, 225], scale: [0.9, 1.2, 0.9], opacity: [0.7, 0.2, 0.7] }
        }
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        aria-hidden="true"
        className="block h-2.5 w-2.5 rounded-[2px] bg-gradient-to-br from-[#00E5A0] to-[#00C2FF] shadow-[0_0_14px_rgba(0,229,160,0.7)]"
        animate={reduce ? undefined : { rotate: [45, 135, 225] }}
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
      className="max-w-3xl text-4xl font-medium leading-[1.1] text-[#141414] transition-colors duration-300 dark:text-[#F2FBF7] md:text-5xl lg:text-6xl rtl:leading-[1.3] ltr:tracking-tight"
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

export default function DashboardShowcase() {
  const { lang, t } = useLang();
  const isAr = lang === "ar";
  const reduce = !!useReducedMotion();

  const sectionRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(sectionRef, { margin: "-20% 0px -20% 0px" });

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const [canHover, setCanHover] = useState(true);
  const [desktop, setDesktop] = useState(false);

  const total = TABS.length;
  const tab = TABS[index];
  const running = autoPlay && !paused && inView && !reduce;

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover)").matches);
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setIndex((p) => (p + 1) % total), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [running, total]);

  useEffect(() => {
    const list = listRef.current;
    const el = tabRefs.current[index];
    if (!list || !el || list.scrollWidth <= list.clientWidth) return;
    const left = el.offsetLeft - (list.clientWidth - el.clientWidth) / 2;
    list.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  }, [index, reduce]);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start 96%", "center 60%"],
  });
  const tilt = desktop && !reduce;
  const rotateX = useTransform(scrollYProgress, [0, 1], [tilt ? 14 : 0, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [tilt ? 0.93 : 1, 1]);
  const lift = useTransform(scrollYProgress, [0, 1], [tilt ? 48 : 0, 0]);

  const go = (next: number) => {
    setIndex((next + total) % total);
    setAutoPlay(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const forward = isAr ? "ArrowLeft" : "ArrowRight";
    const backward = isAr ? "ArrowRight" : "ArrowLeft";
    let next: number | null = null;
    if (e.key === forward) next = index + 1;
    else if (e.key === backward) next = index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = total - 1;
    if (next === null) return;
    e.preventDefault();
    const target = (next + total) % total;
    go(target);
    tabRefs.current[target]?.focus();
  };

  const onPanEnd = (_: unknown, info: PanInfo) => {
    if (canHover) return;
    const { x, y } = info.offset;
    if (Math.abs(x) < 60 || Math.abs(x) < Math.abs(y) * 1.5) return;
    const dir = x < 0 ? 1 : -1;
    go(index + (isAr ? -dir : dir));
  };

  return (
    <div
      ref={sectionRef}
      id="showcase"
      role="region"
      aria-label={t(UI.label)}
      dir={isAr ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#F5F5F3] py-16 transition-colors duration-300 dark:bg-[#07140F] md:py-24 lg:py-28"
    >
      {/* Decorative background: dark mode only */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden opacity-[0.03] dark:block"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,229,160,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,160,1) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <motion.div
        aria-hidden="true"
        animate={reduce ? undefined : { x: [0, 60, 0], y: [0, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute start-[10%] top-[18%] hidden h-[420px] w-[420px] rounded-full bg-[#00E5A0]/10 blur-3xl dark:block"
      />
      <motion.div
        aria-hidden="true"
        animate={reduce ? undefined : { x: [0, -60, 0], y: [0, -30, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[8%] end-[8%] hidden h-[400px] w-[400px] rounded-full bg-[#00C2FF]/10 blur-3xl dark:block"
      />

      <div className="container-main relative">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex items-center gap-4"
        >
          <Cube reduce={reduce} />
          <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#4A4A4A] dark:text-[#F2FBF7]/70 rtl:font-sans rtl:tracking-normal">
            {t(UI.label)}
          </span>
        </motion.div>

        <RevealHeading text={t(UI.headline)} reduce={reduce} />

        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-[#4A4A4A] dark:text-[#F2FBF7]/65"
        >
          {t(UI.body)}
        </motion.p>

        <div className="mt-10 md:mt-14">
          <div
            ref={listRef}
            role="tablist"
            aria-label={t(UI.label)}
            onKeyDown={onKeyDown}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            className="-mx-[clamp(1.5rem,4vw,5rem)] flex snap-x gap-2 overflow-x-auto px-[clamp(1.5rem,4vw,5rem)] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-lg:[mask-image:linear-gradient(90deg,transparent,#000_20px,#000_calc(100%-20px),transparent)] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {TABS.map((tb, i) => {
              const on = i === index;
              return (
                <button
                  key={tb.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`dash-tab-${tb.id}`}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  aria-controls="dash-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => go(i)}
                  className={`relative flex flex-shrink-0 snap-center items-center gap-2 overflow-hidden rounded-xl px-4 py-2.5 text-xs font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A878] dark:focus-visible:ring-[#2FF0B0] ${
                    on
                      ? "bg-[#00E5A0] text-[#04130D] shadow-[0_6px_18px_-6px_rgba(0,168,120,0.5)] dark:shadow-[0_0_24px_rgba(0,229,160,0.35)]"
                      : "bg-white text-[#0B1F1A]/70 ring-1 ring-[#0B1F1A]/10 hover:bg-[#0B1F1A]/5 hover:text-[#0B1F1A] dark:bg-[#F2FBF7]/10 dark:text-[#F2FBF7]/70 dark:ring-[#F2FBF7]/15 dark:hover:bg-[#F2FBF7]/15 dark:hover:text-[#F2FBF7]"
                  }`}
                >
                  {tb.icon}
                  <span>{t(tb.label)}</span>
                  {on && running && (
                    <motion.span
                      key={index}
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                      style={{ transformOrigin: isAr ? "100% 50%" : "0% 50%" }}
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-[#04130D]/35"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="mt-4 min-h-[1.5rem] text-sm text-[#4A4A4A] dark:text-[#F2FBF7]/55"
          >
            {t(tab.desc)}
            {!canHover && (
              <span className="ms-3 text-xs text-[#4A4A4A]/70 dark:text-[#F2FBF7]/40 lg:hidden">
                · {t(UI.swipe)}
              </span>
            )}
          </p>
        </div>

        <div ref={frameRef} className="mt-6" style={{ perspective: 1400 }}>
          <motion.div
            style={{ rotateX, scale, y: lift, transformOrigin: "50% 100%" }}
            className="relative overflow-hidden rounded-2xl bg-white shadow-[0_30px_80px_-30px_rgba(11,31,26,0.35)] ring-1 ring-[#0B1F1A]/10 transition-colors duration-300 dark:bg-[#0D1F18] dark:shadow-[0_40px_120px_-30px_rgba(0,229,160,0.25)] dark:ring-[#F2FBF7]/15"
          >
            <div className="flex items-center gap-3 border-b border-[#0B1F1A]/10 bg-[#EDF1EF] px-4 py-3 transition-colors duration-300 dark:border-[#F2FBF7]/10 dark:bg-[#0D1F18] md:px-5">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
                <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
                <span className="h-3 w-3 rounded-full bg-[#28C840]" />
              </div>
              <div className="flex flex-1 justify-center">
                <div
                  dir="ltr"
                  className="flex w-full max-w-xs items-center justify-center gap-2 rounded-lg bg-white px-4 py-1.5 text-xs text-[#0B1F1A]/55 ring-1 ring-[#0B1F1A]/10 dark:bg-[#F2FBF7]/5 dark:text-[#F2FBF7]/45 dark:ring-[#F2FBF7]/10"
                >
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  app.urimpact.sa/{tab.id}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#00A878] dark:bg-[#2FF0B0]" />
                <span className="text-[10px] font-bold tracking-widest text-[#0E7A55] dark:text-[#2FF0B0]">
                  LIVE
                </span>
              </div>
            </div>

            <motion.div
              id="dash-panel"
              role="tabpanel"
              aria-labelledby={`dash-tab-${tab.id}`}
              onPanEnd={onPanEnd}
              style={{ touchAction: "pan-y" }}
              className="relative h-[300px] overflow-hidden bg-[#F5F8F7] sm:h-[430px] lg:h-[580px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab.id}
                  initial={{ opacity: 0, y: reduce ? 0 : 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduce ? 0 : -10 }}
                  transition={{ duration: 0.35, ease }}
                  className="absolute inset-0"
                >
                  <Image
                    src={`/dash-${tab.id}.webp`}
                    alt={`URIMPACT ${tab.label.en} dashboard`}
                    fill
                    className="object-cover object-top"
                    priority={tab.id === "dashboard"}
                    sizes="(max-width: 1280px) 100vw, 1200px"
                  />
                </motion.div>
              </AnimatePresence>

              <a
                href={`/dash-${tab.id}.webp`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t(UI.expand)}
                className="absolute end-3 top-3 z-10 flex items-center gap-1.5 rounded-lg bg-black/45 px-3 py-1.5 text-[11px] font-medium text-[#F2FBF7]/85 ring-1 ring-[#F2FBF7]/20 backdrop-blur-sm md:hidden"
              >
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  aria-hidden="true"
                >
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
                {t(UI.expand)}
              </a>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-white/85 to-transparent dark:from-[#07140F]/85"
              />

              <div className="absolute inset-x-0 bottom-5 z-20 flex justify-center">
                <Link
                  href="/demo"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#00E5A0] py-2 pe-2 ps-5 text-sm font-bold text-[#04130D] shadow-[0_8px_30px_-6px_rgba(0,229,160,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#33F0B5]"
                >
                  {t(UI.cta)}
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#04130D] text-[#00E5A0] transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      aria-hidden="true"
                      className="rtl:-scale-x-100"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}