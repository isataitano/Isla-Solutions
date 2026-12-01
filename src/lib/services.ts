import type { IconName } from "@/components/Icon";

export type Service = {
  slug: string;
  title: string;
  icon: IconName;
  summary: string;
  description: string;
  includes: string[];
};

export const services: Service[] = [
  {
    slug: "practice-management",
    title: "Healthcare Practice Management",
    icon: "compass",
    summary:
      "Day-to-day business operations handled with structure and care, so your practice runs smoothly behind the scenes.",
    description:
      "We serve as the administrative backbone of your practice. From operational oversight to vendor coordination, we bring order and consistency to the non-clinical side of your business — while every clinical decision remains entirely yours.",
    includes: [
      "Operational oversight and administrative coordination",
      "Front-office structure, roles, and staffing support",
      "Vendor, technology, and systems coordination",
      "Reporting rhythms that keep you informed",
    ],
  },
  {
    slug: "workers-compensation",
    title: "Workers' Compensation Administration",
    icon: "shield",
    summary:
      "Structured administrative support for providers who treat injured workers and work within workers' compensation systems.",
    description:
      "Workers' compensation brings its own documentation expectations, timelines, and stakeholders. We help your practice build dependable administrative processes so cases move forward with fewer delays and less friction.",
    includes: [
      "Administrative case coordination and tracking",
      "Communication workflows with adjusters and referral sources",
      "Documentation submission and deadline management",
      "Process design for workers' compensation referrals",
    ],
  },
  {
    slug: "credentialing-mpn",
    title: "Provider Credentialing & MPN Enrollment",
    icon: "badge",
    summary:
      "Organized, thorough credentialing and Medical Provider Network enrollment support.",
    description:
      "Credentialing is detailed, time-sensitive work. We help assemble, submit, and follow up on applications for payer panels and Medical Provider Networks (MPNs), and help you keep credentials current over time.",
    includes: [
      "Application preparation and submission support",
      "Medical Provider Network (MPN) enrollment coordination",
      "Status follow-up and correspondence management",
      "Re-credentialing and expiration tracking",
    ],
  },
  {
    slug: "scheduling-intake",
    title: "Patient Scheduling & Intake Coordination",
    icon: "calendar",
    summary:
      "A calm, consistent first experience for every new patient — supported by clear scheduling processes.",
    description:
      "We help design and coordinate scheduling and intake processes that are organized, responsive, and respectful of patients' time. Patient information is handled only within your practice's secure, approved systems.",
    includes: [
      "Scheduling process design and coordination",
      "New-patient intake workflow development",
      "Referral intake and routing procedures",
      "Calendar management standards for your team",
    ],
  },
  {
    slug: "authorization-management",
    title: "Authorization Management",
    icon: "check",
    summary:
      "Timely, well-documented authorization requests and follow-up that help protect continuity of care.",
    description:
      "Authorization delays can stall treatment and strain your schedule. We help establish authorization tracking and follow-up practices so requests are submitted, monitored, and documented consistently.",
    includes: [
      "Authorization request coordination",
      "Tracking systems for pending and approved authorizations",
      "Follow-up on outstanding requests",
      "Renewal and expiration reminders",
    ],
  },
  {
    slug: "workflow-development",
    title: "Administrative Workflow Development",
    icon: "flow",
    summary:
      "Documented, repeatable processes that make your practice easier to run — and easier to grow.",
    description:
      "Thoughtful workflows reduce errors, shorten onboarding, and free your time. We map how work moves through your practice today, then design clear, documented procedures for how it should move going forward.",
    includes: [
      "Current-state process review",
      "Standard operating procedures (SOPs)",
      "Task ownership, checklists, and handoffs",
      "Staff onboarding and training materials",
    ],
  },
  {
    slug: "practice-establishment-growth",
    title: "Practice Establishment & Business Growth",
    icon: "sprout",
    summary:
      "Guidance and operational support from your first business decisions through sustainable expansion.",
    description:
      "Whether you are opening your doors or planning your next stage, we help you build the operational foundation for a practice that can grow without losing what makes it yours.",
    includes: [
      "Launch planning and operational setup",
      "Coordination with your attorney, CPA, and other advisors",
      "Growth planning and capacity strategy",
      "Support for adding providers and locations",
    ],
  },
  {
    slug: "compliance-support",
    title: "Operational Compliance Support",
    icon: "scale",
    summary:
      "Administrative practices that support your compliance obligations and keep your operations audit-ready.",
    description:
      "We help you organize policies, documentation, and recurring administrative tasks that support your regulatory obligations. We work alongside — never in place of — your legal and compliance counsel.",
    includes: [
      "Administrative policy and procedure organization",
      "Compliance calendars and recurring task tracking",
      "Document retention and organization practices",
      "Readiness support for reviews and audits",
    ],
  },
];
