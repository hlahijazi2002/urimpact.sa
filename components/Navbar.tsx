"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLang } from "../context/LangContext";
import type { L } from "./ui";

const LOGIN = "https://emissionplatform.urimpact.sa/login";
// الروابط تقابل id بكل قسم (platform / solutions / frameworks / nature / about)
const LINKS: { id: string; label: L }[] = [
  { id: "platform", label: { en: "Platform", ar: "المنصة" } },
  { id: "solutions", label: { en: "Solutions", ar: "الحلول" } },
  { id: "frameworks", label: { en: "Frameworks", ar: "المعايير" } },
  { id: "nature", label: { en: "Nature-Based", ar: "الحلول الطبيعية" } },
  { id: "about", label: { en: "About", ar: "من نحن" } },
];
const COPY = {
  login: { en: "Log in", ar: "تسجيل الدخول" } as L,
  demo: { en: "Request demo", ar: "اطلب عرضاً" } as L,
  menu: { en: "Menu", ar: "القائمة" } as L,
  close: { en: "Close", ar: "إغلاق" } as L,
};

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const pathname = usePathname();
  const isAr = lang === "ar";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const f = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 80);
      last = y;
    };
    setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", k);
    };
  }, [open]);

  const home = isAr ? "/ar" : "/";
  const other = isAr
    ? pathname.replace(/^\/ar/, "") || "/"
    : `/ar${pathname === "/" ? "" : pathname}`;
  const solid = scrolled || open;

  const langLink = (cls: string) => (
    <Link
      href={other}
      onClick={() => setLang(isAr ? "en" : "ar")}
      className={cls}
      style={{ color: "rgba(255,255,255,0.75)" }}
    >
      {isAr ? "EN" : "عربي"}
    </Link>
  );

  return (
    <header
      data-navbar="v7"
      dir={isAr ? "rtl" : "ltr"}
      className={`fixed inset-x-0 top-0 z-[100] transition-[translate,background-color] duration-300 has-[:focus-visible]:translate-none ${hidden && !open ? "-translate-y-full" : ""}`}
      style={{ backgroundColor: solid ? "#021C3D" : "transparent" }}
    >
      <nav
        aria-label="Main"
        className="container-main grid h-[72px] md:max-lg:px-10 grid-cols-[1fr_auto] items-center lg:h-20 lg:grid-cols-[1fr_auto_1fr]"
      >
        <Link href={home} aria-label="URIMPACT" className="flex items-center">
          <Image
            src="/logo-dark.png"
            alt="URIMPACT"
            width={172}
            height={40}
            priority
            className="h-10 w-auto object-contain"
          />
        </Link>

        <ul className="hidden items-center gap-9 lg:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <Link
                href={`${home}#${l.id}`}
                className="text-[15px] opacity-70 transition-opacity hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DBE64C]"
                style={{ color: "#fff" }}
              >
                {t(l.label)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 justify-self-end lg:flex">
          {langLink("px-2 py-1 text-[15px] hover:opacity-80")}
          <a
            href={LOGIN}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2 py-1 text-[15px] font-medium hover:opacity-80"
            style={{ color: "#fff" }}
          >
            {t(COPY.login)}
          </a>
          <Link
            href="/demo"
            className="ms-2 inline-flex h-10 items-center rounded-full bg-[#DBE64C] px-5 text-sm font-medium transition-colors hover:bg-[#E6F060]"
            style={{ color: "#021C3D" }}
          >
            {t(COPY.demo)}
          </Link>
        </div>

        <div className="flex items-center gap-3 justify-self-end lg:hidden">
          <Link
            href="/demo"
            className="hidden h-10 items-center rounded-full bg-[#DBE64C] px-5 text-sm font-medium transition-colors hover:bg-[#E6F060] md:inline-flex"
            style={{ color: "#021C3D" }}
          >
            {t(COPY.demo)}
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="flex h-11 items-center gap-2.5 rounded-full border border-white/35 px-5 text-[15px] font-semibold hover:bg-white/10 lg:hidden"
            style={{ color: "#fff" }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 8h16M4 16h16" />
              )}
            </svg>
            {t(open ? COPY.close : COPY.menu)}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto px-6 pb-10 pt-4 lg:hidden"
          style={{ backgroundColor: "#021C3D" }}
        >
          <ul>
            {LINKS.map((l) => (
              <li key={l.id}>
                <Link
                  href={`${home}#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="block border-b border-white/10 py-4 text-2xl font-medium"
                  style={{ color: "#fff" }}
                >
                  {t(l.label)}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/demo"
              onClick={() => setOpen(false)}
              className="rounded-full bg-[#DBE64C] py-3.5 text-center text-base font-semibold"
              style={{ color: "#021C3D" }}
            >
              {t(COPY.demo)}
            </Link>
            <a
              href={LOGIN}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full py-3.5 text-center text-base font-medium ring-1 ring-white/30"
              style={{ color: "#fff" }}
            >
              {t(COPY.login)}
            </a>
            {langLink("py-3 text-center text-base")}
          </div>
        </div>
      )}
    </header>
  );
}
