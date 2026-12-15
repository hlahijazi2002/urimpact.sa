"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { content } from "../data/content";
import { Icon } from "../data/icons";

const ease = [0.22, 1, 0.36, 1] as const;
const BACKGROUND = "/hero-5-poster.jpg";

const ZONES = [
  {
    icon: "tree" as const,
    color: "#0E7A55",
    colorDark: "#2FF0B0",
    title: { en: "Urban Landscaping", ar: "التشجير والتنسيق الحضري" },
    desc: {
      en: "Greening urban spaces to reduce heat and improve air quality.",
      ar: "تخضير المساحات الحضرية لتقليل الحرارة وتحسين جودة الهواء.",
    },
  },
  {
    icon: "globe" as const,
    color: "#2E9E4F",
    colorDark: "#4ADE80",
    title: { en: "Biodiversity Restoration", ar: "استعادة التنوع البيولوجي" },
    desc: {
      en: "Restoring native habitats to support local ecosystems.",
      ar: "استعادة الموائل الأصلية لدعم الأنظمة البيئية المحلية.",
    },
  },
  {
    icon: "water-drop" as const,
    color: "#0A6B8A",
    colorDark: "#22D3EE",
    title: { en: "Carbon Sink Enhancement", ar: "تعزيز مصارف الكربون" },
    desc: {
      en: "Strengthening natural carbon capture through targeted land initiatives.",
      ar: "تعزيز الامتصاص الطبيعي للكربون عبر مبادرات أرضية مستهدفة.",
    },
  },
];

const UI = {
  cta: { en: "Request a demo", ar: "اطلب عرضاً" },
};

function Cube() {
  return (
    <span className="relative flex h-3 w-3 items-center justify-center">
      <motion.span
        aria-hidden="true"
        className="absolute h-[18px] w-[18px] rounded-[3px] border border-[#0E7A55]/50 dark:border-[#2FF0B0]/50"
        animate={{
          rotate: [45, 225],
          scale: [0.9, 1.2, 0.9],
          opacity: [0.7, 0.2, 0.7],
        }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        aria-hidden="true"
        className="block h-2.5 w-2.5 rounded-[2px] bg-gradient-to-br from-[#00E5A0] to-[#00C2FF] shadow-[0_0_14px_rgba(0,229,160,0.7)]"
        animate={{ rotate: [45, 135, 225] }}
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
      className="max-w-2xl text-4xl font-medium leading-[1.1] text-[#141414] dark:text-[#F2FBF7] md:text-5xl lg:text-6xl rtl:leading-[1.3] ltr:tracking-tight"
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

export default function NBS() {
  const { lang, t } = useLang();
  const n = content.nbs;
  const isAr = lang === "ar";
  const reduce = !!useReducedMotion();

  return (
    <div
      id="nbs"
      role="region"
      aria-label={t(n.sectionLabel)}
      dir={isAr ? "rtl" : "ltr"}
      className="relative flex min-h-[640px] flex-col justify-between overflow-hidden bg-[#F5F5F3] py-16 dark:bg-[#050D0A] md:py-24"
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 hidden dark:block"
        animate={reduce ? undefined : { scale: [1, 1.07] }}
        transition={{
          duration: 28,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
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
        className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(5,13,10,0.92)_0%,rgba(5,13,10,0.62)_55%,rgba(5,13,10,0.5)_100%)] dark:block"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 hidden h-56 bg-[linear-gradient(to_top,rgba(5,13,10,0.9),transparent)] dark:block"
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
          <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#4A4A4A] dark:text-[#F2FBF7]/80 rtl:font-sans rtl:tracking-normal">
            {t(n.sectionLabel)}
          </span>
        </motion.div>

        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="min-w-0">
            <RevealHeading text={t(n.headline)} reduce={reduce} />
            <motion.p
              initial={{ opacity: 0, y: reduce ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2, ease }}
              className="mt-6 max-w-lg text-lg leading-relaxed text-[#4A4A4A] dark:text-[#F2FBF7]/80"
            >
              {t(n.body)}
            </motion.p>
          </div>

          <Link
            href="/demo"
            className="group inline-flex items-center gap-3 rounded-full py-1.5 ps-6 pe-1.5 text-sm font-medium text-[#141414] ring-1 ring-[#141414]/40 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#141414]/5 dark:text-[#F2FBF7] dark:ring-[#F2FBF7]/60 dark:hover:bg-[#F2FBF7]/10"
          >
            {t(UI.cta)}
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B2A22] text-[#F2FBF7] transition-transform duration-300 group-hover:translate-x-0.5 dark:bg-[#F2FBF7] dark:text-[#04130D] rtl:group-hover:-translate-x-0.5">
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
          </Link>
        </div>
      </div>

      <div className="container-main relative mt-14">
        <ul className="grid gap-5 md:grid-cols-3">
          {ZONES.map((zone, i) => (
            <motion.li
              key={zone.title.en}
              tabIndex={0}
              initial={{ opacity: 0, y: reduce ? 0 : 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease }}
              className="group flex min-h-[190px] flex-col justify-between gap-6 rounded-lg border border-dashed border-[#141414]/25 bg-white p-6 transition-colors duration-300 hover:border-solid hover:border-[var(--accent)] focus-visible:border-solid focus-visible:border-[var(--accent)] focus-visible:outline-none dark:border-[#F2FBF7]/35 dark:bg-[#07140F]/30 dark:backdrop-blur-sm dark:hover:border-[var(--accent-dark)] dark:hover:bg-[#07140F]/55 dark:focus-visible:border-[var(--accent-dark)]"
              style={{
                ["--accent" as string]: zone.color,
                ["--accent-dark" as string]: zone.colorDark,
              }}
            >
              <span className="text-[var(--accent)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110 dark:text-[var(--accent-dark)]">
                <Icon name={zone.icon} size={34} />
              </span>
              <div>
                <h3 className="text-xl font-medium text-[#141414] dark:text-[#F2FBF7]">
                  {t(zone.title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A] dark:text-[#F2FBF7]/70">
                  {t(zone.desc)}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-4 block h-1 w-8 rounded-full bg-[var(--accent)] transition-all duration-300 group-hover:w-16 dark:bg-[var(--accent-dark)]"
                />
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}
