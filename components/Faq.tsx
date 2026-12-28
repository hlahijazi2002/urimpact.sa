"use client";
import { useState } from "react";
import { useLang } from "../context/LangContext";
import { Section, Reveal, MONO, type L } from "./ui";

const COPY = {
  eyebrow: { en: "Questions", ar: "أسئلة" } as L,
  heading: { en: "Plain answers.", ar: "إجابات واضحة." } as L,
  body: {
    en: "Something else on your mind? Our team answers on WhatsApp or by email, in English and Arabic.",
    ar: "هل لديك سؤال آخر؟ يجيبك فريقنا عبر واتساب أو البريد، بالعربية والإنجليزية.",
  } as L,
};

const QA: { q: L; a: L }[] = [
  {
    q: { en: "What are Scope 1, 2 and 3?", ar: "ما هي النطاقات 1 و2 و3؟" },
    a: {
      en: "Scope 1 is what you burn yourself, like fuel in generators and trucks. Scope 2 is the electricity, cooling and steam you buy. Scope 3 is everything else in your supply chain, from the goods you buy to how your staff travel.",
      ar: "النطاق 1 ما تحرقه بنفسك كوقود المولدات والشاحنات. النطاق 2 الكهرباء والتبريد والبخار الذي تشتريه. النطاق 3 كل ما عداه في سلسلة التوريد، من البضائع التي تشتريها إلى تنقل موظفيك.",
    },
  },
  {
    q: {
      en: "Do we need clean data before we start?",
      ar: "هل نحتاج بيانات نظيفة قبل البدء؟",
    },
    a: {
      en: "No. Most companies start with bills and spending records. You can begin with rough estimates and swap in better data as you get it. The platform shows which numbers are estimates.",
      ar: "لا. تبدأ معظم الشركات بالفواتير وسجلات الإنفاق. يمكنك البدء بتقديرات تقريبية واستبدالها لاحقاً، وتبيّن المنصة أي الأرقام تقديرية.",
    },
  },
  {
    q: {
      en: "How does the bill reading work?",
      ar: "كيف تعمل قراءة الفواتير؟",
    },
    a: {
      en: "Upload a PDF or photo of a receipt or utility bill. The platform reads the quantity, date and supplier. You check the numbers, then save. Nothing is used until you confirm it.",
      ar: "ارفع ملف PDF أو صورة لإيصال أو فاتورة خدمات. تقرأ المنصة الكمية والتاريخ والمورد. تراجع الأرقام ثم تحفظ، ولا يُستخدم شيء قبل أن تؤكده.",
    },
  },
  {
    q: {
      en: "Which reports can we produce?",
      ar: "ما التقارير التي يمكننا إصدارها؟",
    },
    a: {
      en: "GHG Protocol inventories, GRI, IFRS S1 and S2, and CDP, plus a reduction plan report with all the assumptions listed.",
      ar: "جرد GHG Protocol وتقارير GRI وIFRS S1 وS2 وCDP، مع تقرير خطة الخفض وجميع الافتراضات.",
    },
  },
  {
    q: { en: "Who can see our data?", ar: "من يستطيع رؤية بياناتنا؟" },
    a: {
      en: "Only the people you invite. Each user gets a role, and you decide who can enter data, who approves it and who only views.",
      ar: "فقط من تدعوهم. لكل مستخدم دور، وأنت تحدد من يدخل البيانات ومن يوافق ومن يشاهد فقط.",
    },
  },
];

export default function Faq() {
  const { t } = useLang();
  const [open, setOpen] = useState<number[]>([0]);
  const toggle = (i: number) =>
    setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));

  return (
    <Section id="faq" label={t(COPY.heading)}>
      <div className="mx-auto grid max-w-[1170px] gap-10 lg:grid-cols-[443px_1fr] lg:gap-16">
        <Reveal>
          <p
            className={`mb-6 flex items-center gap-2.5 text-[#021C3D]/65 ${MONO}`}
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#00804D]"
            />
            {t(COPY.eyebrow)}
          </p>
          <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.03em] md:text-6xl rtl:font-bold rtl:leading-[1.3] rtl:tracking-normal">
            {t(COPY.heading)}
          </h2>
          <p className="mt-6 max-w-[420px] text-lg leading-[1.55] text-[#021C3D]/70 md:text-xl">
            {t(COPY.body)}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="border-t border-[#DDE3D5]">
            {QA.map((x, i) => {
              const on = open.includes(i);
              return (
                <div key={i} className="border-b border-[#DDE3D5]">
                  <h3>
                    <button
                      type="button"
                      id={`faq-q-${i}`}
                      aria-expanded={on}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => toggle(i)}
                      className={`flex w-full items-center justify-between gap-6 pt-6 text-start text-[21px] font-medium leading-snug transition-[padding] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00804D] ${on ? "pb-3" : "pb-6"}`}
                    >
                      {t(x.q)}
                      <svg
                        aria-hidden="true"
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        className={`flex-none text-[#00804D] transition-transform duration-300 ${on ? "rotate-45" : ""}`}
                      >
                        <path d="M7 1v12M1 7h12" />
                      </svg>
                    </button>
                  </h3>
                  <div
                    id={`faq-a-${i}`}
                    role="region"
                    aria-labelledby={`faq-q-${i}`}
                    className={`grid transition-all duration-300 ${on ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 text-base leading-[1.55] text-[#021C3D]/70">
                        {t(x.a)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
