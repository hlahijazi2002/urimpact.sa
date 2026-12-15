export type L = { en: string; ar: string };

export type InsightItem = {
  id: string;
  kind: "webinar" | "article";
  title: L;
  desc?: L;
  date?: L;
  videoId?: string;
  href?: string;
};

export const INSIGHTS: InsightItem[] = [
  {
    id: "esg-saudi-2026",
    kind: "webinar",
    videoId: "nlpmnNUZFDs",
    title: {
      en: "Understanding ESG in Saudi Arabia",
      ar: "فهم معايير ESG في السعودية",
    },
    desc: {
      en: "What every executive needs to know",
      ar: "ما يحتاج كل مدير تنفيذي معرفته",
    },
    date: { en: "June 18, 2026", ar: "18 يونيو 2026" },
  },
  {
    id: "roi-sustainability-2026",
    kind: "webinar",
    videoId: "IqGa605_u44",
    title: {
      en: "The ROI of Sustainability",
      ar: "العائد على الاستثمار في الاستدامة",
    },
    desc: {
      en: "Turning ESG & carbon management into business value",
      ar: "تحويل إدارة ESG والكربون إلى قيمة تجارية",
    },
    date: { en: "August 2, 2026", ar: "2 أغسطس 2026" },
  },
  {
    id: "esg-reporting",
    kind: "article",
    href: "/blog/esg-reporting-saudi-arabia",
    title: {
      en: "ESG Reporting in Saudi Arabia",
      ar: "تقارير ESG في المملكة العربية السعودية",
    },
  },
  {
    id: "ghg-tracking",
    kind: "article",
    href: "/blog/ghg-emissions-tracking-saudi-arabia",
    title: {
      en: "GHG Emissions Tracking",
      ar: "تتبّع انبعاثات غازات الدفيئة",
    },
  },
  {
    id: "net-zero",
    kind: "article",
    href: "/blog/net-zero-planning-saudi-arabia",
    title: {
      en: "Net Zero Planning in Saudi Arabia",
      ar: "التخطيط للحياد الصفري في السعودية",
    },
  },
  {
    id: "ifrs",
    kind: "article",
    href: "/blog/ifrs-s1-s2-saudi-arabia",
    title: { en: "IFRS S1 and S2", ar: "معيارا IFRS S1 وS2" },
  },
];
