"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { useLang } from "../../../context/LangContext";
import { content } from "../../../data/content";

const SCOPES = [
  {
    number: "01",
    title: { en: "Scope 1", ar: "النطاق 1" },
    desc: { en: "Direct emissions", ar: "انبعاثات مباشرة" },
  },
  {
    number: "02",
    title: { en: "Scope 2", ar: "النطاق 2" },
    desc: { en: "Purchased energy", ar: "طاقة مشتراة" },
  },
  {
    number: "03",
    title: { en: "Scope 3", ar: "النطاق 3" },
    desc: { en: "Value chain", ar: "سلسلة القيمة" },
  },
];

// Slow-drifting topographic lines — an original animated backdrop.
function TopographicBackground() {
  const lines = [
    "M-100,120 C150,60 350,180 600,100 S950,40 1200,120",
    "M-100,220 C200,160 400,280 650,200 S1000,140 1200,220",
    "M-100,320 C180,260 420,380 660,300 S980,240 1200,320",
    "M-100,420 C220,360 380,480 640,400 S1020,340 1200,420",
  ];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg
        viewBox="0 0 1200 500"
        preserveAspectRatio="none"
        className="w-full h-full opacity-[0.35]"
      >
        {lines.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            fill="none"
            stroke={i % 2 === 0 ? "#00C2FF" : "#00E5A0"}
            strokeWidth="1"
            initial={{ x: 0 }}
            animate={{ x: [0, -40, 0] }}
            transition={{
              duration: 14 + i * 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>
    </div>
  );
}

// Our own product dashboard, blurred into an ambient backdrop —
// ties the page to the real software, not a generic stock scene.
function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.img
        src="/dash-ghg.webp"
        alt=""
        initial={{ scale: 1 }}
        animate={{ scale: 1.08 }}
        transition={{ duration: 24, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full object-cover opacity-[0.18] blur-sm"
      />
      <TopographicBackground />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050D0A] via-[#050D0A]/50 to-[#050D0A]" />
    </div>
  );
}

export default function GHGAccountingPage() {
  const { lang, t } = useLang();
  const isAr = lang === "ar";
  const ghg = content.platform.modules.find((m) => m.id === "ghg")!;

  return (
    <>
      <Navbar />
      <main
        className="relative bg-[#060E0B] min-h-screen overflow-hidden"
        dir={isAr ? "rtl" : "ltr"}
      >
        {/* Hero band with the ambient dashboard backdrop */}
        <div className="relative pt-32 pb-16">
          <HeroBackground />
          <div className="relative container-main">
            <Link
              href="/#platform"
              className="text-sm text-[#ffffff]/50 hover:text-[#00E5A0] transition-colors"
            >
              {isAr ? "← رجوع للمنصة" : "← Back to Platform"}
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-6 max-w-3xl"
            >
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
                style={{
                  color: ghg.color,
                  backgroundColor: `${ghg.color}1A`,
                  border: `1px solid ${ghg.color}33`,
                }}
              >
                {t(content.platform.sectionLabel)}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-[#ffffff] mb-6">
                {t(ghg.title)}
              </h1>
              <p className="text-lg text-[#ffffff]/60 leading-relaxed">
                {t(ghg.desc)}
              </p>
            </motion.div>

            {/* Signature moment: Scope 1 / 2 / 3, animated in sequence */}
            <div className="mt-14 grid sm:grid-cols-3 gap-5">
              {SCOPES.map((scope, i) => (
                <motion.div
                  key={scope.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="relative p-6 rounded-2xl border overflow-hidden backdrop-blur-sm"
                  style={{
                    borderColor: `${ghg.color}33`,
                    background: `linear-gradient(135deg, ${ghg.color}14, transparent)`,
                  }}
                >
                  <span
                    className="absolute -top-3 -right-1 text-6xl font-bold opacity-10 select-none"
                    style={{ color: ghg.color }}
                  >
                    {scope.number}
                  </span>
                  <p className="relative text-[#ffffff] font-semibold text-lg">
                    {t(scope.title)}
                  </p>
                  <p className="relative text-[#ffffff]/50 text-sm mt-1">
                    {t(scope.desc)}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className="relative container-main pb-24">
          <div className="grid sm:grid-cols-2 gap-5">
            {ghg.features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="p-6 rounded-2xl border border-[#ffffff]/10 bg-white/[0.03]"
              >
                <div
                  className="w-2 h-2 rounded-full mb-4"
                  style={{ backgroundColor: ghg.color }}
                />
                <p className="text-[#ffffff] font-medium">{t(feature)}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Link
              href="/demo"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#00E5A0] to-[#00C2FF] text-[#050D0A] font-semibold hover:shadow-[0_0_24px_rgba(0,229,160,0.4)] transition-all"
            >
              {isAr ? "اطلب عرضًا توضيحيًا" : "Request a Demo"}
            </Link>
            <Link
              href="/#platform"
              className="px-8 py-4 rounded-xl border border-white/20 text-[#ffffff] font-medium hover:bg-white/5 transition-all"
            >
              {isAr ? "استكشف باقي المنصة" : "Explore the Full Platform"}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}