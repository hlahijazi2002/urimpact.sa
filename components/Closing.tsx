"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useLang } from "../context/LangContext";

const ease = [0.22, 1, 0.36, 1] as const;

/* Optional real photo of a snowy mountain (black & white works best).
   Put it in /public and set the path; the generated mountains are then hidden. */
const MOUNTAIN_IMAGE: string | null = "/hero-dunes.png";

const COPY = {
  headline: {
    en: "Start your journey to Net Zero.",
    ar: "ابدأ رحلتك نحو الحياد الصفري.",
  },
  cta: { en: "Talk to our experts", ar: "تحدّث مع خبرائنا" },
};

const W = 1440;
const H = 600;

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

type Pt = { x: number; y: number; peak: boolean };

const lerpPt = (a: Pt, b: Pt, t: number) => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
});
const poly = (pts: { x: number; y: number }[]) =>
  pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

function makeMountains(seed: number, peaks: number, base: number, amp: number) {
  const r = rng(seed);
  const step = W / peaks;
  const pts: Pt[] = [{ x: -40, y: base - amp * 0.1, peak: false }];

  for (let i = 0; i < peaks; i++) {
    pts.push({
      x: i * step + (r() - 0.5) * step * 0.2,
      y: base - amp * (0.05 + r() * 0.22),
      peak: false,
    });
    pts.push({
      x: i * step + step * 0.5 + (r() - 0.5) * step * 0.4,
      y: base - amp * (0.5 + r() * 0.5),
      peak: true,
    });
  }
  pts.push({ x: W + 40, y: base - amp * 0.12, peak: false });

  const body = `M -40,${H} L ${pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" L ")} L ${W + 40},${H} Z`;
  const snow: string[] = [];
  const shade: string[] = [];

  pts.forEach((p, k) => {
    if (!p.peak) return;
    const left = pts[k - 1];
    const right = pts[k + 1];
    const a = lerpPt(p, left, 0.3 + r() * 0.14);
    const b = lerpPt(p, right, 0.3 + r() * 0.14);
    const m = {
      x: p.x + (r() - 0.5) * 22,
      y: p.y + (0.16 + r() * 0.12) * (base + amp * 0.3 - p.y),
    };
    snow.push(poly([p, a, m, b]));
    shade.push(
      poly([p, right, { x: p.x + (right.x - p.x) * 0.18, y: right.y + 34 }]),
    );
  });

  return { body, snow, shade };
}

const LAYERS = [
  {
    id: "back",
    ...makeMountains(3, 6, 330, 230),
    top: "#6F9F95",
    bottom: "#0B1C18",
    topL: "#A9C7BE",
    bottomL: "#EEF3F0",
    opacity: 0.55,
    from: "46%",
    to: "2%",
  },
  {
    id: "mid",
    ...makeMountains(7, 5, 430, 270),
    top: "#9CC0B6",
    bottom: "#0A1713",
    topL: "#7FA89C",
    bottomL: "#EEF3F0",
    opacity: 0.8,
    from: "62%",
    to: "-3%",
  },
  {
    id: "front",
    ...makeMountains(19, 4, 530, 320),
    top: "#D5E9E2",
    bottom: "#07110D",
    topL: "#4F7F72",
    bottomL: "#EEF3F0",
    opacity: 1,
    from: "82%",
    to: "-9%",
  },
];

function Layer({
  layer,
  progress,
  reduce,
}: {
  layer: (typeof LAYERS)[number];
  progress: ReturnType<typeof useSpring>;
  reduce: boolean;
}) {
  const y = useTransform(
    progress,
    [0, 1],
    reduce ? [layer.to, layer.to] : [layer.from, layer.to],
  );

  return (
    <motion.svg
      aria-hidden="true"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      style={{
        y,
        opacity: layer.opacity,
        ["--d-top" as string]: layer.top,
        ["--d-bot" as string]: layer.bottom,
        ["--l-top" as string]: layer.topL,
        ["--l-bot" as string]: layer.bottomL,
      }}
      className="absolute inset-x-0 bottom-0 h-[78%] w-full"
    >
      <defs>
        <linearGradient id={`m-${layer.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0"
            className="[stop-color:var(--l-top)] dark:[stop-color:var(--d-top)]"
          />
          <stop
            offset="1"
            className="[stop-color:var(--l-bot)] dark:[stop-color:var(--d-bot)]"
          />
        </linearGradient>
      </defs>
      <path d={layer.body} fill={`url(#m-${layer.id})`} />
      {layer.shade.map((d, i) => (
        <polygon key={`s${i}`} points={d} fill="rgba(0,16,12,0.34)" />
      ))}
      {layer.snow.map((d, i) => (
        <polygon key={`n${i}`} points={d} fill="rgba(247,252,250,0.93)" />
      ))}
    </motion.svg>
  );
}

function RevealHeading({ text, reduce }: { text: string; reduce: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <h2
      ref={ref}
      aria-label={text}
      className="mx-auto max-w-4xl text-5xl font-medium leading-[1.08] text-[#0B1F1A] dark:text-[#F2FBF7] [text-shadow:0_2px_30px_rgba(255,255,255,0.6)] dark:[text-shadow:0_2px_30px_rgba(0,0,0,0.55)] md:text-6xl lg:text-7xl rtl:leading-[1.3] ltr:tracking-tight"
    >
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="mx-[0.13em] inline-block overflow-hidden py-[0.08em] align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={{ y: reduce ? 0 : "110%" }}
            animate={inView ? { y: 0 } : undefined}
            transition={{ duration: 0.9, delay: i * 0.08, ease }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h2>
  );
}

export default function Closing() {
  const { lang, t } = useLang();
  const isAr = lang === "ar";
  const reduce = !!useReducedMotion();

  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.35,
  });
  const photoY = useTransform(
    progress,
    [0, 1],
    reduce ? ["-6%", "-6%"] : ["70%", "-6%"],
  );
  const textY = useTransform(progress, [0, 1], reduce ? [0, 0] : [40, 0]);

  return (
    <div
      ref={ref}
      id="start"
      role="region"
      aria-label={t(COPY.headline)}
      dir={isAr ? "rtl" : "ltr"}
      className="relative flex min-h-[100svh] flex-col items-center overflow-hidden bg-[#EEF3F0] px-6 pt-[20svh] text-center dark:bg-[#0A1210]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_38%_at_50%_34%,rgba(238,243,240,0.8),transparent_75%)] dark:bg-[radial-gradient(ellipse_60%_38%_at_50%_34%,rgba(10,18,16,0.7),transparent_75%)]"
      />

      {MOUNTAIN_IMAGE ? (
        <motion.div
          aria-hidden="true"
          style={{ y: photoY }}
          className="absolute inset-x-0 bottom-0 h-[78%] [mask-image:linear-gradient(to_bottom,transparent,#000_30%)]"
        >
          <Image
            src={MOUNTAIN_IMAGE}
            alt=""
            fill
            sizes="100vw"
            quality={75}
            className="object-cover object-top dark:opacity-60"
          />
        </motion.div>
      ) : (
        LAYERS.map((layer) => (
          <Layer
            key={layer.id}
            layer={layer}
            progress={progress}
            reduce={reduce}
          />
        ))
      )}
      <motion.div style={{ y: textY }} className="relative z-10">
        <RevealHeading text={t(COPY.headline)} reduce={reduce} />

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5, ease }}
          className="mt-10 flex justify-center"
        >
          <Link
            href="/demo"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#00E5A0] py-2.5 pe-2.5 ps-6 text-sm font-bold text-[#04130D] shadow-[0_8px_30px_-6px_rgba(0,229,160,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#33F0B5] hover:shadow-[0_12px_40px_-4px_rgba(0,229,160,0.85)]"
          >
            {t(COPY.cta)}
            <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-[#04130D] text-[#00E5A0]">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                aria-hidden="true"
                className="absolute transition-transform duration-300 ease-out group-hover:translate-x-8 rtl:-scale-x-100 rtl:group-hover:-translate-x-8"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                aria-hidden="true"
                className="absolute -translate-x-8 transition-transform duration-300 ease-out group-hover:translate-x-0 rtl:-scale-x-100 rtl:translate-x-8 rtl:group-hover:translate-x-0"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
