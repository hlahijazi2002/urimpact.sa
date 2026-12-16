"use client";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { content } from "../data/content";
import { Icon } from "@/data/icons";

const ease = [0.22, 1, 0.36, 1] as const;
const NEXT = "#platform";

// الأفضل نقلها لـ data/content
const COPY = {
  explore: { en: "Explore the platform", ar: "اكتشف المنصة" },
};

type Card = (typeof content.problem.cards)[number];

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
      key={text}
      aria-label={text}
      className="text-3xl font-medium leading-[1.1] tracking-tight text-[#0B1F1A] dark:text-white md:text-4xl lg:text-5xl rtl:leading-[1.3] rtl:tracking-normal"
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

function ProblemItem({
  card,
  title,
  desc,
}: {
  card: Card;
  title: string;
  desc: string;
}) {
  const ref = useRef<HTMLLIElement>(null);
  // العنصر اللي بنص الشاشة هو "النشط"، والباقي بيخفت على الديسكتوب بس
  const active = useInView(ref, { margin: "-40% 0px -40% 0px" });

  return (
    <li
      ref={ref}
      className={`flex flex-col justify-center gap-6 py-10 transition-opacity duration-500 motion-reduce:transition-none lg:min-h-[44vh] lg:py-16 ${
        active ? "lg:opacity-100" : "lg:opacity-35"
      }`}
    >
      <span className="text-[#0B7A56] dark:text-[#00E5A0]">
        <Icon name={card.icon} size={36} />
      </span>
      <h3 className="text-2xl font-medium leading-snug text-[#0B1F1A] dark:text-white md:text-4xl">
        {title}
      </h3>
      <p className="max-w-xl text-base leading-relaxed text-[#0B1F1A]/65 dark:text-white/60 md:text-lg">
        {desc}
      </p>
    </li>
  );
}

export default function Problem() {
  const { lang, t } = useLang();
  const reduce = !!useReducedMotion();
  const isAr = lang === "ar";
  const p = content.problem;

  return (
    // مهم: بدون overflow-hidden هون ولا بأي أب، وإلا بيتعطل الـ sticky
    <section
      id="problem"
      dir={isAr ? "rtl" : "ltr"}
      className="relative bg-white py-16 dark:bg-[#050D0A] md:py-24 lg:py-32"
    >
      <div className="container-main grid gap-10 lg:grid-cols-12 lg:gap-20">
        {/* ثابت: بيضل بمكانه لحد ما تخلص القائمة */}
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <p className="mb-6 text-sm font-semibold text-[#0B7A56] dark:text-[#00E5A0]">
            {t(p.sectionLabel)}
          </p>
          <SplitHeading text={t(p.headline)} reduce={reduce} />
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[#0B1F1A]/65 dark:text-white/60">
            {t(p.body)}
          </p>

          <a
            href={NEXT}
            className="group relative mt-10 inline-flex items-center gap-2.5 rounded-full bg-[#00E5A0] py-2.5 pe-2.5 ps-6 text-sm font-medium text-[#04130D] shadow-[0_8px_30px_-6px_rgba(0,229,160,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#33F0B5]"
          >
            <span>{t(COPY.explore)}</span>
            <span className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-[#04130D] text-[#00E5A0]">
              <Arrow className="absolute transition-transform duration-300 ease-out group-hover:translate-x-7 rtl:group-hover:-translate-x-7" />
              <Arrow className="absolute -translate-x-7 transition-transform duration-300 ease-out group-hover:translate-x-0 rtl:translate-x-7 rtl:group-hover:translate-x-0" />
            </span>
          </a>
        </div>

        {/* بيسكرول: كل المشاكل بأوصافها ظاهرة */}
        <ul className="divide-y divide-[#0B1F1A]/10 dark:divide-white/10 lg:col-span-7">
          {p.cards.map((card, i) => (
            <ProblemItem
              key={i}
              card={card}
              title={t(card.title)}
              desc={t(card.desc)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
