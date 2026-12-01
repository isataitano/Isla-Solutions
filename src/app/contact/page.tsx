import type { Metadata } from "next";
import InquiryForm from "@/components/InquiryForm";
import Scheduler from "@/components/Scheduler";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Isla Solutions LLC to discuss practice management, workers' compensation administration, credentialing, or practice growth. Send a business inquiry or schedule a consultation.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { contact } = siteConfig;
  const details = [
    contact.email && { icon: "mail" as const, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    contact.phone && {
      icon: "phone" as const,
      label: "Phone",
      value: contact.phone,
      href: `tel:${contact.phone.replace(/[^\d+]/g, "")}`,
    },
    contact.address && { icon: "pin" as const, label: "Office", value: contact.address },
    contact.hours && { icon: "clock" as const, label: "Hours", value: contact.hours },
    contact.serviceArea && { icon: "compass" as const, label: "Service area", value: contact.serviceArea },
  ].filter(Boolean) as { icon: "mail" | "phone" | "pin" | "clock" | "compass"; label: string; value: string; href?: string }[];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's start a conversation."
        intro={
          <p>
            Share a few details about your practice, or choose a time for a consultation. We&apos;ll listen first,
            then help you identify the right next step.
          </p>
        }
      />

      <section id="inquiry" className="section bg-white" aria-label="Business inquiry">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <InquiryForm />
          </Reveal>
          <Reveal delay={120} className="space-y-10 lg:col-span-5">
            <div>
              <p className="eyebrow">What to expect</p>
              <span className="gold-rule mt-5" aria-hidden />
              <ol className="mt-8 space-y-7">
                {[
                  ["Share your needs", "Tell us about your practice and the support you're looking for."],
                  ["We follow up", "A member of our team reviews your inquiry and replies by email."],
                  ["Consultation", "We meet to understand your goals and outline how we can help."],
                ].map(([t, d], i) => (
                  <li key={t} className="flex gap-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-500/50 font-serif text-lg text-forest-900">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl">{t}</h3>
                      <p className="mt-1 text-[0.95rem] leading-relaxed text-ink/70">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {details.length > 0 && (
              <div className="rounded-2xl border border-forest-900/[0.07] bg-ivory p-8">
                <h2 className="font-serif text-2xl">Contact details</h2>
                <ul className="mt-6 space-y-5">
                  {details.map((d) => (
                    <li key={d.label} className="flex gap-4">
                      <Icon name={d.icon} className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                      <div>
                        <p className="text-xs font-medium uppercase tracking-eyebrow text-ink/55">{d.label}</p>
                        {d.href ? (
                          <a href={d.href} className="mt-1 block text-forest-900 hover:underline">
                            {d.value}
                          </a>
                        ) : (
                          <p className="mt-1 text-forest-900">{d.value}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-2xl bg-forest-900 p-8 text-ivory">
              <div className="flex items-center gap-3">
                <Icon name="lock" className="h-5 w-5 text-gold-300" />
                <h2 className="font-serif text-2xl text-ivory">Your privacy</h2>
              </div>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ivory/75">
                This website is for business inquiries only. We never ask for — and ask that you never send —
                patient information or protected health information through this site.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="schedule" className="section bg-ivory" aria-labelledby="schedule-heading">
        <div className="shell">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Schedule a consultation</p>
            <span className="gold-rule mt-5" aria-hidden />
            <h2 id="schedule-heading" className="h2 mt-6">
              Choose a time that works for you.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/75">
              Select a convenient time for an introductory consultation. When booking, please share only business
              contact details — no patient information.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-12">
            <Scheduler />
          </Reveal>
        </div>
      </section>
    </>
  );
}
