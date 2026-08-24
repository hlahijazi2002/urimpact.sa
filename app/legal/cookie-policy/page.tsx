import LegalLayout from "@/components/LegalLayout";

export default function CookiePolicyPage() {
  return (
    <LegalLayout
      badge={{ en: "Legal", ar: "قانوني" }}
      title={{ en: "Cookie Policy", ar: "سياسة الكوكيز" }}
      updated={{
        en: "Last updated: August 2026 — draft, pending legal review",
        ar: "آخر تحديث: أغسطس 2026 — مسودة بانتظار المراجعة القانونية",
      }}
      sections={[
        {
          heading: { en: "What Are Cookies", ar: "ما هي الكوكيز" },
          body: {
            en: "Cookies are small text files placed on your device when you visit a website. They help the website remember information about your visit, which can make it easier to use and more relevant to you.",
            ar: "الكوكيز هي ملفات نصية صغيرة تُوضع على جهازك عند زيارة موقع إلكتروني. تساعد هذه الملفات الموقع على تذكر معلومات عن زيارتك، مما يجعل استخدامه أسهل وأكثر ملاءمة لك.",
          },
        },
        {
          heading: { en: "How We Use Cookies", ar: "كيف نستخدم الكوكيز" },
          body: {
            en: "We use cookies to understand how visitors use our website, remember your preferences (such as language and theme), and improve the overall experience of our site.",
            ar: "نستخدم الكوكيز لفهم كيفية استخدام الزوار لموقعنا، وتذكر تفضيلاتك (مثل اللغة والمظهر)، وتحسين تجربتك العامة على الموقع.",
          },
        },
        {
          heading: {
            en: "Types of Cookies We Use",
            ar: "أنواع الكوكيز التي نستخدمها",
          },
          body: {
            en: "Essential cookies: necessary for the website to function properly.\nPreference cookies: remember choices you make, like language and display settings.\nAnalytics cookies: help us understand how visitors interact with our website.",
            ar: "كوكيز أساسية: ضرورية لعمل الموقع بشكل صحيح.\nكوكيز التفضيلات: تتذكر اختياراتك، مثل اللغة وإعدادات العرض.\nكوكيز التحليلات: تساعدنا على فهم كيفية تفاعل الزوار مع موقعنا.",
          },
        },
        {
          heading: { en: "Managing Cookies", ar: "إدارة الكوكيز" },
          body: {
            en: "Most web browsers allow you to control cookies through their settings. You can usually delete existing cookies and set your browser to block new ones, though this may affect certain features of our website.",
            ar: "تتيح معظم المتصفحات التحكم بالكوكيز من خلال إعداداتها. يمكنك عادةً حذف الكوكيز الموجودة وضبط المتصفح لمنع الكوكيز الجديدة، مع العلم أن ذلك قد يؤثر على بعض ميزات موقعنا.",
          },
        },
        {
          heading: { en: "Contact Us", ar: "تواصل معنا" },
          body: {
            en: "If you have questions about our use of cookies, please contact us at info@urimpact.sa.",
            ar: "إذا كان لديك أي أسئلة حول استخدامنا للكوكيز، يرجى التواصل معنا على info@urimpact.sa.",
          },
        },
      ]}
    />
  );
}
