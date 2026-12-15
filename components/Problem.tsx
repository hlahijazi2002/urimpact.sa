"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { content } from "../data/content";
import { Icon } from "@/data/icons";

const ease = [0.22, 1, 0.36, 1] as const;

type Card = (typeof content.problem.cards)[number];

function RevealHeading({ text, reduce }: { text: string; reduce: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <h2
      ref={ref}
      aria-label={text}
      className="text-4xl font-black leading-[1.12] text-[#0B1F1A] transition-colors duration-300 dark:text-white md:text-5xl lg:text-6xl rtl:leading-[1.3]"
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

function ProblemCard({
  card,
  index,
  isAr,
  reduce,
  canHover,
  title,
  desc,
  more,
}: {
  card: Card;
  index: number;
  isAr: boolean;
  reduce: boolean;
  canHover: boolean;
  title: string;
  desc: string;
  more: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const inCenter = useInView(ref, { margin: "-35% 0px -35% 0px" });
  const active = canHover ? hover : inCenter;
  const number = (index + 1).toLocaleString(isAr ? "ar-SA" : "en-US", {
    minimumIntegerDigits: 2,
  });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onMouseMove={onMove}
      onFocusCapture={() => setHover(true)}
      onBlurCapture={() => setHover(false)}
      initial={{ opacity: 0, y: reduce ? 0 : 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease }}
      className={`relative flex min-h-[320px] flex-col overflow-hidden rounded-3xl border bg-white p-7 shadow-[0_1px_2px_rgba(11,31,26,0.04)] transition-[colors,box-shadow] duration-500 [--glow:rgba(0,168,120,0.12)] dark:bg-white/5 dark:shadow-none dark:[--glow:rgba(0,229,160,0.16)] md:p-8 ${
        active
          ? "border-[#00A878]/50 shadow-[0_16px_40px_-16px_rgba(0,168,120,0.35)] dark:border-[#00E5A0]/40 dark:shadow-none"
          : "border-[#0B1F1A]/10 dark:border-white/10"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: active ? 1 : 0,
          background:
            "radial-gradient(280px circle at var(--mx, 50%) var(--my, 0%), var(--glow), transparent 70%)",
        }}
      />
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ scaleX: active ? 1 : 0 }}
        transition={{ duration: 0.6, ease }}
        style={{ transformOrigin: isAr ? "100% 50%" : "0% 50%" }}
        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00E5A0] to-[#00C2FF] rtl:bg-gradient-to-l"
      />

      <div className="relative flex items-start justify-between">
        <span
          className={`text-[#00A878] transition-transform duration-500 dark:text-[#00E5A0] ${
            active ? "-translate-y-1 scale-110" : ""
          }`}
        >
          <Icon name={card.icon} size={30} />
        </span>
        <span
          dir="ltr"
          className={`text-5xl font-black tabular-nums transition-colors duration-500 md:text-6xl ${
            active
              ? "text-[#00A878] dark:text-[#00E5A0]"
              : "text-[#0B1F1A]/15 dark:text-white/20"
          }`}
        >
          {number}
        </span>
      </div>

      <h3 className="relative mt-10 text-xl font-bold text-[#0B1F1A] transition-colors duration-300 dark:text-white md:text-2xl">
        {title}
      </h3>
      <p className="relative mt-3 text-sm leading-relaxed text-[#0B1F1A]/65 transition-colors duration-300 dark:text-white/60 md:text-base">
        {desc}
      </p>

      <a
        href="#platform"
        className={`relative mt-auto inline-flex items-center gap-2 rounded pt-8 text-sm font-medium text-[#007A56] transition-all duration-500 focus-visible:translate-y-0 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00A878] dark:text-[#00E5A0] dark:focus-visible:outline-[#00E5A0] ${
          active || !canHover
            ? "translate-y-0 opacity-100"
            : "translate-y-2 opacity-0"
        }`}
      >
        {more}
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          aria-hidden="true"
          className="rtl:-scale-x-100"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </a>
    </motion.div>
  );
}

export default function Problem() {
  const { lang, t } = useLang();
  const reduce = !!useReducedMotion();
  const p = content.problem;
  const isAr = lang === "ar";
  const [canHover, setCanHover] = useState(true);

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover)").matches);
  }, []);

  const more = isAr ? "اعرف المزيد" : "Learn more";

  return (
    <section
      id="problem"
      dir={isAr ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#EEF3F0] py-16 transition-colors duration-300 dark:bg-[#050D0A] md:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 text-[#00875F] opacity-[0.06] dark:text-[#00E5A0] dark:opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -top-40 end-[-10%] h-[480px] w-[480px] rounded-full bg-[#00E5A0]/20 blur-3xl dark:bg-[#00E5A0]/10"
      />
      <div
        aria-hidden="true"
        className="absolute start-1/2 top-0 h-24 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#00A878]/40 to-transparent dark:via-[#00E5A0]/30"
      />

      <div className="container-main relative">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex items-center gap-4"
        >
          <span className="relative flex h-3 w-3 items-center justify-center">
            <motion.span
              aria-hidden="true"
              className="absolute h-[18px] w-[18px] rounded-[3px] border border-[#00A878]/60 dark:border-[#00E5A0]/50"
              animate={
                reduce
                  ? undefined
                  : {
                      rotate: [45, 225],
                      scale: [0.9, 1.2, 0.9],
                      opacity: [0.7, 0.2, 0.7],
                    }
              }
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.span
              aria-hidden="true"
              className="block h-2.5 w-2.5 rounded-[2px] bg-gradient-to-br from-[#00E5A0] to-[#00C2FF] shadow-[0_0_14px_rgba(0,229,160,0.7)]"
              animate={reduce ? undefined : { rotate: [45, 135, 225] }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut",
                repeatType: "reverse",
              }}
            />
          </span>
          <span className="text-sm font-semibold uppercase tracking-widest text-[#007A56] dark:text-[#00E5A0]">
            {t(p.sectionLabel)}
          </span>
        </motion.div>

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <RevealHeading text={t(p.headline)} reduce={reduce} />
          </div>

          <motion.p
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="text-lg leading-relaxed text-[#0B1F1A]/65 dark:text-white/60 lg:col-span-5 lg:pt-3"
          >
            {t(p.body)}
          </motion.p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-4 lg:gap-5">
          {p.cards.map((card, i) => (
            <ProblemCard
              key={i}
              card={card}
              index={i}
              isAr={isAr}
              reduce={reduce}
              canHover={canHover}
              title={t(card.title)}
              desc={t(card.desc)}
              more={more}
            />
          ))}
        </div>

        <motion.a
          href="#platform"
          initial={{ opacity: 0, y: reduce ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="group mt-14 flex items-center justify-between gap-6 border-t border-[#0B1F1A]/10 pt-10 dark:border-white/10 md:mt-20"
        >
          <span className="max-w-3xl text-2xl font-bold leading-snug text-[#0B1F1A] transition-colors duration-300 group-hover:text-[#007A56] dark:text-white dark:group-hover:text-[#00E5A0] md:text-4xl">
            {t(p.transition)}
          </span>
          <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00E5A0] to-[#00C2FF] text-[#04130D] transition-transform duration-300 group-hover:scale-110 md:h-16 md:w-16">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </motion.a>
      </div>
    </section>
  );
}
