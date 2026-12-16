"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { content } from "../data/content";
import { Icon } from "../data/icons";
import type { IconName } from "../data/icons";

const ease = [0.22, 1, 0.36, 1] as const;

type L = { en: string; ar: string };

const TABS_META: Record<
  string,
  { icon: IconName; media: string; pos: string; chips: L[] }
> = {
  csr: {
    icon: "nbs-module",
    media: "/riyadh-hero-poster.jpg",
    pos: "center",
    chips: [
      { en: "Satellite verified", ar: "موثّق بالأقمار الصناعية" },
      { en: "GPS-tracked tree counts", ar: "أعداد الأشجار بتتبع GPS" },
      { en: "Audit ready", ar: "جاهز للتدقيق" },
    ],
  },
  mrv: {
    icon: "decarb-rec",
    media: "/dash-dashboard.webp",
    pos: "top center",
    chips: [
      { en: "Verra VCS", ar: "Verra VCS" },
      { en: "Gold Standard", ar: "Gold Standard" },
      { en: "Audit ready", ar: "جاهز للتدقيق" },
    ],
  },
};

const ZONES: { icon: IconName; title: L; desc: L }[] = [
  {
    icon: "tree",
    title: { en: "Urban Landscaping", ar: "التشجير والتنسيق الحضري" },
    desc: {
      en: "Greening urban spaces to reduce heat and improve air quality.",
      ar: "تخضير المساحات الحضرية لتقليل الحرارة وتحسين جودة الهواء.",
    },
  },
  {
    icon: "globe",
    title: { en: "Biodiversity Restoration", ar: "استعادة التنوع البيولوجي" },
    desc: {
      en: "Restoring native habitats to support local ecosystems.",
      ar: "استعادة الموائل الأصلية لدعم الأنظمة البيئية المحلية.",
    },
  },
  {
    icon: "decarb-rec",
    title: { en: "Carbon Sink Enhancement", ar: "تعزيز مصارف الكربون" },
    desc: {
      en: "Strengthening natural carbon capture through targeted land initiatives.",
      ar: "تعزيز الامتصاص الطبيعي للكربون عبر مبادرات أرضية مستهدفة.",
    },
  },
];

const COPY = {
  cta: { en: "Request a demo", ar: "اطلب عرضاً" },
};

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      aria-hidden="true"
      className={`rtl:-scale-x-100 ${className}`}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function SplitHeading({ text, reduce }: { text: string; reduce: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <h2
      ref={ref}
      aria-label={text}
      className="mx-auto max-w-3xl text-center text-4xl font-medium leading-[1.1] tracking-tight text-[#0B1F1A] dark:text-white md:text-5xl lg:text-6xl rtl:leading-[1.3] rtl:tracking-normal"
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

export default function Services() {
  const { lang, t } = useLang();
  const reduce = !!useReducedMotion();
  const isAr = lang === "ar";
  const s = content.services;
  const n = content.nbs;

  // tab الـ ESG محذوف: موجود كموديول بقسم Platform
  const tabs = s.tabs.filter((tab) => tab.id in TABS_META);
  const [activeId, setActiveId] = useState(tabs[0].id);
  const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0];
  const meta = TABS_META[active.id];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step =
      e.key === "ArrowRight"
        ? isAr
          ? -1
          : 1
        : e.key === "ArrowLeft"
          ? isAr
            ? 1
            : -1
          : 0;
    if (!step) return;
    e.preventDefault();
    const next = tabs[(i + step + tabs.length) % tabs.length];
    setActiveId(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <section
      id="solutions"
      dir={isAr ? "rtl" : "ltr"}
      className="relative bg-white py-16 dark:bg-[#050D0A] md:py-24 lg:py-28"
    >
      <div className="container-main">
        <div className="flex flex-col items-center text-center">
          <div>
            <SplitHeading
              key={t(n.headline)}
              text={t(n.headline)}
              reduce={reduce}
            />
          </div>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label={t(s.sectionLabel)}
          className="mx-auto mt-14 flex w-fit rounded-full bg-[#0B1F1A]/5 p-1 dark:bg-white/10"
        >
          {tabs.map((tab, i) => {
            const on = tab.id === active.id;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls={`panel-${tab.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActiveId(tab.id)}
                onKeyDown={(e) => onKey(e, i)}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A878] ${
                  on
                    ? "bg-[#00E5A0] text-[#04130D]"
                    : "text-[#0B1F1A]/60 hover:text-[#0B1F1A] dark:text-white/60 dark:hover:text-white"
                }`}
              >
                <Icon name={TABS_META[tab.id].icon} size={18} />
                <span>{t(tab.title)}</span>
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <motion.div
          key={active.id}
          id={`panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16"
        >
          <div className="flex flex-col justify-center">
            <h3 className="text-3xl font-medium leading-tight text-[#0B1F1A] dark:text-white lg:text-4xl rtl:leading-[1.35]">
              {t(active.headline)}
            </h3>
            <p className="mt-5 text-base leading-relaxed text-[#0B1F1A]/65 dark:text-white/60 md:text-lg">
              {t(active.body)}
            </p>
            <ul className="mt-8 grid gap-3">
              {active.features.map((feat, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#00E5A0]/20 text-[#0B7A56] dark:text-[#00E5A0]"
                  >
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2 6l3 3 5-5" />
                    </svg>
                  </span>
                  <span className="text-base text-[#0B1F1A]/80 dark:text-white/75">
                    {t(feat)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative min-h-[320px] overflow-hidden rounded-3xl bg-[#0B1F1A] lg:min-h-[460px]">
            <Image
              src={meta.media}
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              quality={70}
              className="object-cover"
              style={{ objectPosition: meta.pos }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#050D0A]/80 via-transparent to-transparent"
            />
            <ul className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 p-5 md:p-6">
              {meta.chips.map((chip, i) => (
                <li
                  key={i}
                  className="rounded-full bg-black/35 px-3.5 py-1.5 text-xs font-medium text-white ring-1 ring-white/25 backdrop-blur-md"
                >
                  {t(chip)}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* مجالات NBS: قائمة هادية بدل كروت */}
        <ul className="mt-16 grid divide-y divide-[#0B1F1A]/10 border-t border-[#0B1F1A]/10 dark:divide-white/10 dark:border-white/10 md:mt-20 md:grid-cols-3 md:divide-x md:divide-y-0 rtl:md:divide-x-reverse">
          {ZONES.map((zone) => (
            <li
              key={zone.title.en}
              className="flex flex-col gap-4 py-8 md:px-8 md:first:ps-0 md:last:pe-0"
            >
              <span className="text-[#0B7A56] dark:text-[#00E5A0]">
                <Icon name={zone.icon} size={28} />
              </span>
              <h3 className="text-xl font-medium text-[#0B1F1A] dark:text-white">
                {t(zone.title)}
              </h3>
              <p className="text-base leading-relaxed text-[#0B1F1A]/65 dark:text-white/60">
                {t(zone.desc)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
