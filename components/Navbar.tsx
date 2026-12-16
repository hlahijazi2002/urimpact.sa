"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useLang } from "../context/LangContext";
import { useTheme } from "../context/ThemeContext";
import { content } from "../data/content";

type L = { en: string; ar: string };
type GroupKey = "platform" | "solutions" | "insights" | "company";
type SubItem = { title: L; href: string; meta?: L };
type MenuItem = {
  title: L;
  desc: L;
  href: string;
  subHeading?: L;
  sub?: SubItem[];
};
type Group = { label: L; items: MenuItem[] };

const ICONS = {
  globe:
    "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20",
} as const;
type IconName = keyof typeof ICONS;

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      className={className}
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function ChevronSide({ className = "" }: { className?: string }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      className={className}
      aria-hidden="true"
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const NAV_BEHAVIOR: "autohide" | "scroll-away" = "autohide";

const nav = content.nav;

const FRAMEWORKS: SubItem[] = [
  {
    title: { en: "GRI", ar: "مبادرة التقارير العالمية (GRI)" },
    href: "#frameworks",
  },
  {
    title: { en: "SASB", ar: "مجلس معايير محاسبة الاستدامة (SASB)" },
    href: "#frameworks",
  },
  {
    title: { en: "TCFD", ar: "الإفصاحات المالية المتعلقة بالمناخ (TCFD)" },
    href: "#frameworks",
  },
  {
    title: { en: "IFRS S1 / S2", ar: "معايير IFRS S1 / S2" },
    href: "#frameworks",
  },
  {
    title: { en: "CSRD", ar: "توجيه تقارير استدامة الشركات (CSRD)" },
    href: "#frameworks",
  },
  {
    title: { en: "GHG Protocol", ar: "بروتوكول غازات الدفيئة" },
    href: "#frameworks",
  },
  {
    title: { en: "CDP", ar: "مشروع الإفصاح عن الكربون (CDP)" },
    href: "#frameworks",
  },
  {
    title: { en: "UN SDGs", ar: "أهداف التنمية المستدامة (UN SDGs)" },
    href: "#frameworks",
  },
];

const WEBINARS: SubItem[] = [
  {
    title: {
      en: "Understanding ESG in Saudi Arabia",
      ar: "فهم ESG في المملكة العربية السعودية",
    },
    meta: { en: "June 18, 2026", ar: "18 يونيو 2026" },
    href: "#webinars",
  },
  {
    title: { en: "The ROI of Sustainability", ar: "العائد من الاستدامة" },
    meta: { en: "August 2, 2026", ar: "2 أغسطس 2026" },
    href: "#webinars",
  },
];

const BLOGS: SubItem[] = [
  {
    title: {
      en: "ESG Reporting in Saudi Arabia",
      ar: "تقارير ESG في المملكة العربية السعودية",
    },
    href: "/blog/esg-reporting-saudi-arabia",
  },
  {
    title: { en: "GHG Emissions Tracking", ar: "تتبّع انبعاثات غازات الدفيئة" },
    href: "/blog/ghg-emissions-tracking-saudi-arabia",
  },
  {
    title: {
      en: "Net Zero Planning in Saudi Arabia",
      ar: "التخطيط للحياد الصفري في السعودية",
    },
    href: "/blog/net-zero-planning-saudi-arabia",
  },
  {
    title: { en: "IFRS S1 and S2", ar: "معيارا IFRS S1 وS2" },
    href: "/blog/ifrs-s1-s2-saudi-arabia",
  },
];

const GROUPS: Record<GroupKey, Group> = {
  platform: {
    label: nav.platform,
    items: [
      {
        title: { en: "ESG Management", ar: "إدارة ESG" },
        desc: {
          en: "KPIs, materiality and supplier assessments.",
          ar: "المؤشرات والمادية وتقييم الموردين.",
        },
        href: "#platform",
      },
      {
        title: { en: "GHG Accounting", ar: "حساب الانبعاثات" },
        desc: {
          en: "Scope 1, 2 and 3 from your real data.",
          ar: "النطاقات 1 و2 و3 من بياناتك الفعلية.",
        },
        href: "/platform/ghg",
      },
      {
        title: { en: "Decarbonization", ar: "خفض الكربون" },
        desc: {
          en: "AI roadmaps that show what to cut first.",
          ar: "خرائط طريق بالذكاء الاصطناعي تحدد الأولويات.",
        },
        href: "#platform",
      },
      {
        title: {
          en: "Nature-Based Solutions",
          ar: "الحلول القائمة على الطبيعة",
        },
        desc: {
          en: "Satellite-verified tree planting.",
          ar: "تشجير موثّق بالأقمار الصناعية.",
        },
        href: "#platform",
      },
    ],
  },
  solutions: {
    label: nav.solutions,
    items: [
      {
        title: { en: "Manufacturing", ar: "التصنيع" },
        desc: {
          en: "Scope 3 across 200+ suppliers.",
          ar: "النطاق 3 عبر أكثر من 200 مورّد.",
        },
        href: "#caseStudies",
      },
      {
        title: { en: "Real Estate", ar: "العقارات" },
        desc: {
          en: "Energy and water across your portfolio.",
          ar: "الطاقة والمياه على مستوى المحفظة.",
        },
        href: "#caseStudies",
      },
      {
        title: { en: "Smart Cities", ar: "المدن الذكية" },
        desc: {
          en: "From city data to a Net Zero plan.",
          ar: "من بيانات المدينة إلى خطة الحياد الصفري.",
        },
        href: "#caseStudies",
      },
      {
        title: { en: "Supply Chain", ar: "سلاسل الإمداد" },
        desc: {
          en: "See where supplier emissions sit.",
          ar: "اعرف أين تقع انبعاثات الموردين.",
        },
        href: "#caseStudies",
      },
    ],
  },
  insights: {
    label: { en: "Insights", ar: "المعرفة" },
    items: [
      {
        title: nav.frameworks,
        desc: {
          en: "The standards we report against.",
          ar: "المعايير التي نعدّ التقارير وفقها.",
        },
        href: "#frameworks",
        subHeading: { en: "Supported frameworks", ar: "الأطر المدعومة" },
        sub: FRAMEWORKS,
      },
      {
        title: nav.webinars,
        desc: {
          en: "Live sessions and recordings.",
          ar: "جلسات مباشرة وتسجيلات.",
        },
        href: "#webinars",
        subHeading: { en: "Webinars", ar: "الندوات" },
        sub: WEBINARS,
      },
      {
        title: { en: "Blog", ar: "المدونة" },
        desc: {
          en: "Articles and guides from our team.",
          ar: "مقالات وأدلة من فريقنا.",
        },
        href: "/blog",
        subHeading: { en: "Latest articles", ar: "أحدث المقالات" },
        sub: BLOGS,
      },
    ],
  },
  company: {
    label: { en: "Company", ar: "الشركة" },
    items: [
      {
        title: nav.about,
        desc: {
          en: "Our mission and the team behind the platform.",
          ar: "رسالتنا والفريق الذي يقف خلف المنصة.",
        },
        href: "#about",
      },
      {
        title: nav.contact,
        desc: {
          en: "Get in touch with the URIMPACT team.",
          ar: "تواصل مع فريق يورامباكت.",
        },
        href: "/demo",
      },
    ],
  },
};

const GROUP_KEYS: GroupKey[] = ["platform", "solutions", "insights", "company"];

const SECTION_GROUP: Record<string, GroupKey> = {
  platform: "platform",
  caseStudies: "solutions",
  frameworks: "insights",
  webinars: "insights",
  about: "company",
};

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const reduce = useReducedMotion();

  const isAr = lang === "ar";
  const isDarkTheme = theme === "dark";

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMega, setOpenMega] = useState<GroupKey | null>(null);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [flip, setFlip] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<GroupKey | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const [active, setActive] = useState<GroupKey | null>(null);

  const lastY = useRef(0);
  const megaRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const langTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const homeBase = isAr ? "/ar" : "/";
  const resolve = useCallback(
    (href: string) => {
      if (href.startsWith("#")) return `${homeBase}${href}`;
      if (href.startsWith("/blog")) return isAr ? `/ar${href}` : href;
      return href;
    },
    [homeBase, isAr],
  );

  const enHref = isAr ? pathname.replace(/^\/ar/, "") || "/" : pathname;
  const arHref = isAr ? pathname : `/ar${pathname === "/" ? "" : pathname}`;

  const isHome = pathname === "/" || pathname === "/ar";
  const onHero = isHome && !pastHero;
  const isDark = menuOpen ? isDarkTheme : isDarkTheme || onHero;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setPastHero(y > window.innerHeight * 0.85);
      if (NAV_BEHAVIOR === "autohide") {
        if (y > 160 && y > lastY.current + 4) setHidden(true);
        else if (y < lastY.current - 4 || y <= 160) setHidden(false);
      }
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setActive(pathname.includes("/blog") ? "insights" : null);
      return;
    }
    const els = Object.keys(SECTION_GROUP)
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(SECTION_GROUP[e.target.id] ?? null);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const resetTop = () => window.scrollY < 200 && setActive(null);
    window.addEventListener("scroll", resetTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", resetTop);
    };
  }, [isHome, pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setOpenMega(null);
    setLangOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) {
      setMobileGroup(null);
      setMobileSub(null);
    }
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!openMega) setOpenSub(null);
  }, [openMega]);

  useEffect(() => {
    if (!openSub || !megaRef.current) return;
    const r = megaRef.current.getBoundingClientRect();
    const room = isAr ? r.left : window.innerWidth - r.right;
    setFlip(room < 330);
  }, [openSub, isAr]);

  useEffect(() => {
    const onResize = () => window.innerWidth >= 1024 && setMenuOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMega(null);
        setLangOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const openMegaWithIntent = (key: GroupKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMega(key);
  };
  const closeMegaWithDelay = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMega(null), 160);
  };
  const openLang = () => {
    if (langTimer.current) clearTimeout(langTimer.current);
    setLangOpen(true);
  };
  const closeLangWithDelay = () => {
    if (langTimer.current) clearTimeout(langTimer.current);
    langTimer.current = setTimeout(() => setLangOpen(false), 160);
  };

  const text = isDark
    ? "text-[#F2FBF7]/70 hover:text-[#F2FBF7]"
    : "text-gray-600 hover:text-gray-900";
  const iconBtn = `flex h-9 w-9 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5A0]/70 ${
    isDark
      ? "text-[#F2FBF7]/75 hover:bg-white/10 hover:text-[#F2FBF7]"
      : "text-gray-600 hover:bg-gray-900/5 hover:text-gray-900"
  }`;
  const barStyle =
    !scrolled || menuOpen
      ? { backgroundColor: "transparent", borderColor: "transparent" }
      : onHero
        ? {
            backgroundColor: "rgba(5,13,10,0.45)",
            borderColor: "rgba(242,251,247,0.1)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
          }
        : isDark
          ? {
              backgroundColor: "rgba(5,13,10,0.88)",
              borderColor: "rgba(242,251,247,0.1)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
            }
          : {
              backgroundColor: "rgba(255,255,255,0.88)",
              borderColor: "rgba(0,0,0,0.08)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
            };
  const panel = isDark
    ? "bg-[#07140F]/90 border-[#F2FBF7]/10 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.7)]"
    : "bg-white/95 border-white/80 shadow-[0_24px_60px_-16px_rgba(0,100,60,0.3)]";
  const titleColor = isDark ? "text-[#F2FBF7]" : "text-gray-900";
  const descColor = isDark ? "text-[#F2FBF7]/50" : "text-gray-500";
  const rowHover = isDark ? "hover:bg-white/[0.07]" : "hover:bg-[#00E5A0]/10";
  const rowActive = isDark ? "bg-white/[0.07]" : "bg-[#00E5A0]/10";

  const ease = [0.22, 1, 0.36, 1] as const;

  const linkClass = (key: GroupKey) =>
    `relative inline-flex items-center gap-1.5 px-3.5 py-2 text-sm rounded-xl whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5A0]/70 ${
      active === key ? (isDark ? "text-[#F2FBF7]" : "text-gray-900") : text
    }`;

  const activePill = (k: GroupKey) =>
    active === k ? (
      <motion.span
        layoutId="nav-active-pill"
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
        className={`absolute inset-0 -z-10 rounded-xl ${
          isDark ? "bg-white/10" : "bg-[#00E5A0]/15"
        }`}
      />
    ) : null;

  const renderLang = () => (
    <div
      className="relative"
      onMouseEnter={openLang}
      onMouseLeave={closeLangWithDelay}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node))
          setLangOpen(false);
      }}
    >
      <button
        type="button"
        aria-label={isAr ? "اللغة" : "Language"}
        aria-haspopup="menu"
        aria-expanded={langOpen}
        onClick={() => setLangOpen((v) => !v)}
        className={iconBtn}
      >
        <Icon name="globe" size={18} />
      </button>

      <AnimatePresence>
        {langOpen && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: reduce ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : 4 }}
            transition={{ duration: 0.18, ease }}
            className="absolute end-0 top-full z-10 w-28 pt-2"
          >
            <div
              className={`rounded-2xl border p-1.5 backdrop-blur-2xl ${panel}`}
            >
              {(
                [
                  { code: "EN", lang: "en", current: !isAr },
                  { code: "AR", lang: "ar", current: isAr },
                ] as const
              ).map((o) => (
                <button
                  key={o.code}
                  type="button"
                  role="menuitem"
                  aria-current={o.current ? "true" : undefined}
                  onClick={() => {
                    setLang(o.lang);
                    setLangOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm transition-colors ${rowHover} ${
                    o.current ? "font-medium" : ""
                  } ${titleColor}`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="w-6 text-xs font-bold tracking-wider text-[#00B87F]">
                      {o.code}
                    </span>
                  </span>

                  {o.current && (
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      className="text-[#00B87F]"
                      aria-hidden="true"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  const renderTheme = () => (
    <button
      onClick={toggleTheme}
      aria-label={isAr ? "تبديل المظهر" : "Toggle theme"}
      className={iconBtn}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDarkTheme ? "sun" : "moon"}
          initial={{ rotate: reduce ? 0 : -70, opacity: 0, scale: 0.7 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: reduce ? 0 : 70, opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.2 }}
          className="flex"
        >
          {isDarkTheme ? (
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4.2" />
              <path
                d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          ) : (
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a7 7 0 0 0 10.7 10.7z" />
            </svg>
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{
          y: hidden && !menuOpen && !openMega && !langOpen ? "-100%" : 0,
          opacity: 1,
        }}
        transition={{ duration: reduce ? 0 : 0.35, ease }}
        onFocusCapture={() => setHidden(false)}
        data-navbar="v7"
        dir={isAr ? "rtl" : "ltr"}
        className={`${NAV_BEHAVIOR === "autohide" ? "fixed" : "absolute"} inset-x-0 top-0 z-50 ${
          onHero ? "nav-on-hero" : ""
        }`}
      >
        <div className="relative">
          <div
            aria-hidden="true"
            style={barStyle}
            className="absolute inset-0 -z-10 border-b transition-colors duration-300"
          />

          <nav
            aria-label="Main"
            className="container-main flex h-20 items-center justify-between gap-4"
          >
            <Link
              href={isAr ? "/ar" : "/"}
              className="flex flex-shrink-0 items-center"
              aria-label="URIMPACT"
            >
              <Image
                src={isDark ? "/logo-dark.png" : "/logo-light.png"}
                alt="URIMPACT"
                width={150}
                height={36}
                priority
                className="h-9 w-auto object-contain"
              />
            </Link>

            <ul className="hidden flex-1 items-center justify-center gap-0.5 lg:flex">
              {GROUP_KEYS.map((key, index) => {
                const group = GROUPS[key];
                const isOpen = openMega === key;
                const activeSub = group.items.find(
                  (it) => it.sub && it.title.en === openSub,
                );
                return (
                  <li
                    key={key}
                    className="relative"
                    onMouseEnter={() => openMegaWithIntent(key)}
                    onMouseLeave={closeMegaWithDelay}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node))
                        setOpenMega(null);
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      aria-controls={`mega-${key}`}
                      onClick={() => setOpenMega(isOpen ? null : key)}
                      className={linkClass(key)}
                    >
                      {activePill(key)}
                      {t(group.label)}
                      <Chevron
                        className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          id={`mega-${key}`}
                          initial={{
                            opacity: 0,
                            y: reduce ? 0 : 10,
                            scale: reduce ? 1 : 0.98,
                          }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{
                            opacity: 0,
                            y: reduce ? 0 : 6,
                            scale: reduce ? 1 : 0.99,
                          }}
                          transition={{ duration: 0.22, ease }}
                          className={`absolute top-full w-[350px] pt-3 ${
                            index === 3 ? "end-0" : "start-0"
                          }`}
                        >
                          <div ref={megaRef} className="relative">
                            <div
                              className={`rounded-2xl border p-2 backdrop-blur-2xl backdrop-saturate-150 ${panel}`}
                            >
                              {group.items.map((item, i) => {
                                const hasSub = !!item.sub;
                                const subActive =
                                  hasSub && openSub === item.title.en;
                                return (
                                  <motion.div
                                    key={item.title.en}
                                    initial={{
                                      opacity: 0,
                                      x: reduce ? 0 : isAr ? 8 : -8,
                                    }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                      delay: reduce ? 0 : 0.04 * i,
                                      duration: 0.25,
                                      ease,
                                    }}
                                  >
                                    <Link
                                      href={resolve(item.href)}
                                      onClick={() => setOpenMega(null)}
                                      onMouseEnter={() =>
                                        setOpenSub(
                                          hasSub ? item.title.en : null,
                                        )
                                      }
                                      onFocus={() =>
                                        setOpenSub(
                                          hasSub ? item.title.en : null,
                                        )
                                      }
                                      className={`group flex items-center gap-3 rounded-xl p-3 transition-colors ${rowHover} ${
                                        subActive ? rowActive : ""
                                      }`}
                                    >
                                      <span className="min-w-0 flex-1">
                                        <span
                                          className={`block text-sm font-medium ${titleColor}`}
                                        >
                                          {t(item.title)}
                                        </span>
                                        <span
                                          className={`block text-xs leading-relaxed ${descColor}`}
                                        >
                                          {t(item.desc)}
                                        </span>
                                      </span>
                                      {hasSub && (
                                        <ChevronSide
                                          className={`flex-shrink-0 rtl:-scale-x-100 ${descColor}`}
                                        />
                                      )}
                                    </Link>
                                  </motion.div>
                                );
                              })}
                            </div>

                            <AnimatePresence>
                              {activeSub && activeSub.sub && (
                                <motion.div
                                  key={activeSub.title.en}
                                  initial={{
                                    opacity: 0,
                                    x: reduce
                                      ? 0
                                      : (flip ? 1 : -1) * (isAr ? -8 : 8),
                                  }}
                                  animate={{ opacity: 1, x: 0 }}
                                  exit={{ opacity: 0 }}
                                  transition={{ duration: 0.18, ease }}
                                  className={`absolute top-0 w-[320px] ${
                                    flip ? "end-full pe-2" : "start-full ps-2"
                                  }`}
                                >
                                  <div
                                    className={`rounded-2xl border p-2 backdrop-blur-2xl backdrop-saturate-150 ${panel}`}
                                  >
                                    <p
                                      className={`px-3 pb-2 pt-2 text-xs font-medium ${
                                        isDark
                                          ? "text-[#F2FBF7]/40"
                                          : "text-gray-400"
                                      }`}
                                    >
                                      {activeSub.subHeading
                                        ? t(activeSub.subHeading)
                                        : t(activeSub.title)}
                                    </p>
                                    <div className="max-h-[340px] overflow-y-auto">
                                      {activeSub.sub.map((s) => (
                                        <Link
                                          key={s.title.en}
                                          href={resolve(s.href)}
                                          onClick={() => setOpenMega(null)}
                                          className={`flex items-start gap-2.5 rounded-xl px-3 py-2.5 text-sm transition-colors ${rowHover} ${titleColor}`}
                                        >
                                          <span
                                            aria-hidden="true"
                                            className="mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-br from-[#00E5A0] to-[#00C2FF]"
                                          />
                                          <span className="min-w-0">
                                            <span className="block">
                                              {t(s.title)}
                                            </span>
                                            {s.meta && (
                                              <span
                                                className={`block text-xs ${descColor}`}
                                              >
                                                {t(s.meta)}
                                              </span>
                                            )}
                                          </span>
                                        </Link>
                                      ))}
                                    </div>
                                    <Link
                                      href={resolve(activeSub.href)}
                                      onClick={() => setOpenMega(null)}
                                      className={`mt-1 flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-[#00B87F] transition-colors ${rowHover}`}
                                    >
                                      {isAr ? "المزيد" : "More"}
                                      <ArrowIcon className="rtl:-scale-x-100" />
                                    </Link>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-shrink-0 items-center gap-1">
              {renderLang()}
              {renderTheme()}

              <a
                href="https://emissionplatform.urimpact.sa/login"
                target="_blank"
                rel="noopener noreferrer"
                className={`hidden whitespace-nowrap px-3 py-2 text-sm font-medium transition-colors lg:inline-flex ${text}`}
              >
                {isAr ? "تسجيل الدخول" : "Login"}
              </a>

              <Link
                href="/demo"
                className="ms-1 hidden flex-shrink-0 items-center whitespace-nowrap rounded-full bg-[#00E5A0] px-5 py-2.5 text-sm font-bold text-[#04130D] shadow-[0_6px_24px_-6px_rgba(0,229,160,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#33F0B5] lg:inline-flex"
              >
                {t(nav.demo)}
              </Link>

              <button
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                className={`${iconBtn} lg:hidden`}
              >
                <div className="flex h-4 w-5 flex-col justify-between">
                  <span
                    className={`block h-0.5 origin-center bg-current transition-all duration-300 ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`}
                  />
                  <span
                    className={`block h-0.5 bg-current transition-all duration-200 ${menuOpen ? "scale-x-0 opacity-0" : ""}`}
                  />
                  <span
                    className={`block h-0.5 origin-center bg-current transition-all duration-300 ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
                  />
                </div>
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            dir={isAr ? "rtl" : "ltr"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              backgroundColor: isDark
                ? "rgba(5,13,10,0.98)"
                : "rgba(255,255,255,0.98)",
            }}
            className="fixed inset-0 z-40 overflow-y-auto px-6 pb-10 pt-24 lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileGroup === null ? (
                <motion.div
                  key="root"
                  initial={{ opacity: 0, x: reduce ? 0 : isAr ? 24 : -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reduce ? 0 : isAr ? 24 : -24 }}
                  transition={{ duration: 0.22, ease }}
                >
                  <ul className="flex flex-col">
                    {GROUP_KEYS.map((key, i) => (
                      <motion.li
                        key={key}
                        initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: reduce ? 0 : 0.05 * i,
                          duration: 0.35,
                          ease,
                        }}
                        className={`border-b ${isDark ? "border-[#F2FBF7]/10" : "border-gray-200"}`}
                      >
                        <button
                          onClick={() => setMobileGroup(key)}
                          className={`flex w-full items-center justify-between py-4 text-lg font-medium ${titleColor}`}
                        >
                          {t(GROUPS[key].label)}
                          <ArrowIcon className="rtl:-scale-x-100" />
                        </button>
                      </motion.li>
                    ))}
                  </ul>

                  <motion.div
                    initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: reduce ? 0 : 0.3,
                      duration: 0.35,
                      ease,
                    }}
                    className="mt-8 flex flex-col gap-3"
                  >
                    <Link
                      href="/demo"
                      onClick={() => setMenuOpen(false)}
                      className="rounded-full bg-[#00E5A0] py-3.5 text-center text-base font-bold text-[#04130D]"
                    >
                      {t(nav.demo)}
                    </Link>
                    <a
                      href="https://emissionplatform.urimpact.sa/login"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className={`py-2 text-center text-sm font-medium ${text}`}
                    >
                      {isAr ? "تسجيل الدخول" : "Login"}
                    </a>
                    <div className="mt-2 flex items-center justify-center gap-4">
                      <div
                        className={`flex overflow-hidden rounded-full text-sm font-semibold ${
                          isDark ? "bg-white/10" : "bg-gray-900/5"
                        }`}
                      >
                        <Link
                          href={enHref}
                          onClick={() => setMenuOpen(false)}
                          className={`px-5 py-2 ${!isAr ? "bg-[#00E5A0] text-[#04130D]" : titleColor}`}
                        >
                          EN
                        </Link>
                        <Link
                          href={arHref}
                          onClick={() => setMenuOpen(false)}
                          className={`px-5 py-2 ${isAr ? "bg-[#00E5A0] text-[#04130D]" : titleColor}`}
                        >
                          AR
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key={mobileGroup}
                  initial={{ opacity: 0, x: reduce ? 0 : isAr ? -24 : 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reduce ? 0 : isAr ? -24 : 24 }}
                  transition={{ duration: 0.22, ease }}
                >
                  <button
                    onClick={() => {
                      setMobileGroup(null);
                      setMobileSub(null);
                    }}
                    className={`mb-4 flex items-center gap-2 text-sm font-medium ${isDark ? "text-[#F2FBF7]/60" : "text-gray-500"}`}
                  >
                    <ArrowIcon className="-scale-x-100 rtl:scale-x-100" />
                    {isAr ? "رجوع" : "Back"}
                  </button>
                  <h2 className={`mb-4 text-2xl font-semibold ${titleColor}`}>
                    {t(GROUPS[mobileGroup].label)}
                  </h2>
                  <div className="flex flex-col gap-1">
                    {GROUPS[mobileGroup].items.map((item) => {
                      const open = mobileSub === item.title.en;
                      const row = (
                        <>
                          <span className="min-w-0 flex-1 text-start">
                            <span
                              className={`block text-[15px] font-medium ${titleColor}`}
                            >
                              {t(item.title)}
                            </span>
                            <span className={`block text-xs ${descColor}`}>
                              {t(item.desc)}
                            </span>
                          </span>
                        </>
                      );

                      if (!item.sub) {
                        return (
                          <Link
                            key={item.title.en}
                            href={resolve(item.href)}
                            onClick={() => setMenuOpen(false)}
                            className={`flex items-center gap-3 rounded-xl p-3 ${
                              isDark
                                ? "active:bg-white/10"
                                : "active:bg-[#00E5A0]/10"
                            }`}
                          >
                            {row}
                          </Link>
                        );
                      }

                      return (
                        <div key={item.title.en}>
                          <button
                            onClick={() =>
                              setMobileSub(open ? null : item.title.en)
                            }
                            aria-expanded={open}
                            className="flex w-full items-center gap-3 rounded-xl p-3"
                          >
                            {row}
                            <Chevron
                              className={`transition-transform duration-300 ${titleColor} ${open ? "rotate-180" : ""}`}
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {open && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25, ease }}
                                className="overflow-hidden"
                              >
                                <div className="ms-[3.25rem] flex flex-col pb-2">
                                  {item.sub.map((s) => (
                                    <Link
                                      key={s.title.en}
                                      href={resolve(s.href)}
                                      onClick={() => setMenuOpen(false)}
                                      className={`flex items-start gap-2.5 py-2.5 text-sm ${isDark ? "text-[#F2FBF7]/80" : "text-gray-700"}`}
                                    >
                                      <span
                                        aria-hidden="true"
                                        className="mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#00E5A0]"
                                      />
                                      <span className="min-w-0">
                                        <span className="block">
                                          {t(s.title)}
                                        </span>
                                        {s.meta && (
                                          <span
                                            className={`block text-xs ${descColor}`}
                                          >
                                            {t(s.meta)}
                                          </span>
                                        )}
                                      </span>
                                    </Link>
                                  ))}
                                  <Link
                                    href={resolve(item.href)}
                                    onClick={() => setMenuOpen(false)}
                                    className="flex items-center gap-2 py-2.5 text-sm font-medium text-[#00B87F]"
                                  >
                                    {isAr ? "المزيد" : "More"}
                                    <ArrowIcon className="rtl:-scale-x-100" />
                                  </Link>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
