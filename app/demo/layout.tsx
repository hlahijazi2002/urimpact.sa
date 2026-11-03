import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return pageMetadata("/demo", {
    en: {
      title: "Book a Demo of the ESG & Carbon Accounting Platform",
      description:
        "See URIMPACT in action. Book a personalized demo of our AI-powered ESG, GHG accounting and Net Zero planning platform for Saudi enterprises.",
    },
    ar: {
      title: "احجز عرضاً تجريبياً لمنصة ESG ومحاسبة الكربون",
      description:
        "شاهد منصة URIMPACT عملياً. احجز عرضاً تجريبياً مخصصاً لمنصتنا الذكية لإدارة ESG وحساب الانبعاثات والتخطيط للحياد الصفري للمؤسسات في السعودية.",
    },
  });
}

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
