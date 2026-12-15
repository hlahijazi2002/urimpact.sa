"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useLang } from "../context/LangContext";
import { content } from "../data/content";

const ease = [0.22, 1, 0.36, 1] as const;

/* Count-up that keeps suffixes like "9+" */
function CountUp({ value, reduce }: { value: string; reduce: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduce) return;
    const nums = (value.match(/\d+/g) || []).map(Number);
    if (!nums.length) return;
    const parts = value.split(/\d+/);
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1400, 1);
      const e = 1 - Math.pow(1 - p, 4);
      setDisplay(
        parts.reduce(
          (acc, part, i) =>
            acc + part + (i < nums.length ? Math.round(nums[i] * e) : ""),
          "",
        ),
      );
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduce]);

  return (
    <span ref={ref} dir="ltr" className="inline-block tabular-nums">
      {display}
    </span>
  );
}

export default function Partners() {
  const { lang, t } = useLang();
  const reduce = !!useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isAr = mounted && lang === "ar";
  const p = content.partners;
  const tripled = [...p.items, ...p.items, ...p.items];

  const stats = [
    { val: "9+", label: { en: "Official Partners", ar: "شريك رسمي" } },
    { val: "5+", label: { en: "Government Bodies", ar: "جهة حكومية" } },
    { val: "4+", label: { en: "Universities", ar: "جامعة" } },
  ];

  return (
    <section
      id="partners"
      dir={isAr ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-gray-50 py-14 dark:bg-[#050D0A] md:py-20"
    >
      {/* subtle grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,229,160,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,160,1) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="container-main relative z-10">
        {/* Heading: small and quiet, like Ahya's "Trusted by..." line */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="mb-10 text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#00E5A0]/25 bg-[#00E5A0]/10 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00E5A0]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#047857] dark:text-[#00E5A0]">
              {t(p.sectionLabel)}
            </span>
          </span>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white lg:text-3xl">
            {t(p.headline)}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-gray-500 dark:text-white/50 sm:text-base">
            {t({
              en: "Trusted by leading universities, government bodies, and research institutions across Saudi Arabia.",
              ar: "موثوق به من قِبَل الجامعات الرائدة والجهات الحكومية ومراكز البحث في المملكة العربية السعودية.",
            })}
          </p>
        </motion.div>

        {/* One continuous logo band: no box around each logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          dir="ltr"
          className="relative overflow-hidden rounded-3xl border border-gray-200/70 bg-white py-9 shadow-[0_20px_60px_-30px_rgba(0,100,60,0.35)] dark:border-white/10 dark:bg-[#EEF5F2] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
        >
          <motion.ul
            animate={reduce ? undefined : { x: ["0%", `-${100 / 3}%`] }}
            transition={{ duration: 45, ease: "linear", repeat: Infinity }}
            className="flex w-max items-center gap-16 pe-16 sm:gap-24 sm:pe-24"
          >
            {tripled.map((partner, i) => (
              <li
                key={i}
                aria-hidden={i >= p.items.length}
                className="flex h-16 flex-shrink-0 items-center sm:h-20"
              >
                <Image
                  src={partner.logo}
                  alt={i < p.items.length ? partner.name : ""}
                  title={partner.name}
                  width={200}
                  height={80}
                  unoptimized
                  className="h-14 w-auto max-w-[190px] object-contain opacity-80 grayscale contrast-125 transition-all duration-300 hover:opacity-100 hover:grayscale-0 sm:h-[68px]"
                />
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Stats: simple columns with dividers (theme-safe colors) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease }}
          className="mx-auto mt-14 grid max-w-3xl grid-cols-3 divide-x divide-gray-200 rtl:divide-x-reverse dark:divide-white/10"
        >
          {stats.map((s, i) => (
            <div key={i} className="px-3 text-center sm:px-8">
              <div className="bg-gradient-to-r from-[#00B87F] to-[#0098D6] bg-clip-text text-4xl font-black !text-transparent sm:text-5xl dark:from-[#00E5A0] dark:to-[#00C2FF]">
                <CountUp value={s.val} reduce={reduce} />
              </div>
              <div className="mt-2 text-xs font-medium text-gray-500 dark:text-white/50 sm:text-sm">
                {t(s.label)}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
