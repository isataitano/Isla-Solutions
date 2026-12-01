/**
 * ─────────────────────────────────────────────────────────────
 *  SITE SETTINGS — edit this file to update your contact details.
 *  Leave a value as "" (empty) to hide it from the website.
 * ─────────────────────────────────────────────────────────────
 */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteConfig = {
  legalName: "Isla Solutions LLC",
  shortName: "Isla Solutions",
  tagline: "Management Services Organization",
  description:
    "Isla Solutions LLC is a Management Services Organization (MSO) providing healthcare practice management, workers' compensation administration, credentialing, and practice growth support for psychologists, mental health professionals, and independent healthcare providers.",
  url: resolveSiteUrl(),

  /** Online booking page, set in Vercel as NEXT_PUBLIC_SCHEDULING_URL. */
  schedulingUrl: process.env.NEXT_PUBLIC_SCHEDULING_URL ?? "",

  /** ✏️ Fill these in with your real details (or leave blank to hide). */
  contact: {
    email: "support@islasolutions.org",
    phone: "", // e.g. "(555) 123-4567"
    address: "", // e.g. "123 Main Street, Suite 100, City, ST 00000"
    hours: "", // e.g. "Monday–Friday, 9:00 a.m.–5:00 p.m."
    serviceArea: "", // e.g. "Serving providers throughout California"
  },

  social: {
    linkedin: "", // e.g. "https://www.linkedin.com/company/your-company"
  },

  logo: {
    src: "/brand/isla-solutions-logo.png",
    width: 1536,
    height: 1024,
    alt: "Isla Solutions LLC — Management Service Organization",
  },
};

export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/workers-compensation", label: "Workers' Compensation" },
  { href: "/practice-launch-growth", label: "Practice Launch & Growth" },
  { href: "/contact", label: "Contact" },
] as const;
