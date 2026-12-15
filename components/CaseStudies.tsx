"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import { useLang } from "../context/LangContext";
import { content } from "../data/content";

const ease = [0.22, 1, 0.36, 1] as const;
const BACKGROUND = "/hero-poster.jpg";
const AUTOPLAY_MS = 6000;

const UI = {
  hint: { en: "Select your industry", ar: "اختر قطاعك" },
  swipe: { en: "Swipe to explore", ar: "اسحب للتنقل" },
  challenge: { en: "The Challenge", ar: "التحدي" },
  solution: { en: "The Solution", ar: "الحل" },
  results: { en: "The Results", ar: "النتائج" },
  tagline: { en: "Measure. Manage. Mitigate.", ar: "قِس. أدِر. خفّف." },
  note: {
    en: "* These outcomes are based on pilot initiatives and use-case simulations",
    ar: "* تعتمد هذه النتائج على مبادرات تجريبية ومحاكاة حالات الاستخدام",
  },
};

const TILES = [
  { en: "Measure", ar: "قِس", cx: 125, cy: 100 },
  { en: "Manage", ar: "أدِر", cx: 275, cy: 100 },
  { en: "Mitigate", ar: "خفّف", cx: 200, cy: 60 },
  { en: "Report", ar: "أفصِح", cx: 200, cy: 140 },
];

function diamond(cx: number, cy: number) {
  const w = 70;
  const h = 37;
  return `${cx},${cy - h} ${cx + w},${cy} ${cx},${cy + h} ${cx - w},${cy}`;
}

function RevealHeading({ text, reduce }: { text: string; reduce: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <h2
      ref={ref}
      aria-label={text}
      className="max-w-3xl text-4xl font-medium leading-[1.1] text-[#F2FBF7] md:text-5xl lg:text-6xl rtl:leading-[1.3] ltr:tracking-tight"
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

function Cube() {
  return (
    <span className="relative flex h-3 w-3 items-center justify-center">
      <motion.span
        aria-hidden="true"
        className="absolute h-[18px] w-[18px] rounded-[3px] border border-[#2FF0B0]/50"
        animate={{ rotate: [45, 225], scale: [0.9, 1.2, 0.9], opacity: [0.7, 0.2, 0.7] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        aria-hidden="true"
        className="block h-2.5 w-2.5 rounded-[2px] bg-gradient-to-br from-[#00E5A0] to-[#00C2FF] shadow-[0_0_14px_rgba(0,229,160,0.7)]"
        animate={{ rotate: [45, 135, 225] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
      />
    </span>
  );
}

function Flow({ isAr, reduce }: { isAr: boolean; reduce: boolean }) {
  return (
    <div aria-hidden="true" className="relative h-px w-full bg-[#F2FBF7]/25">
      {!reduce && (
        <motion.span
          className="absolute -top-[2px] h-[5px] w-[5px] rounded-full bg-[#2FF0B0] shadow-[0_0_10px_#2FF0B0]"
          animate={{ left: isAr ? ["100%", "0%"] : ["0%", "100%"] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
        />
      )}
    </div>
  );
}

function Hub({ isAr, reduce }: { isAr: boolean; reduce: boolean }) {
  return (
    <div className="hidden flex-col items-center lg:flex">
      <div className="mb-3 rounded-xl bg-[#07140F]/70 px-5 py-2.5 ring-1 ring-[#F2FBF7]/20 backdrop-blur-xl">
        <Image
          src="/logo-dark.png"
          alt="URIMPACT"
          width={110}
          height={26}
          className="h-5 w-auto object-contain"
        />
      </div>

      <svg
        viewBox="40 10 320 190"
        className="w-[340px] max-w-full"
        role="img"
        aria-label="Measure, Manage, Mitigate, Report"
      >
        {TILES.map((tile, i) => (
          <g key={tile.en}>
            <motion.polygon
              points={diamond(tile.cx, tile.cy)}
              fill="#2FF0B0"
              stroke="rgba(242,251,247,0.45)"
              strokeWidth="1"
              initial={{ fillOpacity: 0.12 }}
              animate={reduce ? { fillOpacity: 0.2 } : { fillOpacity: [0.12, 0.5, 0.12] }}
              transition={{
                duration: 2.4,
                delay: i * 0.6,
                repeat: Infinity,
                repeatDelay: 0.6,
                ease: "easeInOut",
              }}
            />
            <text
              x={tile.cx}
              y={tile.cy + 1}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#F2FBF7"
              fontSize={isAr ? 15 : 13}
              fontWeight={600}
            >
              {isAr ? tile.ar : tile.en}
            </text>
          </g>
        ))}
      </svg>

      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F2FBF7]/70 rtl:font-sans rtl:tracking-normal">
        {isAr ? UI.tagline.ar : UI.tagline.en}
      </p>
    </div>
  );
}

function MobileHub({ isAr, reduce }: { isAr: boolean; reduce: boolean }) {
  return (
    <div className="flex flex-col items-center lg:hidden" aria-hidden="true">
      <div className="h-5 w-px bg-[#F2FBF7]/25" />
      <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl bg-[#07140F]/50 px-3 py-3 ring-1 ring-[#F2FBF7]/15 backdrop-blur-md">
        {TILES.map((tile, i) => (
          <motion.span
            key={tile.en}
            initial={false}
            animate={
              reduce
                ? undefined
                : {
                    backgroundColor: [
                      "rgba(47,240,176,0.12)",
                      "rgba(47,240,176,0.5)",
                      "rgba(47,240,176,0.12)",
                    ],
                  }
            }
            transition={{
              duration: 2.4,
              delay: i * 0.6,
              repeat: Infinity,
              repeatDelay: 0.6,
              ease: "easeInOut",
            }}
            className="rounded-lg px-3 py-1.5 text-xs font-semibold text-[#F2FBF7] ring-1 ring-[#F2FBF7]/25"
            style={{ backgroundColor: "rgba(47,240,176,0.12)" }}
          >
            {isAr ? tile.ar : tile.en}
          </motion.span>
        ))}
      </div>
      <div className="h-5 w-px bg-[#F2FBF7]/25" />
    </div>
  );
}

export default function CaseStudies() {
  const { lang, t } = useLang();
  const cs = content.caseStudies;
  const isAr = lang === "ar";
  const reduce = !!useReducedMotion();
  const total = cs.cases.length;

  const sectionRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(sectionRef, { margin: "-15% 0px -15% 0px" });

  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const [canHover, setCanHover] = useState(true);

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover)").matches);
  }, []);

  const running = autoPlay && !isPaused && inView && !reduce;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setActive((p) => (p + 1) % total), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [running, total]);

  useEffect(() => {
    const list = listRef.current;
    const tab = tabRefs.current[active];
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    const left = tab.offsetLeft - (list.clientWidth - tab.clientWidth) / 2;
    list.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  const go = (index: number) => {
    setActive((index + total) % total);
    setAutoPlay(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const forward = isAr ? "ArrowLeft" : "ArrowRight";
    const backward = isAr ? "ArrowRight" : "ArrowLeft";
    let next: number | null = null;
    if (e.key === forward || e.key === "ArrowDown") next = active + 1;
    else if (e.key === backward || e.key === "ArrowUp") next = active - 1;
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
    go(active + (isAr ? -dir : dir));
  };

  return (
    <div
      ref={sectionRef}
      id="caseStudies"
      role="region"
      aria-label={t(cs.sectionLabel)}
      dir={isAr ? "rtl" : "ltr"}
      className="relative overflow-hidden py-14 md:py-24 lg:py-28"
      style={{ backgroundColor: "#050D0A" }}
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        animate={reduce ? undefined : { scale: [1, 1.07] }}
        transition={{ duration: 26, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      >
        <Image
          src={BACKGROUND}
          alt=""
          fill
          sizes="100vw"
          quality={70}
          className="object-cover"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(5,13,10,0.9) 0%, rgba(5,13,10,0.66) 55%, rgba(5,13,10,0.8) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40"
        style={{ background: "linear-gradient(to top, rgba(5,13,10,0.9), transparent)" }}
      />

      <div className="container-main relative">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex items-center gap-4"
        >
          <Cube />
          <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#F2FBF7]/80 rtl:font-sans rtl:tracking-normal">
            {t(cs.sectionLabel)}
          </span>
        </motion.div>

        <RevealHeading text={t(cs.headline)} reduce={reduce} />

        <div className="mt-10 grid gap-6 md:mt-16 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
          <div className="min-w-0">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2FF0B0] rtl:font-sans rtl:tracking-normal md:mb-4">
              {t(UI.hint)}
            </p>
            <div
              ref={listRef}
              role="tablist"
              aria-orientation="vertical"
              onKeyDown={onKeyDown}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocusCapture={() => setIsPaused(true)}
              onBlurCapture={() => setIsPaused(false)}
              className="-mx-[clamp(1.5rem,4vw,5rem)] flex snap-x gap-2 overflow-x-auto px-[clamp(1.5rem,4vw,5rem)] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-lg:[mask-image:linear-gradient(90deg,transparent,#000_20px,#000_calc(100%-20px),transparent)] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {cs.cases.map((c, i) => {
                const on = active === i;
                return (
                  <button
                    key={i}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    id={`case-tab-${i}`}
                    role="tab"
                    type="button"
                    aria-selected={on}
                    aria-controls={`case-panel-${i}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => go(i)}
                    className={`relative flex min-w-[168px] flex-shrink-0 snap-center items-center gap-3 overflow-hidden rounded-2xl px-4 py-3.5 text-start backdrop-blur-md transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2FF0B0] lg:min-w-0 lg:gap-4 lg:py-4 lg:backdrop-blur-xl ${
                      on
                        ? "bg-[#2FF0B0]/20 ring-1 ring-[#2FF0B0]/60"
                        : "bg-[#F2FBF7]/10 ring-1 ring-[#F2FBF7]/15 hover:bg-[#F2FBF7]/15"
                    }`}
                  >
                    <span
                      dir="ltr"
                      className={`font-mono text-xs tabular-nums ${
                        on ? "text-[#2FF0B0]" : "text-[#F2FBF7]/50"
                      }`}
                    >
                      {(i + 1).toLocaleString(isAr ? "ar-SA" : "en-US", {
                        minimumIntegerDigits: 2,
                      })}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        on ? "text-[#F2FBF7]" : "text-[#F2FBF7]/75"
                      }`}
                    >
                      {t(c.industry)}
                    </span>
                    {on && running && (
                      <motion.span
                        key={active}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                        style={{ transformOrigin: isAr ? "100% 50%" : "0% 50%" }}
                        className="absolute inset-x-0 bottom-0 h-[3px] bg-[#2FF0B0]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
            {!canHover && (
              <p className="mt-2 text-center text-[11px] text-[#F2FBF7]/50 lg:hidden">
                {t(UI.swipe)}
              </p>
            )}
          </div>

          <motion.div
            onPanEnd={onPanEnd}
            style={{ touchAction: "pan-y" }}
            className="grid min-w-0"
          >
            {cs.cases.map((c, i) => {
              const on = i === active;
              return (
                <motion.div
                  key={i}
                  id={`case-panel-${i}`}
                  role="tabpanel"
                  aria-labelledby={`case-tab-${i}`}
                  aria-hidden={!on}
                  initial={false}
                  animate={
                    on
                      ? { opacity: 1, y: 0, visibility: "visible" }
                      : {
                          opacity: 0,
                          y: reduce ? 0 : 12,
                          transitionEnd: { visibility: "hidden" },
                        }
                  }
                  transition={{ duration: 0.45, ease, delay: on ? 0.12 : 0 }}
                  style={{ pointerEvents: on ? "auto" : "none" }}
                  className="col-start-1 row-start-1 grid gap-4 lg:grid-cols-[minmax(0,1fr)_48px_auto_48px_minmax(0,1fr)] lg:items-center lg:gap-0"
                >
                  <div className="rounded-3xl bg-[#07140F]/60 p-5 ring-1 ring-[#F2FBF7]/15 backdrop-blur-md md:p-7 lg:backdrop-blur-xl">
                    <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2FF0B0] rtl:font-sans rtl:tracking-normal">
                      {t(UI.challenge)}
                    </div>
                    <p className="text-sm leading-relaxed text-[#F2FBF7]/85 md:text-base">
                      {t(c.challenge)}
                    </p>
                  </div>

                  <MobileHub isAr={isAr} reduce={reduce || !on} />

                  <div className="hidden lg:block">
                    <Flow isAr={isAr} reduce={reduce || !on} />
                  </div>

                  <Hub isAr={isAr} reduce={reduce || !on} />

                  <div className="relative hidden h-full lg:block" aria-hidden="true">
                    <div className="absolute start-0 top-1/2 h-px w-1/2 bg-[#F2FBF7]/25" />
                    <div className="absolute inset-y-[calc(25%-6px)] start-1/2 w-px bg-[#F2FBF7]/25" />
                    <div className="absolute end-0 top-[calc(25%-6px)] h-px w-1/2 bg-[#F2FBF7]/25" />
                    <div className="absolute end-0 top-[calc(75%+6px)] h-px w-1/2 bg-[#F2FBF7]/25" />
                  </div>

                  <div className="grid gap-4 lg:grid-rows-2 lg:gap-6">
                    <div className="rounded-3xl bg-[#07140F]/60 p-5 ring-1 ring-[#00C2FF]/30 backdrop-blur-md md:p-7 lg:backdrop-blur-xl">
                      <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2FF0B0] rtl:font-sans rtl:tracking-normal">
                        {t(UI.solution)}
                      </div>
                      <p className="text-sm leading-relaxed text-[#F2FBF7]/85 md:text-base">
                        {t(c.solution)}
                      </p>
                    </div>

                    <div className="rounded-3xl bg-[#07140F]/60 p-5 ring-1 ring-[#2FF0B0]/40 backdrop-blur-md md:p-7 lg:backdrop-blur-xl">
                      <div className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2FF0B0] rtl:font-sans rtl:tracking-normal">
                        {t(UI.results)}
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {[c.stat1, c.stat2].map((stat, k) => (
                          <div key={k}>
                            <div className="text-xl font-bold leading-snug text-[#2FF0B0]">
                              {t(stat.label)}
                            </div>
                            <div className="mt-1 text-xs leading-snug text-[#F2FBF7]/70">
                              {t(stat.value)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <p className="mt-8 text-xs text-[#F2FBF7]/50 md:mt-10">{t(UI.note)}</p>
      </div>
    </div>
  );
}