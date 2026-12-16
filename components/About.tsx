"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { content } from "../data/content";
import { Icon } from "../data/icons";
import type { IconName } from "../data/icons";

const ease = [0.22, 1, 0.36, 1] as const;

type L = { en: string; ar: string };

/* Better moved to data/content */
const FOUNDER = {
  quote: {
    en: "We started URIMPACT because Saudi businesses deserve sustainability tools built for their reality — not adapted from somewhere else.",
    ar: "أسسنا URIMPACT لأن الشركات السعودية تستحق أدوات استدامة مبنية لواقعها، مو مجرد أدوات مستوردة.",
  } as L,
  name: { en: "Bassam Aldelewy", ar: "بسام الدليوي" } as L,
  role: { en: "Founder & CEO", ar: "المؤسس والرئيس التنفيذي" } as L,
  photo: "/bassam-ceo.webp",
  linkedin: "https://www.linkedin.com/in/bassam-aldelewy-75b217141/",
};

const TILES: {
  key: "mission" | "vision";
  icon: IconName;
  image: string;
  position: string;
}[] = [
  { key: "mission", icon: "decarb-rec", image: "/hero-poster.jpg", position: "50% 60%" },
  { key: "vision", icon: "emission-map", image: "/riyadh-hero-poster.jpg", position: "50% 40%" },
];

function Cube() {
  return (
    <span className="relative flex h-3 w-3 items-center justify-center">
      <span
        aria-hidden="true"
        className="absolute h-[18px] w-[18px] rotate-45 rounded-[3px] border border-[#0E7A55]/50 dark:border-[#2FF0B0]/50"
      />
      <span
        aria-hidden="true"
        className="block h-2.5 w-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-[#00E5A0] to-[#00C2FF] shadow-[0_0_12px_rgba(0,229,160,0.6)]"
      />
    </span>
  );
}

export default function About() {
  const { lang, t } = useLang();
  const reduce = !!useReducedMotion();
  const isAr = lang === "ar";
  const a = content.about;

  const fade = {
    initial: { opacity: 0, y: reduce ? 0 : 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-8%" },
  } as const;

  return (
    <div
      id="about"
      role="region"
      aria-label={t(a.headline)}
      dir={isAr ? "rtl" : "ltr"}
      className="relative bg-[#F5F5F3] py-16 dark:bg-[#050D0A] md:py-24"
    >
      <div className="container-main">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            {...fade}
            transition={{ duration: 0.7, ease }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <div className="mb-6 flex items-center gap-4">
              <Cube />
              <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#4A4A4A] dark:text-[#F2FBF7]/60 rtl:font-sans rtl:tracking-normal">
                {t(a.sectionLabel)}
              </span>
            </div>
            <h2 className="text-4xl font-medium leading-[1.12] text-[#141414] dark:text-[#F2FBF7] md:text-5xl rtl:leading-[1.35] ltr:tracking-tight">
              {t(a.headline)}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#4A4A4A] dark:text-[#F2FBF7]/65 md:text-lg">
              {t(a.body)}
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 sm:grid-rows-2 lg:col-span-7">
            <motion.figure
              {...fade}
              transition={{ duration: 0.8, ease }}
              className="group relative min-h-[420px] overflow-hidden rounded-3xl bg-[#0B1F1A] sm:row-span-2 sm:min-h-[520px]"
            >
              <Image
                src={FOUNDER.photo}
                alt={t(FOUNDER.name)}
                fill
                sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#050D0A]/90 via-[#050D0A]/25 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-6">
                <blockquote className="text-base font-medium leading-relaxed text-[#F2FBF7] rtl:leading-[1.7]">
                  {t(FOUNDER.quote)}
                </blockquote>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="min-w-0 text-sm">
                    <div className="font-semibold text-[#F2FBF7]">
                      {t(FOUNDER.name)}
                    </div>
                    <div className="text-[#F2FBF7]/65">{t(FOUNDER.role)}</div>
                  </div>
                  <a
                    href={FOUNDER.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#F2FBF7]/15 text-[#F2FBF7] ring-1 ring-[#F2FBF7]/30 backdrop-blur-md transition-colors duration-300 hover:bg-[#00E5A0] hover:text-[#04130D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2FF0B0]"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                </div>
              </figcaption>
            </motion.figure>

            {TILES.map((tile, i) => {
              const data = a[tile.key];
              return (
                <motion.div
                  key={tile.key}
                  {...fade}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.1, ease }}
                  className="group relative min-h-[250px] overflow-hidden rounded-3xl bg-[#0B1F1A]"
                >
                  <Image
                    src={tile.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
                    quality={65}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    style={{ objectPosition: tile.position }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#050D0A]/90 via-[#050D0A]/45 to-[#050D0A]/10"
                  />
                  <div className="absolute inset-0 flex flex-col justify-between p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2FBF7]/15 text-[#F2FBF7] ring-1 ring-[#F2FBF7]/25 backdrop-blur-md">
                      <Icon name={tile.icon} size={20} />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-[#F2FBF7]">
                        {t(data.label)}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#F2FBF7]/80">
                        {t(data.text)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}