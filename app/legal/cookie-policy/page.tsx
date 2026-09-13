import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Cookie Policy",
  alternates: {
    canonical: "https://urimpact.sa/legal/cookie-policy",
    languages: {
      "en-SA": "https://urimpact.sa/legal/cookie-policy",
      "ar-SA": "https://urimpact.sa/ar/legal/cookie-policy",
    },
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function CookiePolicyPage() {
  return (
    <LegalLayout
      badge={{ en: "Legal", ar: "قانوني" }}
      title={{ en: "Cookie Policy", ar: "سياسة الكوكيز" }}
      updated={{
        en: "This page is being finalized and will be updated shortly.",
        ar: "هذه الصفحة قيد الإعداد وسيتم تحديثها قريبًا.",
      }}
      sections={[
        {
          heading: { en: "Content Coming Soon", ar: "المحتوى قريبًا" },
          body: {
            en: "Our full Cookie Policy is currently being finalized. For any questions in the meantime, please contact us at info@urimpact.sa.",
            ar: "سياسة الكوكيز الكاملة قيد الإعداد حاليًا. لأي استفسار بهذا الخصوص، يرجى التواصل معنا على info@urimpact.sa.",
          },
        },
      ]}
    />
  );
}
