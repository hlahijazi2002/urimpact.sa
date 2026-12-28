"use client";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useLang } from "@/context/LangContext";
import Footer from "@/components/Footer";
import emailjs from "@emailjs/browser";
import { sendGAEvent } from "@next/third-parties/google";

type L = { en: string; ar: string };
type Field = "name" | "email" | "message";

const COPY = {
  badge: { en: "Book a demo", ar: "احجز عرضاً تجريبياً" } as L,
  headline: { en: "See URIMPACT", ar: "شاهد URIMPACT" } as L,
  accent: { en: "in action.", ar: "في العمل." } as L,
  sub: {
    en: "Fill in the form and our team will reach out within 24 hours to schedule a demo tailored to your organization’s sustainability goals.",
    ar: "أدخل بياناتك وسيتواصل معك فريقنا خلال 24 ساعة لجدولة عرض تجريبي مخصص لأهداف الاستدامة في مؤسستك.",
  } as L,
  see: { en: "What you’ll see in the demo", ar: "ما ستشاهده في العرض" } as L,
  compliant: { en: "Aligned with", ar: "متوافق مع" } as L,
  formTitle: { en: "Start your journey", ar: "ابدأ رحلتك معنا" } as L,
  formSub: {
    en: "Our team will get back to you within 24 hours.",
    ar: "فريقنا سيتواصل معك خلال 24 ساعة.",
  } as L,
  submit: { en: "Request your demo", ar: "اطلب عرضك التجريبي" } as L,
  submitting: { en: "Sending…", ar: "جارٍ الإرسال…" } as L,
  privacy: {
    en: "By submitting, you agree to our Privacy Policy.",
    ar: "بتقديم النموذج، أنت توافق على سياسة الخصوصية الخاصة بنا.",
  } as L,
  successTitle: { en: "We’ll be in touch!", ar: "سنتواصل معك قريباً!" } as L,
  successBody: {
    en: "Thank you for your interest in URIMPACT. Our team will contact you within 24 hours.",
    ar: "شكراً لاهتمامك بـ URIMPACT. سيتواصل معك فريقنا خلال 24 ساعة.",
  } as L,
  close: { en: "Close", ar: "إغلاق" } as L,
  failed: {
    en: "Something went wrong, please try again.",
    ar: "حدث خطأ، حاول مجدداً.",
  } as L,
};

const FIELDS: { id: Field; type: string; label: L; placeholder: L }[] = [
  {
    id: "name",
    type: "text",
    label: { en: "Full name", ar: "الاسم الكامل" },
    placeholder: { en: "Ahmed Al-Rashid", ar: "أحمد الراشد" },
  },
  {
    id: "email",
    type: "email",
    label: { en: "Work email", ar: "البريد الإلكتروني للعمل" },
    placeholder: { en: "ahmed@company.com", ar: "ahmed@company.com" },
  },
  {
    id: "message",
    type: "textarea",
    label: { en: "Message", ar: "الرسالة" },
    placeholder: {
      en: "Tell us about your organization and sustainability goals…",
      ar: "أخبرنا عن مؤسستك وأهداف الاستدامة الخاصة بك…",
    },
  },
];

const FEATURES: { title: L; desc: L }[] = [
  {
    title: {
      en: "GHG emissions tracking",
      ar: "تتبع انبعاثات الغازات الدفيئة",
    },
    desc: {
      en: "Scope 1, 2 and 3 automated measurement",
      ar: "قياس تلقائي للنطاقات 1 و2 و3",
    },
  },
  {
    title: { en: "ESG reporting", ar: "تقارير ESG" },
    desc: {
      en: "GRI, IFRS S1/S2 and ISO 14064 aligned",
      ar: "متوافق مع GRI وIFRS S1/S2 وISO 14064",
    },
  },
  {
    title: {
      en: "Satellite forest monitoring",
      ar: "مراقبة الغابات بالأقمار الصناعية",
    },
    desc: {
      en: "Daily verified tree data from space",
      ar: "بيانات أشجار متحقق منها يومياً من الفضاء",
    },
  },
  {
    title: { en: "AI-powered insights", ar: "رؤى مدعومة بالذكاء الاصطناعي" },
    desc: {
      en: "Actionable decarbonization roadmaps",
      ar: "خرائط طريق عملية لخفض الكربون",
    },
  },
];

const STANDARDS = [
  "GRI",
  "IFRS S1 & S2",
  "GHG Protocol",
  "ISO 14064",
  "Vision 2030",
];

const EMPTY = { name: "", email: "", message: "" };

export default function BookDemoPage() {
  const { lang, t } = useLang();
  const isAr = lang === "ar";
  const reduce = !!useReducedMotion();
  const [formData, setFormData] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [failed, setFailed] = useState(false);

  const validate = () => {
    const next: Partial<Record<Field, string>> = {};
    if (!formData.name.trim())
      next.name = isAr ? "الاسم مطلوب" : "Name is required";
    if (!formData.email.trim())
      next.email = isAr ? "البريد الإلكتروني مطلوب" : "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      next.email = isAr ? "بريد إلكتروني غير صحيح" : "Invalid email address";
    if (!formData.message.trim())
      next.message = isAr ? "الرسالة مطلوبة" : "Message is required";
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;
    setFailed(false);
    setSubmitting(true);

    try {
      const res = await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: formData.name,
          workEmail: formData.email,
          message: formData.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );

      if (res.status !== 200) throw new Error();

      sendGAEvent("event", "demo_request_submitted", { form: "demo" });
      setSubmitted(true);
      setFormData(EMPTY);
      setTimeout(() => setSubmitted(false), 6000);
    } catch (error) {
      console.error("EmailJS Error:", error);
      setFailed(true);
    } finally {
      setSubmitting(false);
    }
  };

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay },
  });

  return (
    <>
      <AnimatePresence>
        {submitted && (
          <motion.div
            role="status"
            dir={isAr ? "rtl" : "ltr"}
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="fixed inset-x-4 top-24 z-[110] mx-auto flex max-w-md items-start gap-4 rounded-3xl bg-white p-5 text-[#021C3D] shadow-[0_20px_50px_rgba(2,28,61,0.3)]"
          >
            <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[#00804D] text-[#fff]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                aria-hidden="true"
              >
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-medium">{t(COPY.successTitle)}</p>
              <p className="mt-1 text-sm leading-relaxed text-[#021C3D]/65">
                {t(COPY.successBody)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              aria-label={t(COPY.close)}
              className="flex h-8 w-8 flex-none items-center justify-center rounded-full hover:bg-[#021C3D]/5"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <main dir={isAr ? "rtl" : "ltr"} className="bg-[#F6F7ED]">
        <div
          className="bg-[radial-gradient(45%_60%_at_100%_0%,rgba(31,74,144,0.85),transparent_100%),radial-gradient(45%_55%_at_0%_55%,rgba(96,170,85,0.55),transparent_100%),radial-gradient(40%_40%_at_12%_100%,rgba(219,230,76,0.45),transparent_100%)] pb-16 pt-28 lg:pb-24 lg:pt-36"
          style={{ backgroundColor: "#021C3D", color: "#fff" }}
        >
          <div className="container-main">
            <div className="mx-auto grid max-w-[1170px] items-start gap-12 lg:grid-cols-2 lg:gap-16">
              <motion.div {...fadeUp(0.1)}>
                <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#fff]/80">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#DBE64C]"
                  />
                  {t(COPY.badge)}
                </p>
                <h1 className="mt-6 text-5xl font-medium leading-[1.02] tracking-[-0.04em] md:text-7xl rtl:font-bold rtl:leading-[1.35]">
                  <span className="block text-[#F6F7ED]">
                    {t(COPY.headline)}
                  </span>
                  <span className="block text-[#DBE64C]">{t(COPY.accent)}</span>
                </h1>
                <p className="mt-6 max-w-[500px] text-lg leading-[1.55] text-[#fff]/80 md:text-xl">
                  {t(COPY.sub)}
                </p>

                <p className="mt-12 font-mono text-xs uppercase tracking-[0.14em] text-[#fff]/65">
                  {t(COPY.see)}
                </p>
                <ul className="mt-4 border-t border-[#fff]/10">
                  {FEATURES.map((f) => (
                    <li
                      key={f.title.en}
                      className="flex gap-5 border-b border-[#fff]/10 py-5"
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#DBE64C] text-[#021C3D]"
                      >
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      <div>
                        <p className="text-lg font-medium leading-snug">
                          {t(f.title)}
                        </p>
                        <p className="mt-1 text-[15px] text-[#fff]/70">
                          {t(f.desc)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div {...fadeUp(0.2)}>
                <div className="rounded-3xl bg-white p-7 text-[#021C3D] shadow-[0_30px_70px_-30px_rgba(0,0,0,0.6)] md:p-10">
                  <h2 className="text-[32px] font-medium leading-tight tracking-tight">
                    {t(COPY.formTitle)}
                  </h2>
                  <p className="mt-2 text-base text-[#021C3D]/65">
                    {t(COPY.formSub)}
                  </p>

                  <form noValidate onSubmit={handleSubmit} className="mt-8">
                    {FIELDS.map((f) => {
                      const error = errors[f.id];
                      const shared = {
                        id: `demo-${f.id}`,
                        name: f.id,
                        value: formData[f.id],
                        placeholder: t(f.placeholder),
                        "aria-invalid": !!error,
                        "aria-describedby": error
                          ? `demo-${f.id}-error`
                          : undefined,
                        onChange: (
                          e: React.ChangeEvent<
                            HTMLInputElement | HTMLTextAreaElement
                          >,
                        ) =>
                          setFormData((d) => ({
                            ...d,
                            [f.id]: e.target.value,
                          })),
                        className: `w-full rounded-2xl border px-4 py-3.5 text-base outline-none transition-shadow focus:ring-2 focus:ring-[#00804D]/50 ${error ? "ring-2 ring-red-500/60" : ""}`,
                      };
                      return (
                        <div key={f.id} className="mb-5">
                          <label
                            htmlFor={`demo-${f.id}`}
                            className="mb-2 block text-[15px] font-medium"
                          >
                            {t(f.label)}{" "}
                            <span className="text-[#00804D]">*</span>
                          </label>
                          {f.type === "textarea" ? (
                            <textarea
                              {...shared}
                              rows={4}
                              className={`${shared.className} resize-none`}
                            />
                          ) : (
                            <input
                              {...shared}
                              type={f.type}
                              dir={f.id === "email" ? "ltr" : undefined}
                              className={`${shared.className} ${f.id === "email" && isAr ? "text-right" : ""}`}
                            />
                          )}
                          {error && (
                            <p
                              id={`demo-${f.id}-error`}
                              className="mt-2 text-sm text-red-600"
                            >
                              {error}
                            </p>
                          )}
                        </div>
                      );
                    })}

                    {failed && (
                      <p role="alert" className="mb-4 text-sm text-red-600">
                        {t(COPY.failed)}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="group flex h-[52px] w-full items-center justify-center gap-3 rounded-full bg-[#DBE64C] text-base font-medium text-[#021C3D] transition-colors hover:bg-[#E6F060] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00804D] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {t(submitting ? COPY.submitting : COPY.submit)}
                      {!submitting && (
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                          className="transition-transform group-hover:translate-x-1.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-1.5"
                        >
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      )}
                    </button>
                    <p className="mt-4 text-center text-[13px] text-[#021C3D]/55">
                      {t(COPY.privacy)}
                    </p>
                  </form>
                </div>

                <p className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-[#fff]/65">
                  {t(COPY.compliant)}
                </p>
                <ul
                  dir="ltr"
                  className="mt-4 flex flex-wrap gap-2 rtl:justify-end"
                >
                  {STANDARDS.map((s) => (
                    <li
                      key={s}
                      className="rounded-full px-4 py-2 text-sm ring-1 ring-[#fff]/25"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
