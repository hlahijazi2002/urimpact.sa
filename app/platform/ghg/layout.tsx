import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return pageMetadata("/platform/ghg", {
    en: {
      title: "GHG Emissions Accounting Software (Scope 1, 2 & 3)",
      description:
        "Measure and track Scope 1, 2 and 3 greenhouse gas emissions with automated, audit-ready accounting built for Saudi and Middle East enterprises.",
    },
    ar: {
      title: "برنامج محاسبة انبعاثات الغازات الدفيئة (النطاقات 1 و2 و3)",
      description:
        "قِس وتتبّع انبعاثات الغازات الدفيئة للنطاقات 1 و2 و3 عبر محاسبة آلية جاهزة للتدقيق، مصممة للمؤسسات في السعودية والشرق الأوسط.",
    },
  });
}

export default function GhgLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
