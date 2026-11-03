import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return pageMetadata("/blog", {
    en: {
      title: "ESG & Sustainability Insights for Saudi Arabia",
      description:
        "Practical guides on ESG reporting, GHG accounting, IFRS S1/S2 and Net Zero planning for enterprises in Saudi Arabia and the Middle East.",
    },
    ar: {
      title: "مدونة الاستدامة وESG في السعودية",
      description:
        "أدلة عملية حول تقارير ESG ومحاسبة الانبعاثات ومعايير IFRS S1/S2 والتخطيط للحياد الصفري للمؤسسات في السعودية والشرق الأوسط.",
    },
  });
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
