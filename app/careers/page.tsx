"use client";
import { motion } from "framer-motion";
import { useLang } from "@/context/LangContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const content = {
  badge: { en: "Careers", ar: "الوظائف" },
  headline: {
    en: "Build the Future of Sustainability",
    ar: "ابنِ مستقبل الاستدامة",
  },
  sub: {
    en: "URIMPACT is growing — we're looking for people who care about climate impact and want to build the tools enterprises need to get there.",
    ar: "URIMPACT في نمو مستمر — نبحث عن أشخاص يهتمون بالأثر المناخي ويريدون بناء الأدوات التي تحتاجها المؤسسات لتحقيق ذلك.",
  },
  whyUs: {
    title: { en: "Why work with us", ar: "ليش تشتغل معنا" },
    points: [
      {
        en: "Work on a product used by real enterprises and government-aligned institutions across Saudi Arabia",
        ar: "اشتغل على منتج يستخدمه مؤسسات حقيقية وجهات مرتبطة بالحكومة بالسعودية",
      },
      {
        en: "Small team, real ownership — your work ships fast and matters",
        ar: "فريق صغير، ملكية حقيقية للعمل — شغلك يوصل بسرعة وله تأثير",
      },
      {
        en: "Direct exposure to Saudi Vision 2030 sustainability priorities",
        ar: "احتكاك مباشر بأولويات الاستدامة ضمن رؤية السعودية 2030",
      },
    ],
  },
  noOpenRoles: {
    en: "We don't have specific openings listed right now, but we're always happy to hear from people who want to be part of what we're building.",
    ar: "ما عندنا وظائف محددة معلنة حاليًا، بس دايمًا يسعدنا نسمع من أي حد يحب يكون جزء من اللي نبنيه.",
  },
  cta: { en: "Get in Touch", ar: "تواصل معنا" },
};

export default function CareersPage() {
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
              {t(content.badge)}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#ffffff] mb-6">
              {t(content.headline)}
            </h1>
            <p className="text-lg text-[#ffffff]/60 leading-relaxed mb-14">
              {t(content.sub)}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <h2 className="text-2xl font-bold text-[#ffffff] mb-6">
              {t(content.whyUs.title)}
            </h2>
            <div className="space-y-4">
              {content.whyUs.points.map((point, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 py-3 border-b border-[#ffffff]/10"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E5A0] mt-2 flex-shrink-0" />
                  <p className="text-[#ffffff]/70">{t(point)}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl border border-[#ffffff]/10 bg-[#00E5A0]/[0.03]"
          >
            <p className="text-[#ffffff]/70 mb-6 leading-relaxed">
              {t(content.noOpenRoles)}
            </p>
            <a
              href="/demo"
              className="inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-[#00E5A0] to-[#00C2FF] text-[#050D0A] font-bold hover:shadow-[0_0_40px_rgba(0,229,160,0.4)] transition-all"
            >
              {t(content.cta)}
            </a>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
