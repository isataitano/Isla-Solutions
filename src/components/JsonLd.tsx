import { siteConfig } from "@/config/site";
import { services } from "@/lib/services";

/** Structured data that helps search engines understand the business. */
export default function JsonLd() {
  const { contact, social } = siteConfig;
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.legalName,
    alternateName: siteConfig.shortName,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.logo.src}`,
    image: `${siteConfig.url}${siteConfig.logo.src}`,
    knowsAbout: services.map((s) => s.title),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Management services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.summary },
      })),
    },
  };
  if (contact.email) data.email = contact.email;
  if (contact.phone) data.telephone = contact.phone;
  if (contact.address) data.address = contact.address;
  if (contact.serviceArea) data.areaServed = contact.serviceArea;
  if (social.linkedin) data.sameAs = [social.linkedin];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
