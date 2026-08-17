"use client";
import { motion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { content } from "../data/content";

// One step — darkens/lights up automatically in sequence
// the moment the section comes into view (no scroll-tracking needed).
function StepCard({
  step,
  index,
  total,
  isAr,
}: {
  step: {
    num: string;
    title: { en: string; ar: string };
    desc: { en: string; ar: string };
  };
  index: number;
  total: number;
  isAr: boolean;
}) {
  const { t } = useLang();

  return (
    <motion.div
      initial={{ opacity: 0.3 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.4, delay: index * 0.35 }}
      className={`relative group text-center ${isAr ? "text-right lg:text-right" : ""}`}
    >
      <div className="relative flex justify-center mb-6">
        <motion.div
          initial={{
            borderColor: "rgba(0,229,160,0.15)",
            boxShadow: "0 0 0px rgba(0,229,160,0)",
          }}
          whileInView={{
            borderColor: "rgba(0,229,160,0.7)",
            boxShadow: "0 0 24px rgba(0,229,160,0.35)",
          }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.4, delay: index * 0.35 }}
          className="relative w-16 h-16 rounded-2xl bg-[#0A1A14] border flex items-center justify-center"
        >
          <span className="text-[#00E5A0] font-black text-lg">{step.num}</span>
        </motion.div>
        {index < total - 1 && (
          <div
            className={`absolute top-1/2 ${isAr ? "left-0 -translate-x-full" : "right-0 translate-x-full"} -translate-y-1/2 hidden lg:flex items-center`}
          >
            <div className="w-8 h-px bg-[#00E5A0]/30" />
            <div
              className={`w-0 h-0 border-t-4 border-b-4 border-transparent ${isAr ? "border-r-4 border-r-[#00E5A0]/30 rotate-180" : "border-l-4 border-l-[#00E5A0]/30"}`}
            />
          </div>
        )}
      </div>

      <h3 className="text-white font-bold text-lg mb-2">{t(step.title)}</h3>
      <p className="text-white/40 text-sm leading-relaxed">{t(step.desc)}</p>
    </motion.div>
  );
}

export default function HowItWorks() {
  const { lang, t } = useLang();
  const h = content.howItWorks;
  const isAr = lang === "ar";

  return (
    <section className="relative py-10 md:py-14 lg:py-16 bg-[#030A07] overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(0,229,160,1) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 container-main">
        {/* Header */}
        <div className={`text-center mb-20 ${isAr ? "text-right" : ""}`}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`flex items-center gap-3 mb-6 ${isAr ? "flex-row-reverse justify-end" : "justify-center"}`}
          >
            <span className="w-8 h-px bg-[#00E5A0]" />
            <span className="text-[#00E5A0] text-sm font-semibold uppercase tracking-widest">
              {t(h.sectionLabel)}
            </span>
            <span className="w-8 h-px bg-[#00E5A0]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-black text-white"
          >
            {t(h.headline)}
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line — dim base track */}
          <div
            className={`absolute top-16 left-0 right-0 h-px bg-white/10 hidden lg:block`}
          />
          {/* Connector line — fills in once, timed with the last step */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 0.4 + (h.steps.length - 1) * 0.35,
              ease: "linear",
            }}
            style={{ transformOrigin: isAr ? "right" : "left" }}
            className="absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-[#00E5A0] to-[#00C2FF] hidden lg:block"
          />

          <div
            className={`grid lg:grid-cols-5 gap-8 ${isAr ? "direction-rtl" : ""}`}
          >
            {h.steps.map((step, i) => (
              <StepCard
                key={i}
                step={step}
                index={i}
                total={h.steps.length}
                isAr={isAr}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
