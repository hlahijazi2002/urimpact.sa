import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Security",
  alternates: {
    canonical: "https://urimpact.sa/legal/security",
    languages: {
      "en-SA": "https://urimpact.sa/legal/security",
      "ar-SA": "https://urimpact.sa/ar/legal/security",
    },
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function SecurityPage() {
  return (
    <LegalLayout
      badge={{ en: "Legal", ar: "قانوني" }}
      title={{ en: "Security", ar: "الأمان" }}
      updated={{
        en: "This page is being finalized and will be updated shortly.",
        ar: "هذه الصفحة قيد الإعداد وسيتم تحديثها قريبًا.",
      }}
      sections={[
        {
          heading: { en: "Content Coming Soon", ar: "المحتوى قريبًا" },
          body: {
            en: "Our full Security page is currently being finalized. For any questions in the meantime, please contact us at info@urimpact.sa.",
            ar: "صفحة الأمان الكاملة قيد الإعداد حاليًا. لأي استفسار بهذا الخصوص، يرجى التواصل معنا على info@urimpact.sa.",
          },
        },
      ]}
    />
  );
}
