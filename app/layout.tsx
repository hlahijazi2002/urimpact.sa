import type { Metadata } from "next";
import { DM_Sans, Tajawal } from "next/font/google";
import "./globals.css";
import Chat from "../components/Chat";
import { LangProvider } from "../context/LangContext";
import { ThemeProvider } from "../context/ThemeContext";
import Navbar from "@/components/Navbar";
import { GoogleAnalytics } from "@next/third-parties/google";
import { headers } from "next/headers";
import Script from "next/script";
import {
  SITE,
  OG_IMAGE,
  getLocale,
  getPath,
  urlFor,
  localizedAlternates,
} from "@/lib/seo";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  preload: true,
});

const tajawal = Tajawal({
  subsets: ["arabic"],
  variable: "--font-tajawal",
  weight: ["300", "400", "500", "700", "800", "900"],
  preload: true,
});

const HOME = {
  en: {
    title: "URIMPACT | ESG & Carbon Accounting Software for Saudi Arabia",
    description:
      "AI-powered ESG and carbon accounting platform for Saudi enterprises. Track Scope 1-3 emissions, automate IFRS S1/S2 and GRI reports, and plan your Net Zero path.",
    og: "URIMPACT — Measure. Manage. Mitigate.",
  },
  ar: {
    title: "URIMPACT | منصة ذكية لإدارة ESG وانبعاثات الكربون في السعودية",
    description:
      "منصة URIMPACT المدعومة بالذكاء الاصطناعي تساعد المؤسسات في السعودية والشرق الأوسط على قياس انبعاثات النطاقات 1 و2 و3، وأتمتة تقارير ESG وفق IFRS S1/S2 وGRI، وتسريع مسار الحياد الصفري.",
    og: "URIMPACT — قِس. أدِر. خفّف.",
  },
};

export function generateMetadata(): Metadata {
  const locale = getLocale();
  const path = getPath();
  const isAr = locale === "ar";
  const c = HOME[locale];

  return {
    title: { default: c.title, template: "%s | URIMPACT" },
    description: c.description,
  keywords: [
    "ESG management platform",
    "GHG emissions tracking",
    "sustainability reporting software",
    "Net Zero planning",
    "carbon footprint measurement",
    "Scope 1 2 3 emissions",
    "decarbonization platform",
    "IFRS S1 S2 reporting",
    "GRI aligned software",
    "Saudi Vision 2030 sustainability",
    "carbon accounting",
    "nature-based solutions",
    "carbon credits MRV",
    "ESG software Middle East",
    "sustainability intelligence",
    "منصة ESG",
    "قياس انبعاثات الكربون",
    "تقارير الاستدامة",
  ],
    authors: [{ name: "URIMPACT", url: SITE }],
    creator: "URIMPACT",
    publisher: "URIMPACT",
    metadataBase: new URL(SITE),
    alternates: localizedAlternates(path, locale),
    openGraph: {
      type: "website",
      url: urlFor(path, locale),
      siteName: "URIMPACT",
      title: c.og,
      description: c.description,
      locale: isAr ? "ar_SA" : "en_SA",
      alternateLocale: [isAr ? "en_SA" : "ar_SA"],
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: c.og,
      description: c.description,
      images: [OG_IMAGE.url],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  icons: {
    icon: [
      { url: "/favicon.ico?v=3" },
      { url: "/favicon-16x16.png?v=3", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png?v=3", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png?v=3", sizes: "180x180", type: "image/png" },
    ],
  },
    category: "technology",
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = headers().get("x-locale") === "ar" ? "ar" : "en";
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html suppressHydrationWarning lang={locale} dir={dir}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = localStorage.getItem('urimpact-theme') || 'light';
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                }
                document.documentElement.setAttribute('data-theme', theme);
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://urimpact.sa/#organization",
                  name: "URIMPACT",
                  url: "https://urimpact.sa",
                  logo: "https://urimpact.sa/logo.png",
                  description:
                    "AI-powered sustainability platform for GHG accounting, ESG management, and Net Zero planning across the Middle East.",
                  address: {
                    "@type": "PostalAddress",
                    addressCountry: "SA",
                  },
                  contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "customer support",
                    email: "info@urimpact.sa",
                  },
                  sameAs: ["https://www.linkedin.com/company/urimpact/"],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://urimpact.sa/#website",
                  url: "https://urimpact.sa",
                  name: "URIMPACT",
                  publisher: {
                    "@id": "https://urimpact.sa/#organization",
                  },
                  inLanguage: ["en-SA", "ar-SA"],
                },
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${dmSans.variable} ${tajawal.variable} font-sans antialiased`}
      >
        <ThemeProvider>
          <LangProvider initialLang={locale}>
            <Navbar />
            {children}
            <Chat />
          </LangProvider>
        </ThemeProvider>

        {/* Microsoft Clarity Script */}
        <Script
          id="microsoft-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "yam1kfmgqr");
            `,
          }}
        />

        <GoogleAnalytics gaId="G-VD5MLB1VG9" />
      </body>
    </html>
  );
}
