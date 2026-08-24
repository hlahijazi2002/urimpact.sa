import LegalLayout from "@/components/LegalLayout";

export default function SecurityPage() {
  return (
    <LegalLayout
      badge={{ en: "Legal", ar: "قانوني" }}
      title={{ en: "Security", ar: "الأمان" }}
      updated={{
        en: "Last updated: August 2026 — draft, pending legal review",
        ar: "آخر تحديث: أغسطس 2026 — مسودة بانتظار المراجعة القانونية",
      }}
      sections={[
        {
          heading: { en: "Our Approach to Security", ar: "نهجنا تجاه الأمان" },
          body: {
            en: "At URIMPACT, protecting our clients' data is a priority. We follow industry-standard practices to help safeguard the information stored and processed on our platform.",
            ar: "تعتبر حماية بيانات عملائنا أولوية لدى URIMPACT. نتبع ممارسات معتمدة بالصناعة للمساعدة في حماية المعلومات المخزّنة والمُعالجة على منصتنا.",
          },
        },
        {
          heading: { en: "Data Protection", ar: "حماية البيانات" },
          body: {
            en: "We use encryption and access controls to help protect data in transit and at rest, and we limit access to sensitive information to authorized personnel only.",
            ar: "نستخدم التشفير وضوابط الوصول للمساعدة في حماية البيانات أثناء النقل وأثناء التخزين، ونقصر الوصول إلى المعلومات الحساسة على الموظفين المخوّلين فقط.",
          },
        },
        {
          heading: { en: "Ongoing Improvement", ar: "التحسين المستمر" },
          body: {
            en: "We continually review and improve our security practices as our platform grows, in line with recognized frameworks and evolving best practices in the industry.",
            ar: "نراجع ونطوّر ممارساتنا الأمنية باستمرار مع نمو منصتنا، بما يتماشى مع الأطر المعتمدة وأفضل الممارسات المتطورة في هذا المجال.",
          },
        },
        {
          heading: { en: "Reporting a Concern", ar: "الإبلاغ عن مشكلة" },
          body: {
            en: "If you believe you've identified a security vulnerability or have concerns about the security of our platform, please contact us directly at info@urimpact.sa so we can look into it promptly.",
            ar: "إذا كنت تعتقد أنك اكتشفت ثغرة أمنية أو لديك مخاوف بخصوص أمان منصتنا، يرجى التواصل معنا مباشرة على info@urimpact.sa حتى نتمكن من النظر في الأمر بسرعة.",
          },
        },
      ]}
    />
  );
}
