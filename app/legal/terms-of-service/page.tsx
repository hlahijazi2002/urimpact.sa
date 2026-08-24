import LegalLayout from "@/components/LegalLayout";

export default function TermsOfServicePage() {
  return (
    <LegalLayout
      badge={{ en: "Legal", ar: "قانوني" }}
      title={{ en: "Terms of Service", ar: "شروط الخدمة" }}
      updated={{
        en: "Last updated: August 2026 — draft, pending legal review",
        ar: "آخر تحديث: أغسطس 2026 — مسودة بانتظار المراجعة القانونية",
      }}
      sections={[
        {
          heading: { en: "Acceptance of Terms", ar: "قبول الشروط" },
          body: {
            en: "By accessing or using the URIMPACT website and platform, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our services.",
            ar: "من خلال الوصول إلى موقع وموقع منصة URIMPACT أو استخدامها، فإنك توافق على الالتزام بشروط الخدمة هذه. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام خدماتنا.",
          },
        },
        {
          heading: { en: "Use of Our Services", ar: "استخدام خدماتنا" },
          body: {
            en: "You agree to use our website and platform only for lawful purposes and in a way that does not infringe the rights of, or restrict or inhibit the use and enjoyment of, our services by any third party.",
            ar: "توافق على استخدام موقعنا ومنصتنا للأغراض القانونية فقط، وبطريقة لا تنتهك حقوق أي طرف ثالث أو تقيّد استخدامه أو استمتاعه بخدماتنا.",
          },
        },
        {
          heading: { en: "Intellectual Property", ar: "الملكية الفكرية" },
          body: {
            en: "All content on this website, including text, graphics, logos, and software, is the property of URIMPACT or its licensors and is protected by applicable intellectual property laws.",
            ar: "جميع المحتويات الموجودة على هذا الموقع، بما في ذلك النصوص والرسومات والشعارات والبرمجيات، هي ملك لشركة URIMPACT أو الجهات المرخصة لها، وهي محمية بموجب قوانين الملكية الفكرية المعمول بها.",
          },
        },
        {
          heading: { en: "Limitation of Liability", ar: "حدود المسؤولية" },
          body: {
            en: 'URIMPACT provides its website and services on an "as is" basis. To the fullest extent permitted by law, we are not liable for any indirect, incidental, or consequential damages arising from your use of our services.',
            ar: "تقدم URIMPACT موقعها وخدماتها كما هي. إلى أقصى حد يسمح به القانون، لا تتحمل الشركة مسؤولية أي أضرار غير مباشرة أو عرضية أو تبعية ناتجة عن استخدامك لخدماتنا.",
          },
        },
        {
          heading: { en: "Changes to These Terms", ar: "تعديل هذه الشروط" },
          body: {
            en: "We may update these Terms of Service from time to time. Continued use of our website after changes are posted constitutes acceptance of the updated terms.",
            ar: "قد نقوم بتحديث شروط الخدمة هذه من وقت لآخر. استمرار استخدامك لموقعنا بعد نشر أي تعديلات يُعد موافقة منك على الشروط المحدّثة.",
          },
        },
        {
          heading: { en: "Contact Us", ar: "تواصل معنا" },
          body: {
            en: "If you have questions about these Terms of Service, please contact us at info@urimpact.sa.",
            ar: "إذا كان لديك أي أسئلة حول شروط الخدمة هذه، يرجى التواصل معنا على info@urimpact.sa.",
          },
        },
      ]}
    />
  );
}
