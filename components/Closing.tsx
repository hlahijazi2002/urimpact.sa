"use client";
import Link from "next/link";
import { useLang } from "../context/LangContext";
import { Arrow, Reveal, type L } from "./ui";

const COPY = {
  eyebrow: { en: "See it with your own numbers", ar: "جرّبها بأرقامك" } as L,
  heading: {
    en: "Bring one electricity bill. Leave with your first emissions number.",
    ar: "أحضر فاتورة كهرباء واحدة. وامضِ برقم انبعاثاتك الأول.",
  } as L,
  body: {
    en: "In a 30-minute demo, we upload your bill, calculate the emissions and show you the report it feeds.",
    ar: "في عرض مدته 30 دقيقة نرفع فاتورتك ونحسب الانبعاثات ونريك التقرير الذي تغذّيه.",
  } as L,
  demo: { en: "Book a demo", ar: "احجز عرضاً" } as L,
};

export default function Closing() {
  const { lang, t } = useLang();
  return (
    <section
      id="contact"
      aria-label={t(COPY.heading)}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="scroll-mt-20 py-10 md:py-14"
    >
      <div className="container-main">
        <div className="mx-auto max-w-[1170px] rounded-3xl bg-[#021C3D] bg-[radial-gradient(48%_62%_at_15%_100%,#DBE64C,transparent_100%),radial-gradient(42%_62%_at_0%_50%,rgba(120,196,100,0.95),transparent_100%),radial-gradient(45%_55%_at_100%_0%,rgba(31,74,144,0.95),transparent_100%)] px-5 py-16 text-center sm:rounded-[32px] sm:px-7 sm:py-20 md:px-12 md:py-[120px]">
          <p className="mb-5 flex items-center justify-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#fff]/80 sm:mb-7 rtl:font-sans rtl:normal-case rtl:tracking-normal">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#DBE64C]"
            />
            {t(COPY.eyebrow)}
          </p>
          <Reveal>
            <h2 className="mx-auto max-w-[890px] text-balance text-4xl font-medium leading-[1.05] tracking-[-0.04em] text-[#F6F7ED] md:text-[clamp(3.5rem,6vw,5.25rem)] md:leading-[1] rtl:font-bold rtl:leading-[1.3] rtl:tracking-normal">
              {t(COPY.heading)}
            </h2>
            <p className="mx-auto mt-5 max-w-[530px] text-xl leading-[1.55] text-[#fff]/80 sm:mt-8">
              {t(COPY.body)}
            </p>
            <div className="mt-8 flex justify-center sm:mt-9">
              <Link
                href="/demo"
                className="inline-flex h-[52px] w-full items-center justify-center gap-3 rounded-full bg-[#DBE64C] px-6 text-base font-medium text-[#021C3D] transition-colors hover:bg-[#E6F060] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DBE64C] sm:w-auto"
              >
                {t(COPY.demo)} <Arrow />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
