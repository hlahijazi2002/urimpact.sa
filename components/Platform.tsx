"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useLang } from "../context/LangContext";
import { content } from "../data/content";
import { Icon } from "@/data/icons";

const ease = [0.22, 1, 0.36, 1] as const;
const MEDIA = "/platform-bg-poster.webp";
const LOGIN_URL = "https://emissionplatform.urimpact.sa/login";

const UI = {
  member: { en: "Already a member?", ar: "لديك حساب بالفعل؟" },
  login: { en: "Login", ar: "تسجيل الدخول" },
  demo: { en: "Request a demo", ar: "اطلب عرضاً" },
};

type Module = (typeof content.platform.modules)[number];

function readable(hex: string) {
  const n = parseInt(hex.replace("#", "").slice(0, 6), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? "#04130D" : "#FFFFFF";
}

function pad(n: number, isAr: boolean) {
  return n.toLocaleString(isAr ? "ar-SA" : "en-US", {
    minimumIntegerDigits: 2,
  });
}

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

function Pill({
  href,
  external,
  children,
  background,
  color,
  outline,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
  background?: string;
  color?: string;
  outline?: boolean;
}) {
  const className = `group inline-flex items-center gap-3 rounded-full py-1.5 ps-5 pe-1.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00A878] ${
    outline
      ? "text-[#0B1F1A] ring-1 ring-[#0B1F1A]/40 hover:bg-[#0B1F1A]/5 dark:text-[#F2FBF7] dark:ring-[#F2FBF7]/50 dark:hover:bg-[#F2FBF7]/10"
      : ""
  }`;
  const style = outline ? undefined : { background, color };
  const arrow = (
    <span
      className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 ${
        outline
          ? "bg-[#0B1F1A] text-[#F2FBF7] dark:bg-[#F2FBF7] dark:text-[#04130D]"
          : "bg-[#F2FBF7] text-[#04130D]"
      }`}
      aria-hidden="true"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        className="rtl:-scale-x-100"
      >
        <path d="M9 6l6 6-6 6" />
      </svg>
    </span>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        style={style}
      >
        {children}
        {arrow}
      </a>
    );
  }
  return (
    <Link href={href} className={className} style={style}>
      {children}
      {arrow}
    </Link>
  );
}

function ModulePanel({
  mod,
  index,
  total,
  isAr,
  reduce,
  desktop,
}: {
  mod: Module;
  index: number;
  total: number;
  isAr: boolean;
  reduce: boolean;
  desktop: boolean;
}) {
  const { t } = useLang();
  const wrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end start"],
  });
  const stack = desktop && !reduce && index < total - 1;
  const scale = useTransform(scrollYProgress, [0, 1], [1, stack ? 0.94 : 1]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, stack ? 0.4 : 0]);

  const color = mod.color as string;
  const textOnColor = readable(color);
  const isLast = index === total - 1;

  return (
    <div ref={wrapRef} className={desktop && !isLast ? "min-h-[100svh]" : ""}>
      <motion.article
        aria-labelledby={`module-${mod.id}`}
        initial={{ opacity: 0, y: reduce ? 0 : 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-8%" }}
        transition={{ duration: 0.8, ease }}
        style={{
          scale,
          top: desktop ? 96 + index * 18 : undefined,
          transformOrigin: "50% 0%",
        }}
        className="relative grid overflow-hidden rounded-3xl border border-[#0B1F1A]/10 shadow-[0_24px_60px_-30px_rgba(11,31,26,0.35)] dark:border-transparent dark:shadow-none lg:sticky lg:min-h-[540px] lg:grid-cols-2"
      >
        {/* Image tile: stays colourful in both themes */}
        <div className="relative min-h-[260px] overflow-hidden bg-[#0B1F1A] lg:min-h-0">
          <motion.div
            aria-hidden="true"
            className="absolute inset-0"
            animate={reduce ? undefined : { scale: [1.12, 1.24] }}
            transition={{
              duration: 20 + index * 3,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          >
            <Image
              src={MEDIA}
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              quality={60}
              className="object-cover"
              style={{
                objectPosition: `${15 + index * 22}% ${25 + (index % 2) * 35}%`,
                filter: `blur(14px) hue-rotate(${index * 35}deg) saturate(1.25)`,
              }}
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, ${color}66 0%, rgba(7,20,15,0.35) 70%)`,
            }}
          />
          <div className="relative flex h-full flex-col items-center justify-center gap-5 p-8 text-center">
            <span
              className="flex h-16 w-16 items-center justify-center rounded-2xl ring-1 ring-[#F2FBF7]/30 backdrop-blur-md"
              style={{ background: `${color}33`, color: "#F2FBF7" }}
            >
              <Icon name={mod.icon} size={30} />
            </span>
            <h3
              id={`module-${mod.id}`}
              className="max-w-sm text-4xl font-medium leading-tight text-[#F2FBF7] md:text-5xl rtl:leading-[1.3] ltr:tracking-tight"
            >
              {t(mod.title)}
            </h3>
          </div>
        </div>

        {/* Content panel: light tint in light mode, deep tint in dark mode */}
        <div
          style={{ ["--c" as string]: color }}
          className="relative flex flex-col justify-between gap-8 bg-[color-mix(in_srgb,var(--c)_12%,#ffffff)] p-6 transition-colors duration-300 dark:bg-[color-mix(in_srgb,var(--c)_34%,#07140F)] md:p-10"
        >
          <div>
            <div
              dir="ltr"
              className="mb-6 font-mono text-xs uppercase tracking-[0.18em] text-[#0B1F1A]/60 dark:text-[#F2FBF7]/60"
            >
              {pad(index + 1, false)} / {pad(total, false)}
            </div>

            <p className="max-w-lg text-2xl font-medium leading-snug text-[#0B1F1A] dark:text-[#F2FBF7] lg:text-[1.75rem] rtl:leading-[1.5]">
              {t(mod.desc)}
            </p>

            <ul className="mt-8 grid gap-3">
              {mod.features.map((feat, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: reduce ? 0 : isAr ? 16 : -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.07, ease }}
                  className="flex items-baseline gap-4"
                >
                  <span
                    dir="ltr"
                    className="w-9 flex-shrink-0 text-2xl font-light tabular-nums text-[color-mix(in_srgb,var(--c)_70%,#000)] dark:text-[var(--c)]"
                  >
                    {pad(i + 1, isAr)}
                  </span>
                  <span className="text-sm font-medium leading-snug text-[#0B1F1A]/90 dark:text-[#F2FBF7]/90 md:text-base">
                    {t(feat)}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#0B1F1A]/15 pt-6 dark:border-[#F2FBF7]/15">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <div className="mb-2 text-xs font-medium text-[#0B1F1A]/60 dark:text-[#F2FBF7]/60">
                  {t(UI.member)}
                </div>
                <Pill href={LOGIN_URL} external outline>
                  {t(UI.login)}
                </Pill>
              </div>
              <Pill href="/demo" background={color} color={textOnColor}>
                {t(UI.demo)}
              </Pill>
            </div>
          </div>
        </div>

        <motion.div
          aria-hidden="true"
          style={{ opacity: dim }}
          className="pointer-events-none absolute inset-0 bg-[#F5F5F3] dark:bg-[#050D0A]"
        />
      </motion.article>
    </div>
  );
}

export default function Platform() {
  const { lang, t } = useLang();
  const pl = content.platform;
  const ai = content.ai;
  const isAr = lang === "ar";
  const reduce = !!useReducedMotion();
  const [desktop, setDesktop] = useState(false);

  const aiModule = {
    id: "ai",
    icon: ai.features[0].icon,
    color: "#7B61FF",
    title: { en: "URIMPACT AI", ar: "URIMPACT AI" },
    desc: ai.body,
    features: ai.features.map((feat) => feat.title),
  } as unknown as Module;
  const modules = [...pl.modules, aiModule];

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div
      id="platform"
      role="region"
      aria-label={t(pl.sectionLabel)}
      dir={isAr ? "rtl" : "ltr"}
      className="relative bg-[#F5F5F3] py-16 transition-colors duration-300 dark:bg-[#07110D] md:py-24 lg:py-28"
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
            {t(pl.sectionLabel)}
          </span>
        </motion.div>

        <RevealHeading text={t(pl.headline)} reduce={reduce} />

        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-[#4A4A4A] dark:text-[#F2FBF7]/60"
        >
          {t(pl.intro)}
        </motion.p>

        <div className="mt-12 space-y-6 md:mt-16 lg:space-y-0">
          {modules.map((mod, i) => (
            <ModulePanel
              key={mod.id}
              mod={mod}
              index={i}
              total={modules.length}
              isAr={isAr}
              reduce={reduce}
              desktop={desktop}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
