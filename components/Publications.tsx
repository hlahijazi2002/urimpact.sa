"use client";
import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLang } from "../context/LangContext";
import VideoModal from "./VideoModal";
import { INSIGHTS, type InsightItem } from "@/data/insights";

const ease = [0.22, 1, 0.36, 1] as const;
const COVER = "/platform-bg-poster.webp";
const TINTS = [
  "#C2185B",
  "#1E5BD8",
  "#0E7A55",
  "#B26A00",
  "#5B49D6",
  "#0A6B8A",
];

type TabKey = "all" | "article" | "webinar";

const TABS: { key: TabKey; label: { en: string; ar: string } }[] = [
  { key: "all", label: { en: "Publications", ar: "المنشورات" } },
  { key: "webinar", label: { en: "Webinars", ar: "الندوات" } },
  { key: "article", label: { en: "Blogs", ar: "المدونات" } },
];

const UI = {
  explore: { en: "Explore our publications", ar: "استكشف منشوراتنا" },
  webinar: { en: "Webinar", ar: "ندوة" },
  article: { en: "Article", ar: "مقال" },
  held: { en: "Held on", ar: "أُقيمت في" },
  close: { en: "Close", ar: "إغلاق" },
};

function Cover({ item, index }: { item: InsightItem; index: number }) {
  const [src, setSrc] = useState(
    item.videoId
      ? `https://img.youtube.com/vi/${item.videoId}/maxresdefault.jpg`
      : "",
  );
  const tint = TINTS[index % TINTS.length];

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
          className="absolute inset-0 m-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F2FBF7]/90 text-[#04130D] shadow-lg transition-transform duration-300 group-hover:scale-110"
        >
          <svg
            width="18"
            height="18"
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
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        quality={60}
        className="object-cover"
        style={{
          objectPosition: `${8 + index * 19}% ${18 + (index % 3) * 30}%`,
          filter: `hue-rotate(${index * 55}deg) saturate(1.35)`,
        }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 mix-blend-multiply"
        style={{
          background: `linear-gradient(135deg, ${tint}, ${tint}55 70%, transparent)`,
        }}
      />
    </>
  );
}

export default function Publications() {
  const { lang, t } = useLang();
  const isAr = lang === "ar";
  const reduce = !!useReducedMotion();

  const [tab, setTab] = useState<TabKey>("all");
  const [player, setPlayer] = useState<InsightItem | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closePlayer = useCallback(() => setPlayer(null), []);

  const list =
    tab === "all"
      ? [
          ...INSIGHTS.filter((i) => i.kind === "webinar").slice(0, 2),
          ...INSIGHTS.filter((i) => i.kind === "article").slice(0, 1),
        ]
      : INSIGHTS.filter((i) => i.kind === tab);
  const resolve = (href: string) => (isAr ? `/ar${href}` : href);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const forward = isAr ? "ArrowLeft" : "ArrowRight";
    const backward = isAr ? "ArrowRight" : "ArrowLeft";
    const index = TABS.findIndex((x) => x.key === tab);
    let next: number | null = null;
    if (e.key === forward) next = (index + 1) % TABS.length;
    else if (e.key === backward) next = (index - 1 + TABS.length) % TABS.length;
    if (next === null) return;
    e.preventDefault();
    setTab(TABS[next].key);
    tabRefs.current[next]?.focus();
  };

  return (
    <div
      id="publications"
      role="region"
      aria-label={t(TABS[0].label)}
      dir={isAr ? "rtl" : "ltr"}
      className="relative bg-[#F5F5F3] pb-16 dark:bg-[#07110D] md:pb-24"
    >
      <div className="container-main">
        <div className="border-t border-[#141414]/10 pt-10 dark:border-[#F2FBF7]/10 md:pt-14">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div
              role="tablist"
              onKeyDown={onKeyDown}
              className="flex flex-wrap gap-x-7 gap-y-3 md:gap-x-10"
            >
              {TABS.map((x, i) => {
                const on = x.key === tab;
                return (
                  <button
                    key={x.key}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    type="button"
                    aria-selected={on}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setTab(x.key)}
                    className={`relative pb-2.5 text-2xl font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B87F] md:text-3xl ${
                      on
                        ? "text-[#141414] dark:text-[#F2FBF7]"
                        : "text-[#141414]/40 hover:text-[#141414]/70 dark:text-[#F2FBF7]/40 dark:hover:text-[#F2FBF7]/70"
                    }`}
                  >
                    {t(x.label)}
                    {on && (
                      <motion.span
                        layoutId="publications-underline"
                        aria-hidden="true"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 34,
                        }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#0E7A55] dark:bg-[#00E5A0]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <Link
              href={resolve("/blog")}
              className="group inline-flex items-center gap-3 rounded-full py-1.5 ps-5 pe-1.5 text-sm font-medium text-[#0B2A22] ring-1 ring-[#0B2A22]/40 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B2A22]/5 dark:text-[#F2FBF7] dark:ring-[#F2FBF7]/40 dark:hover:bg-[#F2FBF7]/10"
            >
              {t(UI.explore)}
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B2A22] text-[#F2FBF7] transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 dark:bg-[#00E5A0] dark:text-[#04130D]">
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

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              role="tabpanel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
            >
              {list.map((item, i) => {
                const isWebinar = item.kind === "webinar";
                const body = (
                  <>
                    <span className="relative block aspect-video overflow-hidden rounded-3xl bg-[#0B1F1A]">
                      <span className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.05]">
                        <Cover item={item} index={INSIGHTS.indexOf(item)} />
                      </span>
                      <span className="absolute bottom-4 start-4 rounded-lg bg-[#07140F]/45 px-3.5 py-2 text-xs font-medium text-[#F2FBF7] ring-1 ring-[#F2FBF7]/30 backdrop-blur-md">
                        {t(isWebinar ? UI.webinar : UI.article)}
                      </span>
                    </span>

                    <span className="mt-5 flex items-center gap-2.5 text-sm text-[#6B6B6B] dark:text-[#F2FBF7]/60">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 flex-shrink-0 bg-[#0B2A22] dark:bg-[#00E5A0]"
                      />
                      {item.date
                        ? `${t(UI.held)} ${t(item.date)}`
                        : t(UI.article)}
                    </span>

                    <span className="mt-3 block text-xl font-medium leading-snug text-[#141414] dark:text-[#F2FBF7] md:text-[1.4rem] rtl:leading-[1.5]">
                      <span>{t(item.title)}</span>
                    </span>
                  </>
                );

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: reduce ? 0 : 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: i * 0.08, ease }}
                  >
                    {isWebinar ? (
                      <button
                        type="button"
                        onClick={() => setPlayer(item)}
                        className="group block w-full text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B87F]"
                      >
                        {body}
                      </button>
                    ) : (
                      <Link
                        href={resolve(item.href as string)}
                        className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B87F]"
                      >
                        {body}
                      </Link>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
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
