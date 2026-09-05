import type { Metadata } from "next";
import { headers } from "next/headers";

export async function generateMetadata(): Promise<Metadata> {
  const locale = headers().get("x-locale") === "ar" ? "ar" : "en";
  const isAr = locale === "ar";

  const url = "https://urimpact.sa/demo";
  const urlAr = "https://urimpact.sa/ar/demo";

  return {
    title: isAr ? "احجز عرضاً تجريبياً" : "Book a Demo",
    description: isAr
      ? "احجز عرضاً تجريبياً مخصصاً لمنصة URIMPACT لإدارة الاستدامة"
      : "Book a personalized demo of the URIMPACT sustainability platform",
    alternates: {
      canonical: isAr ? urlAr : url, // كل نسخة لغة تشاور لنفسها
      languages: {
        "en-SA": url,
        "ar-SA": urlAr,
      },
    },
  };
}

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
