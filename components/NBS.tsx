"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { content } from "../data/content";
import { Icon } from "../data/icons";

const ZONES = [
  {
    icon: "tree" as const,
    title: { en: "Urban Landscaping", ar: "التشجير والتنسيق الحضري" },
    desc: {
      en: "Greening urban spaces to reduce heat and improve air quality.",
      ar: "تخضير المساحات الحضرية لتقليل الحرارة وتحسين جودة الهواء.",
    },
  },
  {
    icon: "globe" as const,
    title: { en: "Biodiversity Restoration", ar: "استعادة التنوع البيولوجي" },
    desc: {
      en: "Restoring native habitats to support local ecosystems.",
      ar: "استعادة الموائل الأصلية لدعم الأنظمة البيئية المحلية.",
    },
  },
  {
    icon: "water-drop" as const,
    title: { en: "Carbon Sink Enhancement", ar: "تعزيز مصارف الكربون" },
    desc: {
      en: "Strengthening natural carbon capture through targeted land initiatives.",
      ar: "تعزيز الامتصاص الطبيعي للكربون عبر مبادرات أرضية مستهدفة.",
    },
  },
];

function InteractiveMap({
  isAr,
  t,
}: {
  isAr: boolean;
  t: (obj: { en: string; ar: string }) => string;
}) {
  const [active, setActive] = useState(0);
  const zone = ZONES[active];

  return (
    <div className="max-w-md mx-auto">
      <div className="grid grid-cols-3 gap-3 mb-6">
        {ZONES.map((z, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-[1px] transition-all duration-300 ${
              active === i
                ? "border-[#00E5A0]/60 bg-[#00E5A0]/10"
                : "border-white/10 bg-white/[0.02] hover:border-white/20"
            }`}
          >
            <Icon
              name={z.icon}
              size={26}
              className={active === i ? "text-[#00E5A0]" : "text-white/50"}
            />
            <span
              className={`text-xs text-center leading-tight ${
                active === i ? "text-white" : "text-white/50"
              }`}
            >
              {t(z.title)}
            </span>
          </button>
        ))}
      </div>

      <motion.div
        key={active}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="p-6 rounded-2xl border-[1px] border-[#00E5A0]/30 bg-[#00E5A0]/5"
      >
        <div className="flex items-center gap-2 mb-3">
          <Icon name={zone.icon} size={22} className="text-[#00E5A0]" />
          <h3 className="text-white font-semibold">{t(zone.title)}</h3>
        </div>
        <p className="text-white/60 text-sm leading-relaxed">{t(zone.desc)}</p>
      </motion.div>
    </div>
  );
}

export default function NBS() {
  const { lang, t } = useLang();
  const n = content.nbs;
  const isAr = lang === "ar";

  return (
    <section
      id="nbs"
      className="relative py-10 md:py-14 lg:py-16 overflow-hidden bg-[#050D0A]"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#050D0A] via-[#0A1A0D]/80 to-[#050D0A]" />
        <svg
          className="absolute inset-0 w-full h-full opacity-10"
          viewBox="0 0 1440 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <ellipse cx="200" cy="400" rx="300" ry="200" fill="#00E5A0" />
          <ellipse cx="1200" cy="300" rx="250" ry="180" fill="#39D353" />
          <ellipse cx="700" cy="700" rx="400" ry="150" fill="#00C2FF" />
        </svg>
      </div>

      <div className="relative z-10 container-main">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-none"
          >
            <InteractiveMap isAr={isAr} t={t} />
          </motion.div>

          <div
            className={`order-1 lg:order-none ${isAr ? "text-right lg:order-1" : ""}`}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex items-center gap-3 mb-6 ${isAr ? "flex-row-reverse justify-end" : ""}`}
            >
              <span className="w-8 h-px bg-[#00E5A0]" />
              <span className="text-[#00E5A0] text-sm font-semibold uppercase tracking-widest">
                {t(n.sectionLabel)}
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight"
            >
              {t(n.headline)}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-white/60 text-lg leading-relaxed"
            >
              {t(n.body)}
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
