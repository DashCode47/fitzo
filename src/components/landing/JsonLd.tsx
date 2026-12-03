import Script from "next/script";
import { FAQS, PLANS } from "@/lib/site";

export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://fitzo.one/#organization",
        name: "Fitzo",
        url: "https://fitzo.one",
        logo: "https://fitzo.one/icon.png",
        description:
          "Software gamificado de gestión para gimnasios con check-in por geofencing, rankings, planes nutricionales y retención de miembros.",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+593-97-872-4619",
          contactType: "sales",
          areaServed: "EC",
          availableLanguage: ["Spanish"],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://fitzo.one/#website",
        url: "https://fitzo.one",
        name: "Fitzo",
        publisher: { "@id": "https://fitzo.one/#organization" },
        inLanguage: "es-EC",
      },
      {
        "@type": "SoftwareApplication",
        name: "Fitzo",
        applicationCategory: "HealthApplication",
        operatingSystem: "iOS, Android",
        description:
          "App gamificada de gestión de gimnasio con rankings, nutrición y seguimiento de asistencia por geolocalización.",
        publisher: { "@id": "https://fitzo.one/#organization" },
        offers: PLANS.map((p) => ({
          "@type": "Offer",
          name: `Plan ${p.name}`,
          price: String(p.price),
          priceCurrency: "USD",
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <Script id="json-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
