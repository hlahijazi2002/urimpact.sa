"use client";
import { useLang } from "../context/LangContext";
import { Panel, Head, Reveal, type L } from "./ui";

const COPY = {
  eyebrow: { en: "How it works", ar: "كيف تعمل" } as L,
  heading: {
    en: "From a pile of bills to a report you can sign.",
    ar: "من كومة فواتير إلى تقرير تستطيع توقيعه.",
  } as L,
  accent: { en: "you can sign.", ar: "تستطيع توقيعه." } as L,
  body: {
    en: "Four steps. You do the first one. The platform does most of the rest, and you check everything before it counts.",
    ar: "أربع خطوات. أنت تنفّذ الأولى، والمنصة تتولى معظم الباقي، وتراجع كل شيء قبل أن يُحتسب.",
  } as L,
};
const STEPS: { t: L; b: L; m: string }[] = [
  {
    t: { en: "Upload", ar: "ارفع" },
    b: {
      en: "Drop in fuel receipts, electricity bills and invoices, or fill in our Excel template. The platform reads the numbers. You confirm them.",
      ar: "أضف إيصالات الوقود وفواتير الكهرباء، أو املأ قالب إكسل. تقرأ المنصة الأرقام وتؤكدها أنت.",
    },
    m: "diesel_receipt_march.pdf\n→ 1,240 L diesel · Site: Jeddah plant",
  },
  {
    t: { en: "Count", ar: "احسب" },
    b: {
      en: "Every litre and kilowatt-hour becomes tonnes of CO₂e, using GHG Protocol methods and local grid factors. Each figure is sorted into Scope 1, 2 or 3.",
      ar: "يتحول كل لتر وكيلوواط ساعة إلى أطنان CO₂e وفق GHG Protocol ومعاملات الشبكة المحلية، ويُصنَّف ضمن النطاق 1 أو 2 أو 3.",
    },
    m: "1,240 L diesel\n→ 3.3 tCO₂e · Scope 1",
  },
  {
    t: { en: "Cut", ar: "قلّل" },
    b: {
      en: "See which sites, fuels and suppliers matter most. Pick a target year and get a yearly reduction plan, with what each action costs and when it pays back.",
      ar: "اعرف المواقع والوقود والموردين الأكثر تأثيراً. اختر سنة مستهدفة لتحصل على خطة خفض سنوية بتكلفة كل إجراء ومدة استرداده.",
    },
    m: "Swap 12 forklifts to electric\n→ −180 t/yr · pays back in 3.1 yrs",
  },
  {
    t: { en: "Prove", ar: "أثبت" },
    b: {
      en: "Export reports for GRI, IFRS S1/S2 and CDP. Cover what you can't cut yet with trees we plant and check by satellite.",
      ar: "صدّر تقارير GRI وIFRS S1/S2 وCDP، وعوّض ما لا تستطيع خفضه الآن بأشجار نزرعها ونتحقق منها بالأقمار الصناعية.",
    },
    m: "IFRS S2 climate report.pdf\n→ ready for review",
  },
];

export default function HowItWorks() {
  const { t } = useLang();
  return (
    <Panel id="how-it-works" tone="navy" label={t(COPY.heading)}>
      <Head
        tone="navy"
        eyebrow={t(COPY.eyebrow)}
        heading={t(COPY.heading)}
        accent={t(COPY.accent)}
        body={t(COPY.body)}
      />
      <Reveal>
        <ol className="mt-12 grid divide-y divide-[#fff]/10 border-t border-[#fff]/10 md:grid-cols-2 md:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {STEPS.map((s, i) => (
            <li
              key={i}
              className={`py-8 md:pe-6 lg:px-7 lg:first:ps-0 lg:last:pe-0 md:max-lg:border-[#fff]/10 ${i % 2 === 0 ? "md:max-lg:me-7 md:max-lg:border-e md:max-lg:pe-7" : "md:max-lg:pe-0"} ${i >= 2 ? "md:max-lg:!border-t" : ""}`}
            >
              <span
                dir="ltr"
                className={`flex h-10 w-10 items-center justify-center rounded-full font-mono text-xs ${i === 0 ? "bg-[#DBE64C] text-[#021C3D]" : "text-[#fff]/80 ring-1 ring-[#fff]/30"}`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-3xl font-medium text-[#F6F7ED] md:max-lg:mt-8 md:max-lg:text-[38px]">
                {t(s.t)}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#F6F7ED]/70">
                {t(s.b)}
              </p>
              <p
                dir="ltr"
                className="mt-5 whitespace-pre-line text-left font-mono text-xs leading-relaxed text-[#7DDC8A] rtl:text-right"
              >
                {s.m}
              </p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Panel>
  );
}
