"use client";
import Image from "next/image";
import { useLang } from "../context/LangContext";
import { Section, Head, Reveal, type L } from "./ui";

const ROI_URL = "https://www.youtube.com/watch?v=IqGa605_u44"; // The ROI of Sustainability
const ESG_URL = "https://www.youtube.com/watch?v=nlpmnNUZFDs"; // Understanding ESG in Saudi Arabia

const COPY = {
  eyebrow: { en: "Webinars", ar: "الندوات" } as L,
  heading: { en: "Watch our past sessions.", ar: "شاهد جلساتنا السابقة." } as L,
  accent: { en: "past sessions.", ar: "جلساتنا السابقة." } as L,
  body: {
    en: "Two recorded sessions, one on what ESG means for Saudi companies and one on what sustainability pays back.",
    ar: "جلستان مسجلتان: إحداهما عن معنى ESG للشركات السعودية، والأخرى عن عائد الاستدامة.",
  } as L,
  held: { en: "Held on", ar: "أُقيمت في" } as L,
  watch: { en: "Watch", ar: "شاهد" } as L,
};
const ITEMS: { title: L; date: L; img: string; url: string }[] = [
  {
    title: { en: "The ROI of Sustainability", ar: "العائد من الاستدامة" },
    date: { en: "August 2, 2026", ar: "2 أغسطس 2026" },
    img: "/webinar-roi.jpg",
    url: ROI_URL,
  },
  {
    title: {
      en: "Understanding ESG in Saudi Arabia",
      ar: "فهم ESG في المملكة العربية السعودية",
    },
    date: { en: "June 28, 2026", ar: "28 يونيو 2026" },
    img: "/webinar-esg.jpg",
    url: ESG_URL,
  },
];

export default function Webinars() {
  const { t } = useLang();
  return (
    <Section id="webinars" label={t(COPY.heading)}>
      <div className="mx-auto max-w-[1170px]">
        <Head
          eyebrow={t(COPY.eyebrow)}
          heading={t(COPY.heading)}
          accent={t(COPY.accent)}
          body={t(COPY.body)}
        />
        <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2">
          {ITEMS.map((w, i) => (
            <Reveal key={i} delay={i * 0.1} className="h-full">
              <li className="group h-full list-none rounded-3xl bg-white p-3">
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#0B5C55]">
                  <Image
                    src={w.img}
                    alt={t(w.title)}
                    fill
                    sizes="(min-width:768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 px-4 pb-5 pt-6">
                  <div>
                    <p className="text-[15px] text-[#021C3D]/65">
                      {t(COPY.held)} {t(w.date)}
                    </p>
                    <h3 className="mt-2 text-[28px] font-medium leading-tight tracking-tight">
                      {t(w.title)}
                    </h3>
                  </div>
                  <a
                    href={w.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t(COPY.watch)}: ${t(w.title)}`}
                    className="flex h-[60px] w-[60px] flex-none items-center justify-center rounded-full bg-[#DBE64C] text-[#021C3D] transition-transform duration-300 group-hover:scale-[1.15] group-active:scale-[1.15] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00804D] motion-reduce:transition-none"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="rtl:-scale-x-100"
                      aria-hidden="true"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </a>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
