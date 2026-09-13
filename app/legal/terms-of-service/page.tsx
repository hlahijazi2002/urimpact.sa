import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: {
    canonical: "https://urimpact.sa/legal/terms-of-service",
    languages: {
      "en-SA": "https://urimpact.sa/legal/terms-of-service",
      "ar-SA": "https://urimpact.sa/ar/legal/terms-of-service",
    },
  },
  // مؤقت: نمنع الفهرسة لحد ما يكتمل المحتوى الحقيقي، عشان ما يفهرس جوجل صفحة فاضية
  robots: {
    index: false,
    follow: true,
  },
};

export default function TermsOfServicePage() {
  return (
    <LegalLayout
      badge={{ en: "Legal", ar: "قانوني" }}
      title={{ en: "Terms of Service", ar: "شروط الخدمة" }}
      updated={{
        en: "This page is being finalized and will be updated shortly.",
        ar: "هذه الصفحة قيد الإعداد وسيتم تحديثها قريبًا.",
      }}
      sections={[
        {
          heading: { en: "Content Coming Soon", ar: "المحتوى قريبًا" },
          body: {
            en: "Our full Terms of Service are currently being finalized. For any questions in the meantime, please contact us at info@urimpact.sa.",
            ar: "شروط الخدمة الكاملة قيد الإعداد حاليًا. لأي استفسار بهذا الخصوص، يرجى التواصل معنا على info@urimpact.sa.",
          },
        },
      ]}
    />
  );
}