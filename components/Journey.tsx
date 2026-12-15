"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useLang } from "../context/LangContext";
import { useTheme } from "../context/ThemeContext";

const ease = [0.22, 1, 0.36, 1] as const;

const COPY = {
  headline: {
    en: "Your journey to Net Zero starts here.",
    ar: "رحلتك نحو الحياد الصفري تبدأ من هنا.",
  },
  click: { en: "Click here", ar: "اضغط هنا" },
  tap: { en: "Tap here", ar: "المس هنا" },
  back: { en: "Go back", ar: "رجوع" },
  cta: { en: "Talk to our experts", ar: "تحدّث مع خبرائنا" },
  region: { en: "Start your journey", ar: "ابدأ رحلتك" },
};

const N = 64;
const STOPS = ["#00E5A0", "#00C2FF", "#7B61FF", "#00E5A0"];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function hexToRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function bladeColor(i: number) {
  const pos = (i / N) * (STOPS.length - 1);
  const k = Math.min(STOPS.length - 2, Math.floor(pos));
  const f = pos - k;
  const a = hexToRgb(STOPS[k]);
  const b = hexToRgb(STOPS[k + 1]);
  return a.map((v, j) => Math.round(lerp(v, b[j], f))) as [
    number,
    number,
    number,
  ];
}

function Ring({
  flipped,
  isDark,
  reduce,
}: {
  flipped: boolean;
  isDark: boolean;
  reduce: boolean;
}) {
  const ringRef = useRef<HTMLDivElement>(null);
  const bladeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const target = useRef(0);
  const progress = useRef(0);
  const spin = useRef(0);
  const clock = useRef(0);

  const paint = useCallback((dt: number, animate: boolean) => {
    const ring = ringRef.current;
    if (!ring) return;

    const goal = target.current;
    progress.current += (goal - progress.current) * (1 - Math.exp(-dt * 3));
    if (Math.abs(goal - progress.current) < 0.0005) progress.current = goal;
    clock.current += dt;
    if (animate) spin.current += dt * lerp(9, 5, progress.current);

    const pe = easeInOut(progress.current);
    ring.style.transform = `rotateX(${lerp(68, 0, pe)}deg) rotateZ(${spin.current}deg)`;

    for (let i = 0; i < N; i++) {
      const el = bladeRefs.current[i];
      if (!el) continue;
      const lp = clamp01((progress.current - (i / N) * 0.35) / 0.65);
      const e = easeInOut(lp);
      const radius = lerp(300, 170, e);
      const length = lerp(56, 34, e);
      const height = lerp(104, 7, e);
      const standing = lerp(90, 0, e);
      const angle = (i * 360) / N;

      el.style.width = `${length}px`;
      el.style.height = `${height}px`;
      el.style.borderRadius = `${lerp(50, 20, e)}%`;
      el.style.transform = `translate(-50%, -50%) rotateZ(${angle}deg) translateX(${radius}px) rotateX(${standing}deg)`;

      const theta = ((angle + spin.current) * Math.PI) / 180;
      const front = (Math.sin(theta) + 1) / 2;
      const depth = lerp(front, 0.6, pe);
      const pulse = animate
        ? 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(clock.current * 2.2 - i * 0.32))
        : 0.8;
      const tilted = lerp(0.3, 0.95, depth);
      el.style.opacity = String(lerp(tilted, pulse, pe));
    }
  }, []);

  useEffect(() => {
    target.current = flipped ? 1 : 0;
    if (reduce) paint(10, false);
  }, [flipped, reduce, paint]);

  useEffect(() => {
    paint(0, false);
    if (reduce) return;

    let raf = 0;
    let last = performance.now();
    let visible = true;

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (visible) paint(dt, true);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (ringRef.current) io.observe(ringRef.current);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [reduce, paint]);

  return (
    <div
      ref={ringRef}
      className="absolute left-0 top-0 [transform-style:preserve-3d]"
    >
      {Array.from({ length: N }, (_, i) => {
        const [r, g, b] = bladeColor(i);
        return (
          <div
            key={i}
            ref={(el) => {
              bladeRefs.current[i] = el;
            }}
            className="absolute left-0 top-0 will-change-transform"
            style={{
              background: isDark
                ? `linear-gradient(180deg, rgba(${r},${g},${b},0.85), rgba(${r},${g},${b},0.25))`
                : `linear-gradient(180deg, rgba(${r},${g},${b},0.55), rgba(${r},${g},${b},0.14))`,
              boxShadow: isDark ? `0 0 22px rgba(${r},${g},${b},0.35)` : "none",
            }}
          />
        );
      })}
    </div>
  );
}

export default function Journey() {
  const { lang, t } = useLang();
  const { theme } = useTheme();
  const reduce = !!useReducedMotion();
  const isAr = lang === "ar";
  const isDark = theme === "dark";

  const [flipped, setFlipped] = useState(false);
  const [scale, setScale] = useState(1);
  const [canHover, setCanHover] = useState(true);
  const [near, setNear] = useState(false);
  const [overCta, setOverCta] = useState(false);

  const wrap = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 260, damping: 24, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 260, damping: 24, mass: 0.4 });

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover)").matches);
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setScale(Math.min(1, el.clientWidth / 760));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const onMove = (e: React.MouseEvent) => {
    const el = wrap.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    mx.set(x + 20);
    my.set(y + 20);
    const dist = Math.hypot(x - r.width / 2, y - r.height / 2);
    setNear(dist < (flipped ? 250 : 330) * scale + 70);
  };

  useEffect(() => {
    setOverCta(false);
  }, [flipped]);

  const words = t(COPY.headline).split(" ");

  return (
    <div
      id="journey"
      role="region"
      aria-label={t(COPY.region)}
      dir={isAr ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#F5F5F3] dark:bg-[#07110D]"
    >
      <div
        ref={wrap}
        onMouseMove={canHover ? onMove : undefined}
        onMouseLeave={() => setNear(false)}
        className="relative mx-auto h-[78svh] max-h-[820px] min-h-[560px] w-full"
      >
        <div
          aria-hidden="true"
          className="absolute end-[14%] top-[44%] h-[300px] w-[420px] -translate-y-1/2 rounded-full bg-gradient-to-br from-[#0A6B8A]/35 via-[#00C2FF]/20 to-transparent blur-3xl dark:from-[#00C2FF]/25"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
        >
          <div
            className="relative h-0 w-0"
            style={{ transform: `scale(${scale})`, perspective: 1400 }}
          >
            <Ring flipped={flipped} isDark={isDark} reduce={reduce} />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!flipped ? (
            <motion.div
              key="front"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45, ease }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center"
            >
              <button
                type="button"
                onClick={() => setFlipped(true)}
                aria-label={t(COPY.click)}
                className="absolute inset-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5A0]/70"
              />
              <Image
                src={isDark ? "/logo-dark.png" : "/logo-light.png"}
                alt="URIMPACT"
                width={220}
                height={52}
                className="pointer-events-none h-12 w-auto object-contain md:h-14"
              />
              {!canHover && (
                <span className="pointer-events-none mt-6 rounded-lg bg-[#141414]/10 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#141414] dark:bg-[#F2FBF7]/10 dark:text-[#F2FBF7] rtl:font-sans rtl:tracking-normal">
                  {t(COPY.tap)}
                </span>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="back"
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
            >
              <button
                type="button"
                onClick={() => setFlipped(false)}
                aria-label={t(COPY.back)}
                className="absolute inset-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5A0]/70"
              />
              <div className="pointer-events-none relative flex flex-col items-center">
                <h2
                  aria-label={t(COPY.headline)}
                  className="max-w-3xl text-4xl font-medium leading-[1.1] text-[#141414] dark:text-[#F2FBF7] md:text-6xl rtl:leading-[1.3] ltr:tracking-tight"
                >
                  {words.map((w, i) => (
                    <span
                      key={i}
                      aria-hidden="true"
                      className="mx-[0.13em] inline-block overflow-hidden py-[0.08em] align-bottom"
                    >
                      <motion.span
                        className="inline-block"
                        initial={{ y: reduce ? 0 : "110%" }}
                        animate={{ y: 0 }}
                        transition={{
                          duration: 0.8,
                          delay: 0.5 + i * 0.07,
                          ease,
                        }}
                      >
                        {w}
                      </motion.span>
                    </span>
                  ))}
                </h2>

                <div className="pointer-events-auto mt-8 flex flex-col items-center gap-4">
                  <Link
                    href="/demo"
                    onMouseEnter={() => setOverCta(true)}
                    onMouseLeave={() => setOverCta(false)}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#00E5A0] py-2.5 pe-2.5 ps-6 text-sm font-bold text-[#04130D] shadow-[0_8px_30px_-6px_rgba(0,229,160,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#33F0B5]"
                  >
                    {t(COPY.cta)}
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#04130D] text-[#00E5A0]">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </Link>

                  {!canHover && (
                    <button
                      type="button"
                      onClick={() => setFlipped(false)}
                      className="rounded-lg bg-[#141414]/10 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#141414] dark:bg-[#F2FBF7]/10 dark:text-[#F2FBF7] rtl:font-sans rtl:tracking-normal"
                    >
                      {t(COPY.back)}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {canHover && (
          <motion.div
            aria-hidden="true"
            style={{ x: sx, y: sy }}
            className="pointer-events-none absolute left-0 top-0 z-20"
          >
            <motion.span
              initial={false}
              animate={{
                opacity: near && !overCta ? 1 : 0,
                scale: near && !overCta ? 1 : 0.85,
              }}
              transition={{ duration: 0.25, ease }}
              className="block rounded-lg bg-[#141414]/10 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#141414] backdrop-blur-md dark:bg-[#F2FBF7]/15 dark:text-[#F2FBF7] rtl:font-sans rtl:tracking-normal"
            >
              {flipped ? t(COPY.back) : t(COPY.click)}
            </motion.span>
          </motion.div>
        )}
      </div>
    </div>
  );
}
