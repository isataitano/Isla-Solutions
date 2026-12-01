import Link from "next/link";
import ButtonLink from "@/components/ButtonLink";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { ArtPanel, Waves } from "@/components/BotanicalArt";
import { services } from "@/lib/services";

export const metadata = {
  alternates: { canonical: "/" },
};

const audiences = [
  {
    title: "Psychologists",
    text: "Solo and group practices seeking dependable administrative structure around their clinical work.",
  },
  {
    title: "Mental health professionals",
    text: "Therapists and counselors who want the business side of practice handled with the same care they give clients.",
  },
  {
    title: "Independent healthcare providers",
    text: "Providers building or running their own practice, including those serving workers' compensation patients.",
  },
  {
    title: "Practice owners",
    text: "Owners and administrators ready to formalize operations, add providers, or plan the next stage of growth.",
  },
];

const approach = [
  {
    step: "01",
    title: "Discover",
    text: "We start by listening — learning how your practice operates today, what's working, and where friction lives.",
  },
  {
    step: "02",
    title: "Design",
    text: "We outline clear processes, responsibilities, and priorities tailored to your practice and your goals.",
  },
  {
    step: "03",
    title: "Implement",
    text: "We put the plan into motion alongside you and your team, with documentation you can rely on.",
  },
  {
    step: "04",
    title: "Support",
    text: "We stay engaged, refining workflows as your practice evolves and your needs change.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-ivory">
        <div className="grain absolute inset-0 opacity-60" aria-hidden />
        <div className="shell relative grid items-center gap-14 pb-20 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-28 lg:pt-20">
          <div className="lg:col-span-7 motion-safe:animate-fade-up">
            <p className="eyebrow">Management Services Organization</p>
            <span className="gold-rule mt-5" aria-hidden />
            <h1 className="display mt-7">
              The business foundation behind <em className="font-normal italic text-olive-600">thriving</em>{" "}
              independent practices.
            </h1>
            <p className="lead mt-8 max-w-xl">
              Isla Solutions provides practice management, workers&apos; compensation administration, and growth
              support for psychologists, mental health professionals, and independent healthcare providers — so you
              can focus on care while we handle the business of practice.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/contact#schedule" arrow>
                Schedule a Consultation
              </ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                Explore Our Services
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p
              className="flex flex-wrap gap-x-4 border-l border-gold-500/60 pl-6 font-serif text-3xl italic leading-tight sm:text-4xl lg:flex-col lg:gap-y-3 lg:pl-10 lg:text-6xl"
            >
              <span className="text-forest-900">Structure.</span>
              <span className="text-forest-900/70">Clarity.</span>
              <span className="text-gold-600">Growth.</span>
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Positioning statement ---------- */}
      <section className="section bg-white">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Our role</p>
            <span className="gold-rule mt-5" aria-hidden />
            <h2 className="h2 mt-6">You focus on care. We focus on everything that supports it.</h2>
          </Reveal>
          <Reveal delay={120} className="space-y-6 text-lg leading-relaxed text-ink/75 lg:col-span-6 lg:col-start-7">
            <p>
              Running an independent practice means wearing many hats — credentialing, scheduling, authorizations,
              compliance, and the countless operational details in between. Each one takes time away from the work
              that matters most.
            </p>
            <p>
              As a Management Services Organization, Isla Solutions takes on the administrative and business
              operations of your practice. We bring structure, consistency, and calm to the non-clinical side, while
              you retain full authority over every clinical decision.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-base font-medium text-forest-900 underline decoration-gold-500 underline-offset-[6px] hover:text-forest-600"
            >
              Learn about our approach <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="section bg-ivory">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title="Comprehensive support for the business of practice."
              intro="Engage us for a single service or a complete management partnership. Every engagement is shaped around your practice."
            />
          </Reveal>
          <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 4) * 80}>
                <Link
                  href={`/services#${s.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-forest-900/[0.07] bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-lift"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-900/[0.04] text-forest-800 transition-colors duration-500 group-hover:bg-forest-900 group-hover:text-gold-300">
                    <Icon name={s.icon} />
                  </span>
                  <h3 className="mt-6 font-serif text-[1.45rem] leading-snug">{s.title}</h3>
                  <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink/70">{s.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-forest-900">
                    Learn more
                    <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Feature: Workers' comp ---------- */}
      <section className="section bg-white">
        <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <ArtPanel className="aspect-[4/3.4] w-full">
              <div className="flex h-full flex-col justify-end p-10 sm:p-12">
                <p className="eyebrow-light">Specialized focus</p>
                <p className="mt-4 max-w-sm font-serif text-3xl leading-tight text-ivory sm:text-4xl">
                  Workers&apos; compensation, organized.
                </p>
              </div>
            </ArtPanel>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading
              eyebrow="Workers' Compensation"
              title="Dedicated administrative support for workers' compensation care."
              intro="Workers' compensation involves distinct documentation, authorization, and network requirements. We help providers navigate these administrative demands with clear processes — from Medical Provider Network enrollment to authorization tracking."
            />
            <ul className="mt-8 space-y-3 text-ink/80">
              {[
                "Provider credentialing and MPN enrollment",
                "Authorization coordination and tracking",
                "Referral intake and case coordination workflows",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <ButtonLink href="/workers-compensation" variant="secondary" arrow>
                Workers&apos; Compensation Services
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Feature: Launch & growth ---------- */}
      <section className="section bg-ivory">
        <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="lg:order-2">
            <ArtPanel variant="ivory" className="aspect-[4/3.4] w-full border border-gold-500/20">
              <div className="flex h-full flex-col justify-end p-10 sm:p-12">
                <p className="eyebrow">From first step to next stage</p>
                <p className="mt-4 max-w-sm font-serif text-3xl leading-tight text-forest-900 sm:text-4xl">
                  Build a practice designed to grow.
                </p>
              </div>
            </ArtPanel>
          </Reveal>
          <Reveal delay={120} className="lg:order-1">
            <SectionHeading
              eyebrow="Practice Launch & Growth"
              title="Open with confidence. Grow with intention."
              intro="Whether you're preparing to open your first practice or ready to expand, we help you put the operational foundation in place — and build on it thoughtfully."
            />
            <div className="mt-10">
              <ButtonLink href="/practice-launch-growth" variant="secondary" arrow>
                Practice Launch & Growth
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Who we serve ---------- */}
      <section className="section bg-white">
        <div className="shell">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Who we serve"
              title="Built for the professionals who build practices."
            />
          </Reveal>
          <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-forest-900/[0.07] bg-forest-900/[0.07] sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 80} className="bg-white p-8">
                <Icon name="user" className="h-6 w-6 text-gold-600" />
                <h3 className="mt-5 font-serif text-2xl">{a.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">{a.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Approach ---------- */}
      <section className="section relative overflow-hidden bg-forest-900">
        <Waves className="pointer-events-none absolute bottom-0 right-0 h-24 w-2/3 opacity-40" />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full border border-gold-400/20"
        />
        <div className="shell relative">
          <Reveal>
            <SectionHeading
              light
              eyebrow="How we work"
              title="A thoughtful, structured partnership."
              intro="Every engagement follows a clear path — so you always know what's happening, why, and what comes next."
            />
          </Reveal>
          <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.step} delay={i * 100} className="border-t border-gold-400/30 pt-8">
                <span className="font-serif text-4xl text-gold-400">{a.step}</span>
                <h3 className="mt-4 font-serif text-2xl text-ivory">{a.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ivory/70">{a.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
