"use client";
import { motion } from "framer-motion";
import { useLang } from "@/context/LangContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type Bi = { en: string; ar: string };
type Section = { heading: Bi; body: Bi };

export default function LegalLayout({
  badge,
  title,
  updated,
  sections,
}: {
  badge: Bi;
  title: Bi;
  updated: Bi;
  sections: Section[];
}) {
  const { lang, t } = useLang();
  const isAr = lang === "ar";

  return (
    <>
      <Navbar />
      <main
        className="relative bg-[#050D0A] min-h-screen pt-32 pb-24"
        dir={isAr ? "rtl" : "ltr"}
      >
        <div className="container-main max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 text-[#00E5A0] bg-[#00E5A0]/10 border border-[#00E5A0]/30">
              {t(badge)}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              {t(title)}
            </h1>
            <p className="text-sm text-white/40 mb-14">{t(updated)}</p>
          </motion.div>

          <div className="space-y-10">
            {sections.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-xl font-bold text-white mb-3">
                  {t(s.heading)}
                </h2>
                <p className="text-white/60 leading-relaxed whitespace-pre-line">
                  {t(s.body)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
