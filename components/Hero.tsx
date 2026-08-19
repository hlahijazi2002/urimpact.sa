"use client";
import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { useTheme } from "../context/ThemeContext";
import { content } from "../data/content";
import Image from "next/image";

function ParticleNetwork({ isDark }: { isDark: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    let mouse = { x: -1000, y: -1000 };

    const COUNT = 55;
    const cols = Math.ceil(Math.sqrt((COUNT * width) / height));
    const rows = Math.ceil(COUNT / cols);
    const cellW = width / cols;
    const cellH = height / rows;

    const particles = Array.from({ length: COUNT }, (_, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      return {
        x: col * cellW + cellW / 2 + (Math.random() - 0.5) * cellW * 0.8,
        y: row * cellH + cellH / 2 + (Math.random() - 0.5) * cellH * 0.8,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      };
    });

    function onResize() {
      width = canvas!.width = canvas!.offsetWidth;
      height = canvas!.height = canvas!.offsetHeight;
    }
    function onMove(e: MouseEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }
    function onLeave() {
      mouse.x = -1000;
      mouse.y = -1000;
    }

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);

    let raf: number;
    function tick() {
      ctx!.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const distToMouse = Math.sqrt(dx * dx + dy * dy);
        if (distToMouse < 120) {
          p.x += dx * 0.01;
          p.y += dy * 0.01;
        }
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 170) {
            const base = isDark ? "0,229,160" : "5,120,80";
            ctx!.strokeStyle = `rgba(${base},${(isDark ? 0.2 : 0.35) * (1 - dist / 170)})`;
            ctx!.lineWidth = 1.2;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
        ctx!.fillStyle = isDark ? "rgba(0,229,160,0.5)" : "rgba(5,120,80,0.6)";
        ctx!.beginPath();
        ctx!.arc(particles[i].x, particles[i].y, 1.6, 0, Math.PI * 2);
        ctx!.fill();
      }

      raf = requestAnimationFrame(tick);
    }
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: "auto" }}
    />
  );
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

function DashboardMockup({ isAr }: { isAr: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-lg mx-auto"
      dir="ltr"
    >
      {/* Glow */}
      <div className="absolute -inset-8 bg-gradient-to-br from-[#00E5A0]/20 via-transparent to-[#00C2FF]/20 rounded-3xl blur-2xl" />

      {/* Card */}
      <div className="relative bg-[#0A1A14]/90 backdrop-blur-xl border border-[#00E5A0]/20 rounded-2xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.5)]">
        {/* Chrome bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#0D2018]">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/60" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <span className="w-3 h-3 rounded-full bg-[#00E5A0]/60" />
          </div>
          <span className="text-white/30 text-xs font-mono ml-2">
            app.urimpact.sa
          </span>
          <span className="ml-auto flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E5A0] animate-pulse" />
            <span className="text-[#00E5A0] text-[10px] font-bold">LIVE</span>
          </span>
        </div>

        <div>
          <Image
            src="/dash-hero.webp"
            alt="dashboard"
            width={550}
            height={600}
            sizes="(max-width: 768px) 100vw, 550px"
          />
        </div>
      </div>

      {/* Floating left */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute -left-8 top-1/4 bg-[#0D2018] border border-[#00E5A0]/30 rounded-xl px-3 py-2 shadow-xl"
      >
        <div className="text-[#00E5A0] text-xs font-semibold">↓ CO₂</div>
        <div className="text-white text-sm font-bold">
          45K {isAr ? "طن" : "tons"}
        </div>
      </motion.div>

      {/* Floating right */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.7, duration: 0.5 }}
        className="absolute -right-6 bottom-1/4 bg-[#0D2018] border border-[#00C2FF]/30 rounded-xl px-3 py-2 shadow-xl"
      >
        <div className="text-[#00C2FF] text-xs font-semibold">IFRS S2</div>
        <div className="text-white text-xs">{isAr ? "جاهز ✓" : "Ready ✓"}</div>
      </motion.div>
    </motion.div>
  );
}

function AnimatedStat({ value, label }: { value: string; label: string }) {
  const match = value.match(/(\d+)(?:–(\d+))?%/);
  const [display, setDisplay] = useState(
    match ? (match[2] ? "0–0%" : "0%") : value,
  );
  const [started, setStarted] = useState(false);

  const start = () => {
    if (started || !match) return;
    setStarted(true);
    const end1 = parseInt(match[1]);
    const end2 = match[2] ? parseInt(match[2]) : null;
    const duration = 1200;
    const startTime = performance.now();

    function tick(now: number) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const cur1 = Math.round(end1 * eased);
      setDisplay(
        end2 !== null ? `${cur1}–${Math.round(end2 * eased)}%` : `${cur1}%`,
      );
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  };

  return (
    <motion.div
      onViewportEnter={start}
      viewport={{ once: true, margin: "-50px" }}
      className="space-y-1"
    >
      <div className="text-3xl font-black text-[#00E5A0]">{display}</div>
      <div className="text-white/40 text-xs">{label}</div>
    </motion.div>
  );
}

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({});

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 6;
    const rotateX = -((y - centerY) / centerY) * 6;
    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`,
    });
  }

  function handleLeave() {
    setStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)",
    });
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        ...style,
        transition: "transform 0.2s ease-out",
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </div>
  );
}

function MagneticButton({ href, label }: { href: string; label: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [style, setStyle] = useState({});

  useEffect(() => {
    const RADIUS = 120;

    function handleMove(e: MouseEvent) {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < RADIUS) {
        const pull = (1 - dist / RADIUS) * 0.5;
        setStyle({
          transform: `translate(${dx * pull}px, ${dy * pull}px)`,
        });
      } else {
        setStyle({ transform: "translate(0px, 0px)" });
      }
    }

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <a
      ref={ref}
      href={href}
      style={{ ...style, transition: "transform 0.15s ease-out" }}
      className="group px-8 py-4 rounded-xl bg-gradient-to-r from-[#00E5A0] to-[#00C2FF] text-[#050D0A] font-bold text-base hover:shadow-[0_0_40px_rgba(0,229,160,0.4)] transition-shadow duration-300 inline-flex items-center gap-2"
    >
      {label}
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        className="transition-transform duration-300 group-hover:translate-x-1"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </a>
  );
}
export default function Hero() {
  const { lang, t } = useLang();
  const { theme } = useTheme();
  const h = content.hero;
  const isAr = lang === "ar";
  const isDark = theme === "dark";

  return (
    <section
      className="relative  flex items-center overflow-hidden pt-10 lg:pt-12"
      dir={isAr ? "rtl" : "ltr"}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#050D0A]">
        <ParticleNetwork isDark={isDark} />
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-[#00E5A0]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#00C2FF]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container-main py-14 grid lg:grid-cols-2 gap-16 items-center w-full">
        {/* Left Content */}
        <div className={`space-y-8 ${isAr ? "text-right" : ""}`}>
          {/* Badge */}
          <motion.div {...fadeUp(0.1)}>
            <span
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00E5A0]/30 bg-[#00E5A0]/10 text-[#00E5A0] text-sm font-medium ${isAr ? "flex-row-reverse" : ""}`}
            >
              <span className="w-2 h-2 rounded-full bg-[#00E5A0] animate-pulse" />
              {t(h.badge)}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.div {...fadeUp(0.2)} className="space-y-2">
            <h1 className="text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white">
              <span
                className={`block text-[#00E5A0] ${isAr ? "text-white" : ""}`}
              >
                {t(h.headline1)}
              </span>
              <span className="block">{t(h.headline2)}</span>
              <span
                className={`block relative ${isAr ? "text-[#00E5A0]" : ""}`}
              >
                {t(h.headline3)}
              </span>
            </h1>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            {...fadeUp(0.3)}
            className="text-white/60 text-lg leading-relaxed max-w-xl"
          >
            {t(h.subheadline)}
          </motion.p>

          {/* CTAs */}
          <motion.div {...fadeUp(0.4)} className={`flex gap-4 flex-wrap`}>
            <a
              href="/demo"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#00E5A0] to-[#00C2FF] text-[#050D0A] font-bold text-base hover:shadow-[0_0_40px_rgba(0,229,160,0.4)] transition-all duration-300 hover:scale-[1.02]"
            >
              {t(h.cta1)}
            </a>
            <a
              href="/#platform"
              className="px-8 py-4 rounded-xl border border-white/20 text-white font-medium text-base hover:bg-white/5 hover:border-white/40 transition-all duration-300"
            >
              {t(h.cta2)}
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div {...fadeUp(0.5)} className={`flex gap-8 pt-4 `}>
            {h.stats.map((stat, i) => (
              <AnimatedStat key={i} value={stat.value} label={t(stat.label)} />
            ))}
          </motion.div>

          {/* Trust Strip */}
          <motion.div {...fadeUp(0.6)} className={`flex flex-wrap gap-3 pt-2`}>
            {h.trustItems.map((item, i) => (
              <span
                key={i}
                className="text-xs text-white/40 px-3 py-1 rounded-full border border-white/10 hover:border-[#00E5A0]/30 hover:text-white/60 transition-all duration-200"
              >
                {t(item)}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right Visual */}
        <TiltCard>
          <DashboardMockup isAr={isAr} />
        </TiltCard>
      </div>
    </section>
  );
}
