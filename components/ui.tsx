"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLang } from "../context/LangContext";

export const ease = [0.22, 1, 0.36, 1] as const;
export type L = { en: string; ar: string };
export const MONO =
  "font-mono text-[11px] tracking-[0.14em] uppercase rtl:font-sans rtl:text-xs rtl:normal-case rtl:tracking-normal";

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = !!useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.8, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** قسم على الخلفية الكريمية */
export function Section({
  id,
  label,
  children,
}: {
  id?: string;
  label: string;
  children: ReactNode;
}) {
  const { lang } = useLang();
  return (
    <section
      id={id}
      aria-label={label}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="scroll-mt-20 bg-[#F6F7ED] py-12 text-[#021C3D] md:py-16 lg:py-16"
    >
      <div className="container-main">{children}</div>
    </section>
  );
}

/** لوحة ملونة مدورة: كحلية أو ليمونية */
export function Panel({
  id,
  tone,
  label,
  children,
}: {
  id?: string;
  tone: "navy" | "lime";
  label: string;
  children: ReactNode;
}) {
  const { lang } = useLang();
  const bg =
    tone === "lime"
      ? "bg-[#DBE64C]"
      : "bg-[#021C3D] bg-[radial-gradient(50%_60%_at_100%_0%,rgba(30,74,143,0.55),transparent_70%),radial-gradient(40%_50%_at_0%_100%,rgba(10,125,75,0.4),transparent_70%)]";
  return (
    <section
      id={id}
      aria-label={label}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="scroll-mt-20 bg-[#F6F7ED] py-4 md:py-6"
    >
      <div className="container-main">
        <div className={`rounded-[32px] p-7 md:p-12 lg:p-14 ${bg}`}>
          {children}
        </div>
      </div>
    </section>
  );
}

const TONES = {
  light: {
    ink: "text-[#021C3D]",
    acc: "text-[#0A7D4B]",
    mut: "text-[#021C3D]/65",
    dot: "bg-[#0A7D4B]",
  },
  navy: {
    ink: "text-[#F6F7ED]",
    acc: "text-[#DBE64C]",
    mut: "text-[#F6F7ED]/70",
    dot: "bg-[#DBE64C]",
  },
  lime: {
    ink: "text-[#021C3D]",
    acc: "text-[#0A7D4B]",
    mut: "text-[#021C3D]/75",
    dot: "bg-[#0A7D4B]",
  },
};

/** رأس القسم: eyebrow + عنوان بلونين + فقرة (بعمودين، أو stack) */
export function Head({
  eyebrow,
  heading,
  accent,
  body,
  tone = "light",
  stack = false,
}: {
  eyebrow: string;
  heading: string;
  accent: string;
  body?: string;
  tone?: keyof typeof TONES;
  stack?: boolean;
}) {
  const c = TONES[tone];
  const i = heading.lastIndexOf(accent);
  const [a, b] = i >= 0 ? [heading.slice(0, i), accent] : [heading, ""];
  return (
    <Reveal>
      <p className={`mb-5 flex items-center gap-2.5 ${MONO} ${c.mut}`}>
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full ${c.dot}`}
        />
        {eyebrow}
      </p>
      <div
        className={
          stack ? "" : "grid items-end gap-5 lg:grid-cols-12 lg:gap-12"
        }
      >
        <h2
          className={`text-4xl font-medium leading-[1.05] tracking-[-0.03em] md:text-5xl lg:text-6xl rtl:font-bold rtl:leading-[1.3] rtl:tracking-normal ${stack ? "" : "lg:col-span-7"} ${c.ink}`}
        >
          {a}
          <span className={c.acc}>{b}</span>
        </h2>
        {body && (
          <p
            className={`text-base leading-relaxed md:text-lg ${stack ? "mt-5 max-w-xl" : "lg:col-span-5"} ${c.mut}`}
          >
            {body}
          </p>
        )}
      </div>
    </Reveal>
  );
}

export function Arrow() {
  return (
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
  );
}

export function Pill({
  href,
  children,
  variant = "lime",
}: {
  href: string;
  children: ReactNode;
  variant?: "lime" | "outline";
}) {
  const v =
    variant === "lime"
      ? "bg-[#DBE64C] text-[#021C3D] hover:bg-[#E6F060]"
      : "text-white ring-1 ring-white/40 hover:bg-white/10";
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${v}`}
    >
      {children}
    </Link>
  );
}
