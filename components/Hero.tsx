"use client";
import { useRef, useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { useLang } from "../context/LangContext";
import { content } from "../data/content";

const COPY = {
  headline: {
    en: "Net Zero, engineered for Saudi Arabia.",
    ar: "الحياد الصفري، صُمّم للمملكة.",
  },
  cta: { en: "Talk to our experts", ar: "تحدّث مع خبرائنا" },
  trusted: {
    en: "Trusted by leading institutions across Saudi Arabia",
    ar: "موثوق من مؤسسات رائدة في المملكة",
  },
};

const VIDEOS = [
  {
    desktop: "/hero.mp4",
    mobile: "/hero-mobile.mp4",
    poster: "/hero-poster.jpg",
  },
  {
    desktop: "/office-hero.mp4",
    mobile: "/office-hero-mobile.mp4",
    poster: "/office-hero-poster.jpg",
  },
  {
    desktop: "/riyadh-hero.mp4",
    mobile: "/riyadh-hero-mobile.mp4",
    poster: "/riyadh-hero-poster.jpg",
  },
  {
    desktop: "/earth-hero.mp4",
    mobile: "/earth-hero-mobile.mp4",
    poster: "/earth-hero-poster.jpg",
  },
  {
    desktop: "/hero-5.mp4",
    mobile: "/hero-5-mobile.mp4",
    poster: "/hero-5-poster.jpg",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_res; uniform float u_time; uniform vec2 u_mouse;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++){ v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}
void main(){
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y * 1.7 + u_mouse * 0.12;
  float t = u_time;
  vec2 q = vec2(fbm(p + t * 0.15), fbm(p + vec2(5.2, 1.3) - t * 0.12));
  vec2 r = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + 0.25 * t), fbm(p + 3.0 * q + vec2(8.3, 2.8) + 0.2 * t));
  float f = fbm(p + 3.0 * r);

  vec3 deep = vec3(0.020, 0.150, 0.130);
  vec3 teal = vec3(0.000, 0.470, 0.400);
  vec3 mint = vec3(0.100, 1.000, 0.720);
  vec3 cyan = vec3(0.080, 0.820, 1.000);

  vec3 col = mix(deep, teal, smoothstep(0.2, 0.7, f));
  float glow = smoothstep(0.55, 0.95, f * f * 2.0 + q.y * 0.25);
  col = mix(col, mix(mint, cyan, clamp(r.x * 1.4, 0.0, 1.0)), glow * 0.8);

  float line = smoothstep(0.46, 0.5, abs(fract(f * 10.0) - 0.5));
  col += mint * line * 0.16;

  float vig = smoothstep(1.25, 0.2, length(uv - 0.5));
  col *= 0.62 + 0.7 * vig;
  gl_FragColor = vec4(col, 1.0);
}`;

function ShaderBackdrop({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      return shader;
    };

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    let time = 8;
    let last = performance.now();
    let raf = 0;
    let visible = true;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const scale = parent.offsetWidth < 768 ? 0.42 : 0.6;
      canvas.width = Math.max(2, Math.floor(parent.offsetWidth * scale));
      canvas.height = Math.max(2, Math.floor(parent.offsetHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = () => {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, time);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (visible) {
        time += dt * 0.35;
        mouse.x += (mouse.tx - mouse.x) * 0.04;
        mouse.y += (mouse.ty - mouse.y) * 0.04;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };

    resize();
    draw();
    if (!reduce) raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(parent);

    const io = new IntersectionObserver(
      ([entry]) => (visible = entry.isIntersecting),
    );
    io.observe(canvas);

    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [reduce]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}

function VideoStage({
  index,
  mobile,
  onNext,
}: {
  index: number;
  mobile: boolean;
  onNext: () => void;
}) {
  const errors = useRef(0);
  const single = VIDEOS.length === 1;
  const upcoming = (index + 1) % VIDEOS.length;
  const pick = (i: number) => (mobile ? VIDEOS[i].mobile : VIDEOS[i].desktop);

  const handleError = () => {
    errors.current += 1;
    if (errors.current < VIDEOS.length) onNext();
  };

  return (
    <>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${VIDEOS[index].poster})` }}
      />
      <AnimatePresence>
        <motion.video
          key={index}
          src={pick(index)}
          poster={VIDEOS[index].poster}
          autoPlay
          muted
          playsInline
          loop={single}
          preload="auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          onEnded={onNext}
          onError={handleError}
          onLoadedData={() => (errors.current = 0)}
          className="absolute inset-0 h-full w-full object-cover saturate-[0.85]"
        />
      </AnimatePresence>
      {!single && (
        <video
          key={`next-${upcoming}`}
          src={pick(upcoming)}
          preload="auto"
          muted
          playsInline
          aria-hidden="true"
          style={{ position: "absolute", width: 0, height: 0, opacity: 0 }}
        />
      )}
      <div className="absolute inset-0 bg-[#04352F]/60 mix-blend-multiply" />
      <div className="absolute inset-0 bg-[#050D0A]/35" />
    </>
  );
}

function Headline({
  text,
  reduce,
  isAr,
}: {
  text: string;
  reduce: boolean;
  isAr: boolean;
}) {
  return (
    <h1
      aria-label={text}
      className={`mx-auto max-w-4xl text-center font-black !text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.45)] ${
        isAr
          ? "text-[clamp(2rem,4.6vw,3.8rem)] leading-[1.3]"
          : "text-[clamp(2.1rem,5vw,4.2rem)] leading-[1.06] tracking-tight"
      }`}
    >
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="mx-[0.13em] inline-block overflow-hidden py-[0.1em] align-bottom"
        >
          <motion.span
            initial={{ y: reduce ? 0 : "115%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.3 + i * 0.09, ease }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

function Arrow({ className }: { className: string }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function CTA({ label, reduce }: { label: string; reduce: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.2 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.2 });

  useEffect(() => {
    if (reduce) return;
    const radius = 130;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !box.current) return;
      const r = box.current.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const dist = Math.hypot(dx, dy);

      if (dist < radius) {
        const pull = (1 - dist / radius) * 0.35;
        x.set(dx * pull);
        y.set(dy * pull);
      } else {
        x.set(0);
        y.set(0);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, x, y]);

  return (
    <motion.div ref={box} style={{ x: sx, y: sy }} className="inline-block">
      <Link
        href="/demo"
        className="group relative inline-flex items-center gap-2.5 rounded-full bg-[#00E5A0] py-2.5 pe-2.5 ps-6 text-sm font-bold !text-[#04130D] shadow-[0_8px_30px_-6px_rgba(0,229,160,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#33F0B5] hover:shadow-[0_12px_40px_-4px_rgba(0,229,160,0.85)]"
      >
        <span>{label}</span>
        <span className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-[#04130D] text-[#00E5A0]">
          <Arrow className="absolute transition-transform duration-300 ease-out group-hover:translate-x-7 rtl:-scale-x-100 rtl:group-hover:-translate-x-7" />
          <Arrow className="absolute -translate-x-7 transition-transform duration-300 ease-out group-hover:translate-x-0 rtl:-scale-x-100 rtl:translate-x-7 rtl:group-hover:translate-x-0" />
        </span>
      </Link>
    </motion.div>
  );
}

export default function Hero() {
  const { lang, t } = useLang();
  const isAr = lang === "ar";
  const reduce = !!useReducedMotion();

  const [index, setIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [mobile, setMobile] = useState(false);
  const next = useCallback(() => setIndex((i) => (i + 1) % VIDEOS.length), []);

  useEffect(() => {
    setMobile(window.matchMedia("(max-width: 767px)").matches);
    setMounted(true);
  }, []);

  const items = content.partners.items;
  const partners = [...items, ...items, ...items];

  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.18]);
  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", reduce ? "0%" : "12%"],
  );
  const dim = useTransform(scrollYProgress, [0, 0.8], [0, 0.65]);
  const textY = useTransform(scrollYProgress, [0, 0.6], [0, reduce ? 0 : -90]);
  const textOpacity = useTransform(
    scrollYProgress,
    [0, 0.5],
    [1, reduce ? 1 : 0],
  );

  return (
    <section
      ref={ref}
      dir={isAr ? "rtl" : "ltr"}
      className="hero-root relative flex min-h-[640px] flex-col overflow-hidden bg-[#050D0A] [min-height:max(640px,100svh)]"
    >
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_30%,#0F6B5C_0%,#0A3A3A_55%,#061A1C_100%)]"
        aria-hidden="true"
      >
        <ShaderBackdrop reduce={reduce} />
        {mounted && !reduce && (
          <VideoStage index={index} mobile={mobile} onNext={next} />
        )}
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_48%,rgba(4,16,13,0.62),transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050D0A]/40 via-transparent to-[#050D0A]/70"
      />
      <motion.div
        aria-hidden="true"
        style={{ opacity: dim }}
        className="pointer-events-none absolute inset-0 bg-[#050D0A]"
      />

      <div className="container-main relative z-10 flex flex-1 flex-col items-center justify-center pb-12 pt-32 text-center lg:pb-16">
        <motion.div style={{ y: textY, opacity: textOpacity }}>
          <Headline text={t(COPY.headline)} reduce={reduce} isAr={isAr} />
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease }}
            className="mt-8 flex justify-center"
          >
            <CTA label={t(COPY.cta)} reduce={reduce} />
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.5, ease }}
        className="relative z-10 py-7"
      >
        <div className="container-main mb-5 text-center text-xs font-medium tracking-wide !text-white/75 sm:text-sm">
          {t(COPY.trusted)}
        </div>
        <div
          dir="ltr"
          className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
        >
          <motion.ul
            animate={reduce ? undefined : { x: ["0%", `-${100 / 3}%`] }}
            transition={{ duration: 45, ease: "linear", repeat: Infinity }}
            className="flex w-max items-center gap-16 pe-16 sm:gap-24 sm:pe-24"
          >
            {partners.map((partner, i) => (
              <li
                key={i}
                aria-hidden={i >= items.length}
                className="flex h-14 flex-shrink-0 items-center sm:h-16"
              >
                <Image
                  src={partner.logo}
                  alt={i < items.length ? partner.name : ""}
                  title={partner.name}
                  width={200}
                  height={80}
                  unoptimized
                  className="h-12 w-auto max-w-[180px] object-contain sm:h-14"
                />
              </li>
            ))}
          </motion.ul>
        </div>
      </motion.div>
    </section>
  );
}
