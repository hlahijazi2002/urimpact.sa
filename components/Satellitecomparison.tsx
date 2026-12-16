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

function SplitHeading({ text, reduce }: { text: string; reduce: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <h2
      ref={ref}
      aria-label={text}
      className="max-w-3xl text-4xl font-medium leading-[1.1] tracking-tight text-[#0B1F1A] dark:text-white md:text-5xl lg:text-6xl rtl:leading-[1.3] rtl:tracking-normal"
    >
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="me-[0.25em] inline-block overflow-hidden py-[0.15em] align-bottom"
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

const TINT = "bg-[#00E5A0]/[0.12] dark:bg-[#00E5A0]/[0.07]";

function Cell({
  item,
  good,
  label,
}: {
  item?: Item;
  good: boolean;
  label: string;
}) {
  const { t } = useLang();

  return (
    <div
      className={`p-6 md:p-8 ${good ? TINT : ""} ${item ? "" : "max-md:hidden"}`}
    >
      {item && (
        <>
          {/* على الموبايل بنعرف أي عمود هاد */}
          <span
            className={`mb-3 block text-xs font-semibold md:hidden ${
              good
                ? "text-[#0B7A56] dark:text-[#00E5A0]"
                : "text-[#0B1F1A]/50 dark:text-white/50"
            }`}
          >
            {label}
          </span>
          <div className="flex gap-4">
            <span
              className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl ${
                good
                  ? "bg-[#00E5A0]/25 text-[#0B7A56] dark:bg-[#00E5A0]/20 dark:text-[#00E5A0]"
                  : "bg-[#0B1F1A]/5 text-[#0B1F1A]/50 dark:bg-white/10 dark:text-white/50"
              }`}
            >
              <Icon name={item.icon} size={22} />
            </span>
            <div>
              <p className="text-base font-medium leading-snug text-[#0B1F1A] dark:text-white md:text-lg">
                {t(item.title)}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#0B1F1A]/65 dark:text-white/60">
                {t(item.desc)}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function SatelliteComparison() {
  const { lang, t } = useLang();
  const reduce = !!useReducedMotion();
  const isAr = lang === "ar";
  const s = content.satelliteComparison;

  const trad = s.traditional.items;
  const auto = s.automated.items;
  const rows = Math.max(trad.length, auto.length);

  return (
    <section
      id="comparison"
      aria-label={t(s.sectionLabel)}
      dir={isAr ? "rtl" : "ltr"}
      className="relative bg-[#F5F5F3] py-16 dark:bg-[#050D0A] md:py-24 lg:py-28"
    >
      <div className="container-main">
        <p className="mb-6 text-sm font-semibold text-[#0B7A56] dark:text-[#00E5A0]">
          {t(s.sectionLabel)}
        </p>
        <SplitHeading
          key={t(s.headline)}
          text={t(s.headline)}
          reduce={reduce}
        />
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#0B1F1A]/65 dark:text-white/60">
          {t(s.automated.body)}
        </p>

        {/* جدول مقارنة: كل صف بيقارن نقطة وحدة، والعمود الآلي مظلّل */}
        <div className="mt-12 overflow-hidden rounded-3xl bg-white ring-1 ring-[#0B1F1A]/10 dark:bg-white/[0.04] dark:ring-white/10 md:mt-16">
          <ul>
            <li className="grid md:grid-cols-2">
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-3">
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
                  <h3 className="text-xl font-medium text-[#0B1F1A] dark:text-white md:text-2xl">
                    {t(s.traditional.title)}
                  </h3>
                </div>
              </div>
              <div className={`p-6 md:p-8 ${TINT}`}>
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#00E5A0] text-[#04130D]"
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
                  <h3 className="text-xl font-medium text-[#0B1F1A] dark:text-white md:text-2xl">
                    {t(s.automated.title)}
                  </h3>
                </div>
              </div>
            </li>

            {Array.from({ length: rows }).map((_, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6%" }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(i, 4) * 0.05,
                  ease,
                }}
                className="grid border-t border-[#0B1F1A]/10 dark:border-white/10 md:grid-cols-2"
              >
                <Cell
                  item={trad[i]}
                  good={false}
                  label={t(s.traditional.title)}
                />
                <Cell item={auto[i]} good label={t(s.automated.title)} />
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
