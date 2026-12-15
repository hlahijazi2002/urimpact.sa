import { MetadataRoute } from "next";
import { post as p1 } from "../content/blog/esg-reporting-saudi-arabia";
import { post as p2 } from "../content/blog/ghg-emissions-tracking-saudi-arabia";
import { post as p3 } from "../content/blog/net-zero-planning-saudi-arabia";
import { post as p4 } from "../content/blog/ifrs-s1-s2-saudi-arabia";
import { post as p5 } from "../content/blog/esg-software-middle-east";
import { post as p6 } from "../content/blog/carbon-footprint-measurement-saudi-arabia";
import { post as p7 } from "../content/blog/ai-tools-esg-reporting-middle-east";

const BASE = "https://urimpact.sa";
// Update this date only when the static pages actually change
const SITE_UPDATED = "2026-11-02";

type Entry = {
  path: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
  lastModified: string;
};

const pages: Entry[] = [
  { path: "", changeFrequency: "monthly", priority: 1, lastModified: SITE_UPDATED },
  { path: "/platform/ghg", changeFrequency: "monthly", priority: 0.8, lastModified: SITE_UPDATED },
  { path: "/demo", changeFrequency: "monthly", priority: 0.8, lastModified: SITE_UPDATED },
  { path: "/blog", changeFrequency: "weekly", priority: 0.9, lastModified: SITE_UPDATED },
  { path: "/careers", changeFrequency: "monthly", priority: 0.4, lastModified: SITE_UPDATED },
  ...[p1, p2, p3, p4, p5, p6, p7].map((p) => ({
    path: `/blog/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    lastModified: p.date,
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, changeFrequency, priority, lastModified }) => {
    const en = `${BASE}${path}`;
    const ar = `${BASE}/ar${path}`;
    const languages = { "en-SA": en, "ar-SA": ar, "x-default": en };
    return [
      { url: en, lastModified, changeFrequency, priority, alternates: { languages } },
      { url: ar, lastModified, changeFrequency, priority, alternates: { languages } },
    ];
  });
}
