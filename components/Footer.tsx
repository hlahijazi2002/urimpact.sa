"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import emailjs from "@emailjs/browser";
import { useLang } from "../context/LangContext";
import { content } from "../data/content";

const ease = [0.22, 1, 0.36, 1] as const;

type Status = "idle" | "sending" | "sent" | "error";
type L = { en: string; ar: string };
type FooterLink = L & { href?: string };
type FooterColumn = { label: L; links: FooterLink[] };

const UI = {
  email: { en: "Email address", ar: "البريد الإلكتروني" },
  consent: {
    en: "By subscribing you agree to receive occasional emails from URIMPACT. You can unsubscribe at any time.",
    ar: "باشتراكك توافق على استلام رسائل بريدية من يورامباكت من وقت لآخر. ويمكنك إلغاء الاشتراك في أي وقت.",
  },
  sending: { en: "Sending...", ar: "جارٍ الإرسال..." },
  sent: {
    en: "You're subscribed — thank you!",
    ar: "تم الاشتراك بنجاح، شكراً لك!",
  },
  error: {
    en: "Something went wrong, please try again",
    ar: "حدث خطأ، حاول مرة أخرى",
  },
  general: { en: "General inquiries", ar: "الاستفسارات العامة" },
  whatsapp: { en: "WhatsApp", ar: "واتساب" },
  demo: { en: "Request a demo", ar: "اطلب عرضاً" },
  legal: { en: "Legal", ar: "قانوني" },
  top: { en: "Back to top", ar: "العودة للأعلى" },
  tagline: {
    en: "Sustainability intelligence platform for enterprises across the Middle East",
    ar: "منصة ذكاء الاستدامة للشركات في الشرق الأوسط",
  },
};

const BADGES = ["GRI", "IFRS", "ISO 14064"];

function ArrowCircle() {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B2A22] text-[#F2FBF7] transition-transform duration-300 group-hover:translate-x-0.5 dark:bg-[#F2FBF7] dark:text-[#04130D] rtl:group-hover:-translate-x-0.5">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        aria-hidden="true"
        className="rtl:-scale-x-100"
      >
        <path d="M9 6l6 6-6 6" />
      </svg>
    </span>
  );
}

function Column({
  col,
  resolve,
}: {
  col: FooterColumn;
  resolve: (href?: string) => string;
}) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[#141414]/10 py-4 dark:border-[#F2FBF7]/10 lg:border-0 lg:py-0">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between text-start font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#141414]/50 dark:text-[#F2FBF7]/50 lg:pointer-events-none lg:mb-5 rtl:font-sans rtl:tracking-normal"
      >
        {t(col.label)}
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden="true"
          className={`transition-transform duration-300 lg:hidden ${open ? "rotate-180" : ""}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <ul
        className={`mt-4 border-s border-[#141414]/15 dark:border-[#F2FBF7]/15 lg:mt-0 lg:block ${open ? "block" : "hidden"}`}
      >
        {col.links.map((link, j) => {
          const href = resolve(link.href);
          const external = /^https?:|^mailto:/.test(href);
          const className =
            "group relative flex items-center gap-2 py-2 ps-5 text-lg leading-snug text-[#141414]/55 transition-colors duration-200 hover:text-[#141414] focus-visible:text-[#141414] focus-visible:outline-none dark:text-[#F2FBF7]/55 dark:hover:text-[#F2FBF7] dark:focus-visible:text-[#F2FBF7]";
          const inner = (
            <>
              <span
                aria-hidden="true"
                className="absolute -start-px inset-y-1.5 w-[2px] origin-center scale-y-0 bg-[#0E7A55] transition-transform duration-300 group-hover:scale-y-100 group-focus-visible:scale-y-100 dark:bg-[#2FF0B0]"
              />
              {t(link)}
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden="true"
                className="-translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 rtl:translate-x-1 rtl:-scale-x-100 rtl:group-hover:translate-x-0"
              >
                <path d="m9 6 6 6-6 6" />
              </svg>
            </>
          );
          return (
            <li key={j}>
              {external ? (
                <a
                  href={href}
                  className={className}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {inner}
                </a>
              ) : (
                <Link href={href} className={className}>
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function SocialLink({
  href,
  label,
  external,
  children,
}: {
  href: string;
  label: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex h-11 w-11 items-center justify-center rounded-lg text-[#141414]/60 ring-1 ring-[#141414]/20 transition-all duration-300 hover:-translate-y-0.5 hover:text-[#0E7A55] hover:ring-[#0E7A55]/60 focus-visible:outline-none focus-visible:ring-[#0E7A55] dark:text-[#F2FBF7]/60 dark:ring-[#F2FBF7]/20 dark:hover:text-[#2FF0B0] dark:hover:ring-[#2FF0B0]/60 dark:focus-visible:ring-[#2FF0B0]"
    >
      {children}
    </a>
  );
}

export default function Footer() {
  const { lang, t } = useLang();
  const isAr = lang === "ar";
  const reduce = !!useReducedMotion();
  const f = content.footer;

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [focused, setFocused] = useState(false);

  const logoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: logoRef,
    offset: ["start end", "end end"],
  });
  const logoY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["35%", "0%"],
  );
  const logoOpacity = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0.22, 0.22] : [0, 0.22],
  );

  const base = isAr ? "/ar" : "/";
  const resolve = (href?: string) => {
    if (!href) return "#";
    return href.startsWith("#") ? `${base}${href}` : href;
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("sending");
    try {
      const res = await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: "Newsletter Subscriber",
          workEmail: email,
          message: "New newsletter signup from the footer form.",
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );
      if (res.status !== 200) throw new Error();
      setStatus("sent");
      setEmail("");
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  }

  const columns = [
    f.platform,
    f.solutions,
    f.resources,
    f.company,
  ] as FooterColumn[];
  const message =
    status === "sent" ? t(UI.sent) : status === "error" ? t(UI.error) : "";

  return (
    <div
      role="contentinfo"
      dir={isAr ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#F5F5F3] pt-20 dark:bg-[#0B1310] md:pt-28"
    >
      <div className="container-main relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          <motion.h2
            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="max-w-xl text-4xl font-medium leading-[1.12] text-[#141414] dark:text-[#F2FBF7] md:text-5xl rtl:leading-[1.35] ltr:tracking-tight"
          >
            {t(f.newsletter.label)}
          </motion.h2>

          <div>
            <form onSubmit={onSubmit} noValidate={false}>
              <label
                htmlFor="newsletter-email"
                className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#141414]/50 dark:text-[#F2FBF7]/50 rtl:font-sans rtl:tracking-normal"
              >
                {t(UI.email)}
              </label>
              <div className="relative mt-3 flex items-end gap-4">
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  placeholder={t(f.newsletter.placeholder)}
                  className="min-w-0 flex-1 !bg-transparent pb-3 text-2xl text-[#141414] caret-[#0E7A55] outline-none !ring-0 !shadow-none placeholder:text-[#141414]/45 dark:text-[#F2FBF7] dark:caret-[#2FF0B0] dark:placeholder:text-[#F2FBF7]/50 md:text-3xl [&:-webkit-autofill]:[-webkit-text-fill-color:#141414] [&:-webkit-autofill]:[transition:background-color_9999s_ease-in-out_0s] dark:[&:-webkit-autofill]:[-webkit-text-fill-color:#F2FBF7]"
                />
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group mb-2 inline-flex flex-shrink-0 items-center gap-3 rounded-full bg-[#00E5A0] py-1.5 ps-5 pe-1.5 text-sm font-semibold text-[#04130D] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#33F0B5] disabled:opacity-60"
                >
                  {status === "sending" ? t(UI.sending) : t(f.newsletter.btn)}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#04130D] text-[#00E5A0] transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      aria-hidden="true"
                      className="rtl:-scale-x-100"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </span>
                </button>
              </div>
              <div className="relative h-px bg-[#141414]/25 dark:bg-[#F2FBF7]/25">
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ scaleX: focused ? 1 : 0 }}
                  transition={{ duration: 0.5, ease }}
                  style={{ transformOrigin: isAr ? "100% 50%" : "0% 50%" }}
                  className="absolute inset-0 h-[2px] -translate-y-px bg-gradient-to-r from-[#00E5A0] to-[#00C2FF]"
                />
              </div>
            </form>

            <div aria-live="polite" className="min-h-[1.5rem] pt-3">
              <AnimatePresence mode="wait">
                {message && (
                  <motion.p
                    key={status}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`text-sm font-medium ${
                      status === "sent"
                        ? "text-[#0E7A55] dark:text-[#2FF0B0]"
                        : "text-[#D64545] dark:text-[#FF8A8A]"
                    }`}
                  >
                    {message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#141414]/65 dark:text-[#F2FBF7]/65">
              {t(UI.consent)}
            </p>

            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm">
              <a
                href={f.social.email}
                className="text-[#141414]/70 underline underline-offset-4 transition-colors hover:text-[#0E7A55] dark:text-[#F2FBF7]/70 dark:hover:text-[#2FF0B0]"
              >
                {t(UI.general)}
              </a>
              <a
                href={f.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#141414]/70 underline underline-offset-4 transition-colors hover:text-[#0E7A55] dark:text-[#F2FBF7]/70 dark:hover:text-[#2FF0B0]"
              >
                {t(UI.whatsapp)}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-[#141414]/10 pt-14 dark:border-[#F2FBF7]/10 md:mt-24 lg:grid-cols-[1.15fr_repeat(4,1fr)] lg:gap-8">
          <div className="flex flex-col gap-8">
            <p className="max-w-xs text-base leading-relaxed text-[#141414]/65 dark:text-[#F2FBF7]/65">
              {t(UI.tagline)}
            </p>
            <Link
              href="/demo"
              className="group inline-flex w-fit items-center gap-3 rounded-full py-1.5 ps-6 pe-1.5 text-sm font-medium text-[#141414] ring-1 ring-[#141414]/55 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#141414]/5 dark:text-[#F2FBF7] dark:ring-[#F2FBF7]/55 dark:hover:bg-[#F2FBF7]/10"
            >
              {t(UI.demo)}
              <ArrowCircle />
            </Link>
            <div className="flex gap-3">
              <SocialLink href={f.social.linkedin} label="LinkedIn" external>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </SocialLink>
              <SocialLink href={f.social.whatsapp} label="WhatsApp" external>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.554 4.118 1.523 5.847L.057 23.882l6.204-1.437A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.659-.5-5.189-1.375l-.371-.22-3.843.89.934-3.758-.242-.385A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
              </SocialLink>
              <SocialLink href={f.social.email} label="Email">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </SocialLink>
            </div>
          </div>

          {columns.map((col, i) => (
            <Column key={i} col={col} resolve={resolve} />
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-[#141414]/10 pt-6 dark:border-[#F2FBF7]/10 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#141414]/50 dark:text-[#F2FBF7]/50 rtl:font-sans rtl:tracking-normal">
              {t(UI.legal)}
            </span>
            {f.legal.map((link: FooterLink, i: number) => (
              <Link
                key={i}
                href={resolve(link.href)}
                className="text-sm text-[#141414]/65 transition-colors hover:text-[#0E7A55] dark:text-[#F2FBF7]/65 dark:hover:text-[#2FF0B0]"
              >
                {t(link)}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {BADGES.map((badge) => (
              <span
                key={badge}
                dir="ltr"
                className="rounded-full px-3 py-1 text-[11px] text-[#141414]/60 ring-1 ring-[#141414]/20 dark:text-[#F2FBF7]/60 dark:ring-[#F2FBF7]/20"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={logoRef}
        className="container-main relative mt-10 overflow-hidden pb-6 md:mt-14"
      >
        <motion.div
          style={{ y: logoY, opacity: logoOpacity }}
          aria-hidden="true"
        >
          <Image
            src="/logo-light.png"
            alt=""
            width={1600}
            height={380}
            className="h-auto w-full grayscale dark:hidden"
          />
          <Image
            src="/logo-dark.png"
            alt=""
            width={1600}
            height={380}
            className="hidden h-auto w-full grayscale dark:block"
          />
        </motion.div>
      </div>

      <div className="container-main relative pb-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#141414]/50 dark:text-[#F2FBF7]/50 rtl:font-sans rtl:tracking-normal">
            {t(f.copyright)}
          </span>
          <button
            type="button"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
            }
            className="group inline-flex items-center gap-2 text-sm text-[#141414]/65 transition-colors hover:text-[#0E7A55] dark:text-[#F2FBF7]/65 dark:hover:text-[#2FF0B0]"
          >
            {t(UI.top)}
            <span className="flex h-8 w-8 items-center justify-center rounded-full ring-1 ring-[#141414]/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:ring-[#0E7A55]/60 dark:ring-[#F2FBF7]/25 dark:group-hover:ring-[#2FF0B0]/60">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                aria-hidden="true"
              >
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
