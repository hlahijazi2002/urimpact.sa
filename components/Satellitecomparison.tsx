"use client";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { content } from "../data/content";
import { Icon } from "@/data/icons";

const ease = [0.22, 1, 0.36, 1] as const;

type Item =
  | (typeof content.satelliteComparison.traditional.items)[number]
  | (typeof content.satelliteComparison.automated.items)[number];

function Cube({ reduce }: { reduce: boolean }) {
  return (
    <span className="relative flex h-3 w-3 items-center justify-center">
      <motion.span
        aria-hidden="true"
        className="absolute h-[18px] w-[18px] rounded-[3px] border border-[#0E7A55]/50 dark:border-[#00E5A0]/50"
        animate={
          reduce
            ? undefined
            : {
                rotate: [45, 225],
                scale: [0.9, 1.2, 0.9],
                opacity: [0.7, 0.2, 0.7],
              }
        }
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        aria-hidden="true"
        className="block h-2.5 w-2.5 rounded-[2px] bg-gradient-to-br from-[#00E5A0] to-[#00C2FF] shadow-[0_0_12px_rgba(0,229,160,0.6)]"
        animate={reduce ? undefined : { rotate: [45, 135, 225] }}
        transition={{
          duration: 3.2,
          repeat: Infinity,
          ease: "easeInOut",
          repeatType: "reverse",
        }}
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

function Row({
  item,
  index,
  reduce,
  good,
}: {
  item: Item;
  index: number;
  reduce: boolean;
  good: boolean;
}) {
  const { t } = useLang();

  return (
    <motion.li
      initial={{ opacity: 0, y: reduce ? 0 : 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.08, ease }}
      className="flex gap-4 py-5 first:pt-0 last:pb-0"
    >
      <span
        className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl ${
          good
            ? "bg-white/15 text-white ring-1 ring-white/25"
            : "bg-[#0B1F1A]/5 text-[#0B1F1A]/55 dark:bg-white/10 dark:text-white/50"
        }`}
      >
        <Icon name={item.icon} size={22} />
      </span>
      <div>
        <p
          className={`text-base font-medium leading-snug md:text-lg ${
            good ? "text-white" : "text-[#141414] dark:text-white"
          }`}
        >
          {t(item.title)}
        </p>
        <p
          className={`mt-1 text-sm leading-relaxed ${
            good ? "text-white/80" : "text-[#4A4A4A] dark:text-white/55"
          }`}
        >
          {t(item.desc)}
        </p>
      </div>
    </motion.li>
  );
}

export default function SatelliteComparison() {
  const { lang, t } = useLang();
  const s = content.satelliteComparison;
  const isAr = lang === "ar";
  const reduce = !!useReducedMotion();

  return (
    <div
      id="comparison"
      role="region"
      aria-label={t(s.sectionLabel)}
      dir={isAr ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#F5F5F3] py-16 transition-colors duration-300 dark:bg-[#07110D] md:py-24 lg:py-28"
    >
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex items-center gap-4"
        >
          <Cube reduce={reduce} />
          <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#4A4A4A] dark:text-[#F2FBF7]/60 rtl:font-sans rtl:tracking-normal">
            {t(s.sectionLabel)}
          </span>
        </motion.div>

        <RevealHeading text={t(s.headline)} reduce={reduce} />

        <div className="relative mt-12 grid gap-5 md:mt-16 lg:grid-cols-2 lg:gap-6">
          {/* Traditional */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.7, ease }}
            className="relative flex flex-col rounded-3xl border border-[#0B1F1A]/10 bg-white p-6 shadow-[0_1px_2px_rgba(11,31,26,0.04)] transition-colors duration-300 dark:border-white/10 dark:bg-[#0E1914] dark:shadow-none md:p-10"
          >
            <div className="mb-8 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1F1A]/10 text-[#0B1F1A]/60 dark:bg-white/10 dark:text-white/60"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </span>
              <h3 className="text-xl font-medium text-[#141414] dark:text-white md:text-2xl">
                {t(s.traditional.title)}
              </h3>
            </div>

            <ul className="divide-y divide-[#0B1F1A]/10 dark:divide-white/10">
              {s.traditional.items.map((item, i) => (
                <Row
                  key={i}
                  item={item}
                  index={i}
                  reduce={reduce}
                  good={false}
                />
              ))}
            </ul>
          </motion.div>

          {/* VS badge (desktop only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#F5F5F3] text-xs font-bold tracking-wider text-[#0B1F1A]/70 ring-1 ring-[#0B1F1A]/15 dark:bg-[#07110D] dark:text-white/70 dark:ring-white/20 lg:flex"
          >
            VS
          </div>

          {/* Automated */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.7, delay: 0.12, ease }}
            className="relative flex flex-col overflow-hidden rounded-3xl bg-[#0E7A55] p-6 shadow-[0_24px_60px_-30px_rgba(14,122,85,0.6)] md:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -end-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl"
            />

            <div className="relative mb-4 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0E7A55]"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                >
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <h3 className="text-xl font-medium text-white md:text-2xl">
                {t(s.automated.title)}
              </h3>
            </div>

            <p className="relative mb-8 max-w-md text-base leading-relaxed text-white/85">
              {t(s.automated.body)}
            </p>

            <ul className="relative divide-y divide-white/15">
              {s.automated.items.map((item, i) => (
                <Row key={i} item={item} index={i} reduce={reduce} good />
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
