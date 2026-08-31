"use client";
import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { useLang } from "../context/LangContext";
import { content } from "../data/content";
import { Icon } from "@/data/icons";

export default function Platform() {
  const { lang, t } = useLang();
  const pl = content.platform;
  const isAr = lang === "ar";
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hoveredTab, setHoveredTab] = useState<number | null>(null);

  const activeModule = pl.modules[active];

  useEffect(() => {
    if (isPaused || !autoPlay) return;
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % pl.modules.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, autoPlay, pl.modules.length]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5;
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const videoY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section
      ref={sectionRef}
      id="platform"
      className="relative py-10 md:py-14 lg:py-16 overflow-hidden"
      style={{ backgroundColor: "#050D0A" }}
      dir={isAr ? "rtl" : "ltr"}
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.video
          ref={videoRef}
          style={{ y: videoY }}
          autoPlay
          muted
          loop
          playsInline
          poster="/platform-bg-poster.webp"
          className="absolute inset-0 w-full h-[130%] -top-[15%] object-cover opacity-70"
        >
          <source src="/platform-bg.mp4" type="video/mp4" />
        </motion.video>

        <div
          className="absolute inset-0"
          style={{ backgroundColor: "rgba(5,13,10,0.45)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, #050D0A, transparent, #050D0A)",
          }}
        />
      </div>

      <div className="absolute inset-0 z-0">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00E5A0]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container-main">
        <div className={`relative mb-16 ${isAr ? "text-right" : ""}`}>
          <div
            className="absolute -inset-8 blur-3xl rounded-3xl -z-10"
            style={{ backgroundColor: "rgba(5,13,10,0.9)" }}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`flex items-center gap-3 mb-6 `}
          >
            <span className="w-8 h-px" style={{ backgroundColor: "#00E5A0" }} />
            <span
              className="text-sm font-semibold uppercase tracking-widest"
              style={{ color: "#00E5A0" }}
            >
              {t(pl.sectionLabel)}
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-black mb-6 max-w-2xl"
            style={{ color: "#ffffff" }}
          >
            {t(pl.headline)}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-lg max-w-2xl leading-relaxed"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            {t(pl.intro)}
          </motion.p>
        </div>

        <div
          className={`flex flex-wrap gap-2 mb-12 `}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {pl.modules.map((mod, i) => (
            <motion.button
              key={mod.id}
              onClick={() => {
                setActive(i);
                setAutoPlay(false);
              }}
              onMouseEnter={() => setHoveredTab(i)}
              onMouseLeave={() => setHoveredTab(null)}
              whileTap={{ scale: 0.97 }}
              className="relative overflow-hidden flex items-center gap-3 px-5 py-3 rounded-xl border text-sm font-medium transition-all duration-300 !bg-transparent"
              style={
                active === i
                  ? {
                      background: `linear-gradient(135deg, ${mod.color}ee, ${mod.color}99)`,
                      borderColor: "transparent",
                      color: "#050D0A",
                    }
                  : {
                      borderColor:
                        hoveredTab === i
                          ? "rgba(255,255,255,0.3)"
                          : "rgba(255,255,255,0.15)",
                      color:
                        hoveredTab === i
                          ? "rgba(255,255,255,0.95)"
                          : "rgba(255,255,255,0.65)",
                      backgroundColor:
                        hoveredTab === i
                          ? "rgba(255,255,255,0.08)"
                          : "rgba(255,255,255,0.03)",
                    }
              }
            >
              <span className="text-xl">
                <Icon name={mod.icon} size={24} />
              </span>
              {t(mod.title)}
              {active === i && !isPaused && autoPlay && (
                <motion.span
                  key={active}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 5, ease: "linear" }}
                  style={{
                    transformOrigin: isAr ? "right" : "left",
                    backgroundColor: "rgba(5,13,10,0.3)",
                  }}
                  className="absolute bottom-0 left-0 right-0 h-[3px]"
                />
              )}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-2 gap-10 items-center"
          >
            <div className={`space-y-8`}>
              <div>
                <div
                  className="flex items-center gap-4 mb-4"
                  style={{ flexDirection: "row" }}
                >
                  <span
                    className="text-4xl w-14 h-14 flex items-center justify-center rounded-2xl"
                    style={{
                      background: `${activeModule.color}15`,
                      color: activeModule.color,
                    }}
                  >
                    <Icon name={activeModule.icon} size={24} />
                  </span>
                  <h3
                    className="text-3xl font-black"
                    style={{ color: "#ffffff" }}
                  >
                    {t(activeModule.title)}
                  </h3>
                </div>
                <p
                  className="text-base leading-relaxed"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                >
                  {t(activeModule.desc)}
                </p>
              </div>

              <div className={`grid grid-cols-2 gap-3`}>
                {activeModule.features.map((feat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: isAr ? 10 : -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-3 p-3 rounded-xl"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    <span
                      className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center"
                      style={{ background: `${activeModule.color}20` }}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ background: activeModule.color }}
                      />
                    </span>
                    <span
                      className="text-sm"
                      style={{ color: "rgba(255,255,255,0.7)" }}
                    >
                      {t(feat)}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div
                className="absolute -inset-4 rounded-3xl blur-2xl opacity-20"
                style={{
                  background: `radial-gradient(circle, ${activeModule.color}, transparent)`,
                }}
              />
              <div
                className="relative rounded-2xl p-8 overflow-hidden"
                style={{
                  backgroundColor: "rgba(10,26,20,0.8)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div
                  className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-20"
                  style={{ background: activeModule.color }}
                />
                <div className="relative z-10">
                  <div className="flex justify-start gap-2 items-center">
                    <div className="text-5xl opacity-60">
                      <Icon name={activeModule.icon} size={24} />
                    </div>
                    <h4
                      className="text-2xl font-bold"
                      style={{ color: activeModule.color }}
                    >
                      {t(activeModule.title)}
                    </h4>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {activeModule.features.map((feat, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg"
                        style={{
                          backgroundColor: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.1)",
                        }}
                      >
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          style={{ flexShrink: 0 }}
                        >
                          <path
                            d="M20 6L9 17l-5-5"
                            stroke={activeModule.color}
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span
                          className="text-xs leading-tight"
                          style={{ color: "rgba(255,255,255,0.6)" }}
                        >
                          {t(feat)}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
