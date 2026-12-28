"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLang } from "../context/LangContext";
import FooterBills from "./FooterBills";
import { Arrow, type L } from "./ui";

const WHATSAPP = "https://wa.me/966XXXXXXXXX";
const LINKEDIN = "https://www.linkedin.com/company/urimpact/";
const MAIL = "mailto:info@urimpact.sa";

const COLS: { h: L; links: { l: L; href: string }[] }[] = [
  {
    h: { en: "Platform", ar: "المنصة" },
    links: [
      { l: { en: "Emissions", ar: "الانبعاثات" }, href: "#platform" },
      { l: { en: "Supply chain", ar: "سلسلة التوريد" }, href: "#platform" },
      { l: { en: "Reduction plan", ar: "خطة الخفض" }, href: "#platform" },
      { l: { en: "ESG reports", ar: "تقارير ESG" }, href: "#platform" },
      { l: { en: "Nature-based", ar: "حلول طبيعية" }, href: "#nature" },
    ],
  },
  {
    h: { en: "Solutions", ar: "الحلول" },
    links: [
      { l: { en: "Manufacturing", ar: "التصنيع" }, href: "#solutions" },
      { l: { en: "Real estate", ar: "العقارات" }, href: "#solutions" },
      { l: { en: "Government", ar: "الحكومة" }, href: "#solutions" },
      { l: { en: "Consultancies", ar: "الاستشاريون" }, href: "#solutions" },
    ],
  },
  {
    h: { en: "Resources", ar: "المصادر" },
    links: [
      { l: { en: "Blog", ar: "المدونة" }, href: "#blog" },
      { l: { en: "Webinars", ar: "الندوات" }, href: "#webinars" },
      {
        l: { en: "Framework guides", ar: "أدلة المعايير" },
        href: "#frameworks",
      },
      { l: { en: "Courses", ar: "الدورات" }, href: "#" },
    ],
  },
  {
    h: { en: "Company", ar: "الشركة" },
    links: [
      { l: { en: "About", ar: "من نحن" }, href: "#about" },
      { l: { en: "Careers", ar: "الوظائف" }, href: "#" },
      { l: { en: "Contact", ar: "تواصل معنا" }, href: "/demo" },
    ],
  },
];

const LEGAL: { l: L; href: string }[] = [
  { l: { en: "Privacy Policy", ar: "سياسة الخصوصية" }, href: "#" },
  { l: { en: "Terms of Service", ar: "شروط الخدمة" }, href: "#" },
  { l: { en: "Cookie Policy", ar: "سياسة ملفات الارتباط" }, href: "#" },
  { l: { en: "Security", ar: "الأمان" }, href: "#" },
];

const SOCIAL = [
  {
    n: "LinkedIn",
    href: LINKEDIN,
    p: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="1.5" />
        <path d="M8 11v6M8 7.5v.01M12 17v-6M12 13.5c0-3.3 4.5-3.3 4.5 0V17" />
      </>
    ),
  },
  {
    n: "WhatsApp",
    href: WHATSAPP,
    p: (
      <path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.6zM9 8.5c0 3 3 6 6 6l1.2-1.4-2-1-1 .7c-.9-.4-1.9-1.4-2.3-2.3l.7-1-1-2z" />
    ),
  },
  {
    n: "Email",
    href: MAIL,
    p: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="1.5" />
        <path d="M3 7l9 6 9-6" />
      </>
    ),
  },
];

export default function Footer() {
  const { lang, setLang, t } = useLang();
  const pathname = usePathname();
  const isAr = lang === "ar";
  const home = isAr ? "/ar" : "/";
  const other = isAr
    ? pathname.replace(/^\/ar/, "") || "/"
    : `/ar${pathname === "/" ? "" : pathname}`;
  const href = (h: string) =>
    h.startsWith("#") && h !== "#" ? `${home}${h}` : h;
  const linkCls = "transition-colors hover:text-[#00804D]";

  return (
    <footer
      dir={isAr ? "rtl" : "ltr"}
      className="overflow-hidden bg-[#F6F7ED] pt-16 text-[#021C3D] md:pt-20"
    >
      <div className="container-main">
        <div className="mx-auto max-w-[1170px]">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.5fr_repeat(4,1fr)] xl:grid-cols-[340px_repeat(3,220px)_1fr] xl:gap-x-0">
            <div className="col-span-2 lg:col-span-1">
              <p className="max-w-[300px] text-[22px] font-medium leading-[1.35] tracking-tight">
                {isAr
                  ? "تقارير الكربون وESG للشركات في السعودية والشرق الأوسط."
                  : "Carbon and ESG reporting for companies in Saudi Arabia and the Middle East."}
              </p>
              <Link
                href="/demo"
                className="mt-8 inline-flex h-[52px] items-center gap-3 rounded-full bg-[#1F4A90] px-6 text-base font-semibold text-[#fff] transition-colors hover:bg-[#25579F]"
              >
                {isAr ? "اطلب عرضاً" : "Request a demo"} <Arrow />
              </Link>
              <ul className="mt-10 flex gap-3">
                {SOCIAL.map((s) => (
                  <li key={s.n}>
                    <a
                      href={s.href}
                      aria-label={s.n}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="flex h-12 w-12 items-center justify-center rounded-xl ring-1 ring-[#021C3D]/20 transition-colors hover:bg-white"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        {s.p}
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            {COLS.map((c, i) => (
              <nav key={i} aria-label={t(c.h)}>
                <p className="mb-8 text-sm text-[#021C3D]/65">{t(c.h)}</p>
                <ul className="space-y-4 text-[17px] leading-6">
                  {c.links.map((l, j) => (
                    <li key={j}>
                      <Link href={href(l.href)} className={linkCls}>
                        {t(l.l)}
                      </Link>
                    </li>
                  ))}
                  {i === 3 && (
                    <li>
                      <Link
                        href={other}
                        onClick={() => setLang(isAr ? "en" : "ar")}
                        className={linkCls}
                      >
                        {isAr ? "EN" : "عربي"}
                      </Link>
                    </li>
                  )}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-20 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-[#DDE3D5] pt-8 text-[15px] lg:mt-28">
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {LEGAL.map((l, i) => (
                <li key={i}>
                  <Link href={l.href} className={linkCls}>
                    {t(l.l)}
                  </Link>
                </li>
              ))}
            </ul>
            <span className="text-[#021C3D]/65">
              {isAr
                ? "متوافق مع GRI وIFRS وISO 14064"
                : "Aligned with GRI, IFRS and ISO 14064"}
            </span>
            <span className="text-[#021C3D]/65">
              © 2026 URIMPACT.{" "}
              {isAr ? "جميع الحقوق محفوظة." : "All rights reserved."}
            </span>
          </div>

          <div aria-hidden="true" dir="ltr" className="mt-20 select-none">
            <Image
              src="/logo-light.png"
              alt=""
              width={1400}
              height={340}
              className="h-auto w-full opacity-20 grayscale"
            />
          </div>
        </div>
      </div>
      <div className="mt-2">
        <FooterBills />
      </div>
    </footer>
  );
}
