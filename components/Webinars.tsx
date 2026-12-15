"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { useLang } from "../context/LangContext";
import { content } from "../data/content";
import VideoModal from "./VideoModal";
import { INSIGHTS as ITEMS, type InsightItem as Item } from "@/data/insights";

const ease = [0.22, 1, 0.36, 1] as const;
const COVER = "/platform-bg-poster.webp";
const AUTOPLAY_MS = 7000;

const UI = {
  label: { en: "Insights", ar: "المعرفة" },
  explore: { en: "Explore our insights", ar: "استكشف رؤانا" },
  webinar: { en: "Webinar", ar: "ندوة" },
  article: { en: "Article", ar: "مقال" },
  held: { en: "Held on", ar: "أُقيمت في" },
  watch: { en: "Watch now", ar: "شاهد الآن" },
  read: { en: "Read now", ar: "اقرأ الآن" },
  close: { en: "Close", ar: "إغلاق" },
};

function Cube() {
  return (
    <span className="relative flex h-3 w-3 items-center justify-center">
      <motion.span
        aria-hidden="true"
        className="absolute h-[18px] w-[18px] rounded-[3px] border border-[#0E7A55]/50"
        animate={{
          rotate: [45, 225],
          scale: [0.9, 1.2, 0.9],
          opacity: [0.7, 0.2, 0.7],
        }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        aria-hidden="true"
        className="block h-2.5 w-2.5 rounded-[2px] bg-gradient-to-br from-[#00E5A0] to-[#00C2FF] shadow-[0_0_12px_rgba(0,229,160,0.6)]"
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
      className="max-w-3xl text-4xl font-medium leading-[1.1] text-[#141414] dark:text-[#F2FBF7] md:text-5xl lg:text-6xl rtl:leading-[1.3] ltr:tracking-tight"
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

function Arrow() {
  return (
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
  );
}

function Thumb({
  item,
  index,
  large,
}: {
  item: Item;
  index: number;
  large?: boolean;
}) {
  const [src, setSrc] = useState(
    item.videoId
      ? `https://img.youtube.com/vi/${item.videoId}/maxresdefault.jpg`
      : "",
  );

  if (item.kind === "webinar") {
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          loading="lazy"
          onError={() =>
            setSrc(`https://img.youtube.com/vi/${item.videoId}/hqdefault.jpg`)
          }
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span
          aria-hidden="true"
          className={`absolute inset-0 m-auto flex items-center justify-center rounded-full bg-[#F2FBF7]/90 text-[#04130D] shadow-lg ${
            large ? "h-16 w-16" : "h-9 w-9"
          }`}
        >
          <svg
            width={large ? 22 : 14}
            height={large ? 22 : 14}
            viewBox="0 0 24 24"
            fill="currentColor"
            className="ms-0.5 rtl:-scale-x-100"
          >
            <path d="M8 5v14l11-7L8 5z" />
          </svg>
        </span>
      </>
    );
  }

  return (
    <>
      <Image
        src={COVER}
        alt=""
        fill
        sizes={large ? "(min-width: 1024px) 55vw, 100vw" : "240px"}
        quality={60}
        className="object-cover"
        style={{
          objectPosition: `${10 + index * 17}% ${20 + (index % 3) * 28}%`,
          filter: `hue-rotate(${index * 28}deg) saturate(1.15)`,
        }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(14,122,85,0.55), rgba(5,13,10,0.35))",
        }}
      />
    </>
  );
}

export default function Webinars() {
  const { lang, t } = useLang();
  const c = content.webinars;
  const isAr = lang === "ar";
  const reduce = !!useReducedMotion();

  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { margin: "-20% 0px -20% 0px" });

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const [player, setPlayer] = useState<Item | null>(null);

  const running = autoPlay && !paused && inView && !reduce && !player;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(
      () => setActive((p) => (p + 1) % ITEMS.length),
      AUTOPLAY_MS,
    );
    return () => clearInterval(id);
  }, [running]);

  const closePlayer = useCallback(() => setPlayer(null), []);
  const resolve = (href: string) => (isAr ? `/ar${href}` : href);
  const select = (i: number) => {
    setActive(i);
    setAutoPlay(false);
  };

  const item = ITEMS[active];
  const isWebinar = item.kind === "webinar";

  const actionClass =
    "group inline-flex items-center gap-3 rounded-full py-1.5 ps-6 pe-1.5 text-sm font-medium text-[#0B2A22] ring-1 ring-[#0B2A22]/40 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B2A22]/5 dark:text-[#F2FBF7] dark:ring-[#F2FBF7]/40 dark:hover:bg-[#F2FBF7]/10";
  const actionCircle =
    "flex h-9 w-9 items-center justify-center rounded-full bg-[#0B2A22] text-[#F2FBF7] transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 dark:bg-[#00E5A0] dark:text-[#04130D]";

  return (
    <div
      ref={sectionRef}
      id="webinars"
      role="region"
      aria-label={t(UI.label)}
      dir={isAr ? "rtl" : "ltr"}
      className="relative scroll-mt-24 bg-[#F5F5F3] py-16 dark:bg-[#07110D] md:py-24 lg:py-28"
    >
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex items-center gap-4"
        >
          <Cube />
          <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#4A4A4A] dark:text-[#F2FBF7]/60 rtl:font-sans rtl:tracking-normal">
            {t(UI.label)}
          </span>
        </motion.div>

        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="min-w-0">
            <RevealHeading text={t(c.headline)} reduce={reduce} />
            <motion.div
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.25, ease }}
              className="mt-5 max-w-2xl space-y-1.5"
            >
              <p className="text-lg font-medium text-[#0E7A55] dark:text-[#2FF0B0]">
                {t(c.sub1)}
              </p>
              <p className="text-base text-[#4A4A4A] dark:text-[#F2FBF7]/60">
                {t(c.sub2)}
              </p>
            </motion.div>
          </div>

          <Link
            href={resolve("/blog")}
            className="group inline-flex items-center gap-3 rounded-full bg-[#0B2A22] py-1.5 ps-6 pe-1.5 text-sm font-medium text-[#F2FBF7] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0E7A55] dark:bg-[#00E5A0] dark:text-[#04130D] dark:hover:bg-[#33F0B5]"
          >
            {t(UI.explore)}
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2FBF7] text-[#04130D] transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 dark:bg-[#04130D] dark:text-[#00E5A0]">
              <Arrow />
            </span>
          </Link>
        </div>

        <div
          className="mt-12 md:mt-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: reduce ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -10 }}
              transition={{ duration: 0.45, ease }}
              className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14"
            >
              <button
                type="button"
                onClick={() =>
                  isWebinar
                    ? setPlayer(item)
                    : (window.location.href = resolve(item.href as string))
                }
                aria-label={`${t(isWebinar ? UI.watch : UI.read)} — ${t(item.title)}`}
                className="group relative block aspect-video w-full overflow-hidden rounded-3xl bg-[#0B1F1A] text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5A0]"
              >
                <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                  <Thumb item={item} index={active} large />
                </div>
                <span className="absolute bottom-4 start-4 rounded-lg bg-[#07140F]/55 px-3.5 py-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#F2FBF7] ring-1 ring-[#F2FBF7]/25 backdrop-blur-md rtl:font-sans rtl:tracking-normal">
                  {t(isWebinar ? UI.webinar : UI.article)}
                </span>
              </button>

              <div className="flex min-w-0 flex-col justify-between gap-8">
                <div>
                  <h3 className="text-3xl font-medium leading-[1.12] text-[#141414] dark:text-[#F2FBF7] md:text-4xl lg:text-5xl rtl:leading-[1.35] ltr:tracking-tight">
                    {t(item.title)}
                  </h3>
                  {item.date && (
                    <p className="mt-4 text-base text-[#6B6B6B] dark:text-[#F2FBF7]/60">
                      {t(UI.held)} {t(item.date)}
                    </p>
                  )}
                  {item.desc && (
                    <p className="mt-3 max-w-md text-base leading-relaxed text-[#4A4A4A] dark:text-[#F2FBF7]/70">
                      {t(item.desc)}
                    </p>
                  )}
                </div>

                <div>
                  {isWebinar ? (
                    <button
                      type="button"
                      onClick={() => setPlayer(item)}
                      className={actionClass}
                    >
                      {t(UI.watch)}
                      <span className={actionCircle}>
                        <Arrow />
                      </span>
                    </button>
                  ) : (
                    <Link
                      href={resolve(item.href as string)}
                      className={actionClass}
                    >
                      {t(UI.read)}
                      <span className={actionCircle}>
                        <Arrow />
                      </span>
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div
            role="tablist"
            aria-label={t(UI.label)}
            className="mt-10 flex gap-2"
          >
            {ITEMS.map((it, i) => {
              const on = i === active;
              return (
                <button
                  key={it.id}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  aria-label={t(it.title)}
                  onClick={() => select(i)}
                  className="flex h-6 w-12 items-center focus-visible:outline-none"
                >
                  <span className="relative h-[3px] w-full overflow-hidden rounded-full bg-[#141414]/15 dark:bg-[#F2FBF7]/20">
                    {on && (
                      <motion.span
                        key={`${active}-${running}`}
                        aria-hidden="true"
                        initial={{ scaleX: running ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: running ? AUTOPLAY_MS / 1000 : 0.3,
                          ease: "linear",
                        }}
                        style={{
                          transformOrigin: isAr ? "100% 50%" : "0% 50%",
                        }}
                        className="absolute inset-0 bg-[#0E7A55] dark:bg-[#00E5A0]"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <VideoModal
        item={player}
        title={player ? t(player.title) : ""}
        closeLabel={t(UI.close)}
        onClose={closePlayer}
      />
    </div>
  );
}
