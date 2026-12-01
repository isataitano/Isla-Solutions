import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ButtonLink from "@/components/ButtonLink";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Healthcare practice management, workers' compensation administration, provider credentialing and MPN enrollment, scheduling and intake coordination, authorization management, workflow development, and compliance support.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Management services, thoughtfully delivered."
        intro={
          <p>
            Choose the support your practice needs today — from a single focused service to a comprehensive
            management partnership. Every engagement is tailored to your practice, your patients, and your goals.
          </p>
        }
      >
        <ButtonLink href="/contact#schedule" arrow>
          Schedule a Consultation
        </ButtonLink>
      </PageHero>

      {/* Quick links */}
      <nav aria-label="Services on this page" className="border-b border-forest-900/[0.06] bg-white">
        <div className="shell py-6">
          <ul className="flex flex-wrap gap-2.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`#${s.slug}`}
                  className="inline-flex rounded-full border border-forest-900/10 px-4 py-2 text-sm text-ink/75 transition-colors hover:border-gold-500 hover:text-forest-900"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="bg-white">
        {services.map((s, i) => (
          <section
            key={s.slug}
            id={s.slug}
            aria-labelledby={`${s.slug}-title`}
            className={`py-20 sm:py-24 ${i % 2 ? "bg-ivory" : "bg-white"}`}
          >
            <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest-900 text-gold-300">
                    <Icon name={s.icon} className="h-7 w-7" />
                  </span>
                  <span className="font-serif text-2xl text-gold-600" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h2 id={`${s.slug}-title`} className="h2 mt-8">
                  {s.title}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-ink/75">{s.summary}</p>
              </Reveal>
              <Reveal delay={120} className="lg:col-span-7">
                <p className="text-lg leading-relaxed text-ink/80">{s.description}</p>
                <h3 className="mt-10 font-sans text-xs font-medium uppercase tracking-eyebrow text-gold-700">
                  What this includes
                </h3>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {s.includes.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 rounded-xl border border-forest-900/[0.07] bg-white/80 p-5 text-[0.95rem] leading-relaxed text-ink/80"
                    >
                      <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-olive-500" />
                      {item}
                    </li>
                  ))}
                </ul>
                {s.slug === "workers-compensation" && (
                  <Link
                    href="/workers-compensation"
                    className="mt-8 inline-flex items-center gap-2 font-medium text-forest-900 underline decoration-gold-500 underline-offset-[6px]"
                  >
                    Explore workers&apos; compensation services <Icon name="arrow" className="h-4 w-4" />
                  </Link>
                )}
                {s.slug === "practice-establishment-growth" && (
                  <Link
                    href="/practice-launch-growth"
                    className="mt-8 inline-flex items-center gap-2 font-medium text-forest-900 underline decoration-gold-500 underline-offset-[6px]"
                  >
                    Explore practice launch &amp; growth <Icon name="arrow" className="h-4 w-4" />
                  </Link>
                )}
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      <CtaBand
        title="Not sure where to start?"
        text="Many practices begin with a single area of need. Schedule a consultation and we'll help you identify the right place to begin."
      />
    </>
  );
}
