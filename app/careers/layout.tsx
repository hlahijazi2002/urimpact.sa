import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return pageMetadata("/careers", {
    en: {
      title: "Careers",
      description:
        "Join URIMPACT and help Saudi enterprises measure, manage and reduce their carbon footprint. Send us your CV and build the future of sustainability with us.",
    },
    ar: {
      title: "الوظائف",
      description:
        "انضم إلى فريق URIMPACT وساهم في تمكين المؤسسات السعودية من قياس بصمتها الكربونية وإدارتها وخفضها. أرسل سيرتك الذاتية وشارك في بناء مستقبل الاستدامة.",
    },
  });
}

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
