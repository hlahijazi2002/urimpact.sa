"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { useLang } from "../context/LangContext";
import { Section, Head, Reveal, type L } from "./ui";

// فيديو المدير: ملف بمجلد /public، أو رابط YouTube من نوع https://www.youtube.com/embed/VIDEO_ID
const VIDEO_SRC = "/ceo-video.mp4";
const LINKEDIN = "https://www.linkedin.com/in/bassam-aldelewy-75b217141/";
const COPY = {
  eyebrow: { en: "About", ar: "من نحن" } as L,
  heading: { en: "Why we started URIMPACT.", ar: "لماذا أسسنا URIMPACT." } as L,
  accent: { en: "started URIMPACT.", ar: "أسسنا URIMPACT." } as L,
  body: {
    en: "URIMPACT is a sustainability intelligence platform helping organizations accelerate their transition toward responsible, resilient, and low-carbon operations.",
    ar: "URIMPACT منصة ذكاء استدامة تساعد المؤسسات على تسريع انتقالها نحو عمليات مسؤولة ومرنة ومنخفضة الكربون.",
  } as L,
  quote: {
    en: "“We started URIMPACT because Saudi businesses deserve sustainability tools built for their reality — not adapted from somewhere else.”",
    ar: "«أسسنا URIMPACT لأن الشركات السعودية تستحق أدوات استدامة مبنية لواقعها، وليست مستوردة من مكان آخر.»",
  } as L,
  name: { en: "Bassam Aldelewy", ar: "بسام الدليوي" } as L,
  role: { en: "Founder & CEO", ar: "المؤسس والرئيس التنفيذي" } as L,
  li: { en: "View on LinkedIn", ar: "عرض على LinkedIn" } as L,
  watch: { en: "Watch the video", ar: "شاهد الفيديو" } as L,
  sec: { en: "30 seconds", ar: "30 ثانية" } as L,
  close: { en: "Close", ar: "إغلاق" } as L,
  mk: { en: "Our mission", ar: "رسالتنا" } as L,
  mv: {
    en: "To simplify sustainability transformation through intelligent technology and measurable environmental impact.",
    ar: "تبسيط التحول نحو الاستدامة عبر التقنية الذكية والأثر البيئي القابل للقياس.",
  } as L,
  vk: { en: "Our vision", ar: "رؤيتنا" } as L,
  vv: {
    en: "To become the leading sustainability operating system for enterprises across the Middle East and beyond.",
    ar: "أن نصبح نظام التشغيل الرائد للاستدامة للمؤسسات في الشرق الأوسط وخارجه.",
  } as L,
};

export default function About() {
  const { lang, t } = useLang();
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);
  const youtube = VIDEO_SRC.includes("youtube.com");

  const openVideo = () => {
    setPlaying(true);
    dialog.current?.showModal();
  };

  return (
    <Section id="about" label={t(COPY.heading)}>
      <div className="mx-auto max-w-[1170px]">
        <Head
          eyebrow={t(COPY.eyebrow)}
          heading={t(COPY.heading)}
          accent={t(COPY.accent)}
          body={t(COPY.body)}
        />
        <div className="-mx-2 mt-10 grid grid-cols-1 gap-4 sm:mx-0 md:mt-14 lg:grid-cols-[3fr_2fr]">
          <Reveal>
            <div className="flex h-full flex-col justify-between gap-10 rounded-3xl bg-white p-6 sm:gap-14 sm:p-7 md:p-11">
              <blockquote className="max-w-[540px] text-[26px] font-medium leading-[1.25] tracking-[-0.02em] sm:text-3xl sm:leading-[1.2] md:text-4xl rtl:leading-[1.5] rtl:tracking-normal">
                {t(COPY.quote)}
              </blockquote>
              <div className="flex flex-col items-start gap-5 sm:flex-row sm:flex-wrap sm:items-end sm:gap-6">
                <Image
                  src="/bassam-ceo.webp"
                  alt={t(COPY.name)}
                  width={176}
                  height={208}
                  className="h-[128px] w-[104px] rounded-xl object-cover sm:h-[208px] sm:w-[176px]"
                />
                <div className="sm:max-w-[170px]">
                  <p className="text-2xl font-medium leading-tight">
                    {t(COPY.name)}
                  </p>
                  <p className="mt-2 text-base text-[#021C3D]/65">
                    {t(COPY.role)}
                  </p>
                  <a
                    href={LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-[15px] font-medium text-[#00804D] underline underline-offset-4"
                  >
                    {t(COPY.li)}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={openVideo}
                  aria-haspopup="dialog"
                  className="group flex w-full items-center gap-4 border-t border-[#DDE3D5] pt-5 text-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00804D] sm:ms-auto sm:w-auto sm:border-t-0 sm:pt-0"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-14 w-14 flex-none items-center justify-center rounded-full bg-[#DBE64C] text-[#021C3D] transition-transform group-hover:scale-105"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="rtl:-scale-x-100"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                  <span className="text-base font-medium leading-snug">
                    {t(COPY.watch)}
                    <span className="block text-sm font-normal text-[#021C3D]/55">
                      {t(COPY.sec)}
                    </span>
                  </span>
                </button>
              </div>
            </div>
          </Reveal>
          <div className="grid gap-4">
            {[
              { k: COPY.mk, v: COPY.mv, s: "bg-[#00804D]" },
              { k: COPY.vk, v: COPY.vv, s: "bg-[#021C3D]" },
            ].map((c, i) => (
              <Reveal key={i} delay={0.1 * (i + 1)}>
                {/* text-[#fff] لأنه الثيم الفاتح بقلب text-white لغامق */}
                <div
                  className={`flex h-full flex-col justify-between gap-10 rounded-3xl p-6 text-[#fff] sm:gap-14 sm:p-8 ${c.s}`}
                >
                  <span className="text-xl font-medium">{t(c.k)}</span>
                  <p className="text-[26px] font-medium leading-tight tracking-tight">
                    {t(c.v)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* نافذة الفيديو: بتتسكر بزر ✕ أو Esc أو الضغط برّا */}
      <dialog
        ref={dialog}
        aria-label={t(COPY.watch)}
        onClose={() => setPlaying(false)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto w-[min(92vw,960px,calc((95vh-76px)*16/9))] max-w-none overflow-hidden rounded-3xl bg-[#021C3D] p-0 text-[#fff] backdrop:bg-[#021C3D]/80"
      >
        <div className="flex h-[76px] items-center justify-between gap-4 px-6">
          <p className="text-lg font-semibold">
            {t(COPY.name)}
            {lang === "ar" ? "،" : ","} {t(COPY.role)}
          </p>
          <button
            type="button"
            aria-label={t(COPY.close)}
            onClick={() => dialog.current?.close()}
            className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-[#fff]/10 transition-colors hover:bg-[#fff]/20"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        {playing && (
          <div className="aspect-video bg-black">
            {youtube ? (
              <iframe
                src={`${VIDEO_SRC}?autoplay=1`}
                title={t(COPY.watch)}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            ) : (
              <video
                src={VIDEO_SRC}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-cover"
              />
            )}
          </div>
        )}
      </dialog>
    </Section>
  );
}
