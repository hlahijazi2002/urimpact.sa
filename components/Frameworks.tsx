"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { content } from "../data/content";

const ease = [0.22, 1, 0.36, 1] as const;
const BACKGROUND = "/earth-hero-poster.jpg";

const META: Record<string, { en: string; ar: string; color: string }> = {
  GRI: {
    en: "Global Reporting Initiative",
    ar: "مبادرة التقارير العالمية",
    color: "#52B788",
  },
  SASB: {
    en: "Sustainability Accounting",
    ar: "محاسبة الاستدامة",
    color: "#60A5FA",
  },
  TCFD: {
    en: "Climate Financial Disclosures",
    ar: "الإفصاحات المناخية المالية",
    color: "#A78BFA",
  },
  "IFRS S1/S2": {
    en: "International Financial Reporting",
    ar: "معايير التقارير المالية الدولية",
    color: "#FB923C",
  },
  CSRD: {
    en: "Corporate Sustainability Reporting",
    ar: "تقارير استدامة الشركات",
    color: "#4ADE80",
  },
  "GHG Protocol": {
    en: "Greenhouse Gas Protocol",
    ar: "بروتوكول غازات الاحتباس الحراري",
    color: "#22D3EE",
  },
  CDP: {
    en: "Carbon Disclosure Project",
    ar: "مشروع الإفصاح عن الكربون",
    color: "#5BA4E5",
  },
  "UN SDGs": {
    en: "Sustainable Development Goals",
    ar: "أهداف التنمية المستدامة",
    color: "#E879F9",
  },
};

const UI = {
  cta: { en: "Request a demo", ar: "اطلب عرضاً" },
  aligned: {
    en: "Aligned with 8 global frameworks",
    ar: "متوافق مع ٨ معايير دولية",
  },
};

function Cube() {
  return (
    <span className="relative flex h-3 w-3 items-center justify-center">
      <motion.span
        aria-hidden="true"
        className="absolute h-[18px] w-[18px] rounded-[3px] border border-[#2FF0B0]/50"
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
      className="max-w-2xl text-4xl font-medium leading-[1.1] text-[#F2FBF7] md:text-5xl lg:text-6xl rtl:leading-[1.3] ltr:tracking-tight"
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

export default function Frameworks() {
  const { lang, t } = useLang();
  const f = content.frameworks;
  const isAr = lang === "ar";
  const reduce = !!useReducedMotion();
  const [paused, setPaused] = useState(false);

  const items = f.items as string[];
  const loop = [...items, ...items, ...items];

  return (
    <div
      id="frameworks"
      role="region"
      aria-label={t(f.sectionLabel)}
      dir={isAr ? "rtl" : "ltr"}
      className="relative flex min-h-[620px] flex-col justify-between overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: "#050D0A" }}
    >
      <style>{`@keyframes fw-marquee{from{transform:translateX(0)}to{transform:translateX(-33.3333%)}}`}</style>

      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        animate={reduce ? undefined : { scale: [1, 1.06] }}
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
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(5,13,10,0.92) 0%, rgba(5,13,10,0.6) 55%, rgba(5,13,10,0.45) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-48"
        style={{
          background:
            "linear-gradient(to top, rgba(5,13,10,0.85), transparent)",
        }}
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
            {t(f.sectionLabel)}
          </span>
        </motion.div>

        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="min-w-0">
            <RevealHeading text={t(f.headline)} reduce={reduce} />

            <motion.p
              initial={{ opacity: 0, y: reduce ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2, ease }}
              className="mt-6 max-w-lg text-lg leading-relaxed text-[#F2FBF7]/80"
            >
              {t(f.body)}
            </motion.p>

            <motion.span
              initial={{ opacity: 0, y: reduce ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, ease }}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#07140F]/50 px-4 py-2.5 text-xs font-semibold text-[#2FF0B0] ring-1 ring-[#2FF0B0]/30 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2FF0B0]" />
              {t(UI.aligned)}
            </motion.span>
          </div>

          <Link
            href="/demo"
            className="group inline-flex items-center gap-3 rounded-full py-1.5 ps-6 pe-1.5 text-sm font-medium text-[#F2FBF7] ring-1 ring-[#F2FBF7]/60 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F2FBF7]/10"
          >
            {t(UI.cta)}
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2FBF7] text-[#04130D] transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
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

      <div
        dir="ltr"
        className="relative mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <ul
          className="flex w-max gap-5 pe-5"
          style={
            reduce
              ? undefined
              : {
                  animation: "fw-marquee 48s linear infinite",
                  animationPlayState: paused ? "paused" : "running",
                }
          }
        >
          {loop.map((name, i) => {
            const meta = META[name];
            return (
              <li
                key={i}
                aria-hidden={i >= items.length}
                className="flex h-[150px] w-[250px] flex-shrink-0 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-[#F2FBF7]/35 bg-[#07140F]/25 px-5 text-center backdrop-blur-sm"
              >
                <span className="text-3xl font-semibold tracking-tight text-[#F2FBF7]">
                  {name}
                </span>
                {meta && (
                  <span
                    dir={isAr ? "rtl" : "ltr"}
                    className="text-[11px] leading-snug text-[#F2FBF7]/65"
                  >
                    {isAr ? meta.ar : meta.en}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
