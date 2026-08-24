import LegalLayout from "@/components/LegalLayout";

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      badge={{ en: "Legal", ar: "قانوني" }}
      title={{ en: "Privacy Policy", ar: "سياسة الخصوصية" }}
      updated={{
        en: "Last updated: August 2026 — draft, pending legal review",
        ar: "آخر تحديث: أغسطس 2026 — مسودة بانتظار المراجعة القانونية",
      }}
      sections={[
        {
          heading: {
            en: "Information We Collect",
            ar: "المعلومات التي نجمعها",
          },
          body: {
            en: "We collect information you provide directly to us, such as your name, work email, company name, and any details you share when requesting a demo or contacting us. We may also collect basic technical information (such as browser type and general usage data) to help us improve the site.",
            ar: "نجمع المعلومات التي تقدمها لنا مباشرة، مثل اسمك، بريدك الإلكتروني للعمل، اسم شركتك، وأي تفاصيل تشاركها عند طلب عرض تجريبي أو التواصل معنا. قد نجمع أيضًا معلومات تقنية أساسية (مثل نوع المتصفح وبيانات الاستخدام العامة) لمساعدتنا على تحسين الموقع.",
          },
        },
        {
          heading: {
            en: "How We Use Your Information",
            ar: "كيف نستخدم معلوماتك",
          },
          body: {
            en: "We use the information we collect to respond to your inquiries, schedule and deliver product demos, improve our platform, and communicate with you about our services. We do not sell your personal information to third parties.",
            ar: "نستخدم المعلومات التي نجمعها للرد على استفساراتك، وجدولة وتقديم العروض التجريبية، وتحسين منصتنا، والتواصل معك بخصوص خدماتنا. نحن لا نبيع معلوماتك الشخصية لأطراف ثالثة.",
          },
        },
        {
          heading: { en: "Data Sharing", ar: "مشاركة البيانات" },
          body: {
            en: "We may share information with trusted service providers who help us operate our website and business (such as email and analytics providers), solely for the purpose of delivering our services, and only to the extent necessary.",
            ar: "قد نشارك المعلومات مع مزودي خدمات موثوقين يساعدوننا في تشغيل موقعنا وأعمالنا (مثل مزودي البريد الإلكتروني والتحليلات)، وذلك فقط لغرض تقديم خدماتنا وبالقدر اللازم.",
          },
        },
        {
          heading: { en: "Data Security", ar: "أمان البيانات" },
          body: {
            en: "We take reasonable technical and organizational measures to protect the information we hold. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.",
            ar: "نتخذ إجراءات تقنية وتنظيمية معقولة لحماية المعلومات التي نحتفظ بها. مع ذلك، لا توجد طريقة نقل عبر الإنترنت آمنة بشكل كامل، ولا يمكننا ضمان أمان مطلق.",
          },
        },
        {
          heading: { en: "Your Rights", ar: "حقوقك" },
          body: {
            en: "You may request access to, correction of, or deletion of your personal information by contacting us at info@urimpact.sa.",
            ar: "يمكنك طلب الوصول إلى معلوماتك الشخصية أو تصحيحها أو حذفها من خلال التواصل معنا على info@urimpact.sa.",
          },
        },
        {
          heading: { en: "Contact Us", ar: "تواصل معنا" },
          body: {
            en: "If you have questions about this Privacy Policy, please contact us at info@urimpact.sa.",
            ar: "إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى التواصل معنا على info@urimpact.sa.",
          },
        },
      ]}
    />
  );
}
