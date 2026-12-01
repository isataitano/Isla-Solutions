import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Icon, { type IconName } from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ButtonLink from "@/components/ButtonLink";
import { ArtPanel } from "@/components/BotanicalArt";

export const metadata: Metadata = {
  title: "Workers' Compensation Administration",
  description:
    "Administrative support for providers treating injured workers: credentialing, Medical Provider Network (MPN) enrollment, authorization management, referral intake, and workers' compensation workflow development.",
  alternates: { canonical: "/workers-compensation" },
};

const offerings: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "badge",
    title: "Credentialing & MPN enrollment",
    text: "Support preparing, submitting, and following up on Medical Provider Network applications and related credentialing requirements.",
  },
  {
    icon: "check",
    title: "Authorization management",
    text: "Organized submission, tracking, and follow-up on treatment authorization requests, with clear status visibility.",
  },
  {
    icon: "calendar",
    title: "Referral intake & scheduling",
    text: "Structured processes for receiving workers' compensation referrals and coordinating timely appointments.",
  },
  {
    icon: "flow",
    title: "Case coordination workflows",
    text: "Defined communication paths between your practice, claims administrators, and other stakeholders.",
  },
  {
    icon: "clock",
    title: "Documentation & deadline tracking",
    text: "Systems that help reports and required documentation move out the door on time.",
  },
  {
    icon: "scale",
    title: "Administrative compliance",
    text: "Administrative practices that support the requirements of the workers' compensation systems you work within.",
  },
];

const steps = [
  {
    title: "Assess",
    text: "We review your current workers' compensation volume, processes, network participation, and pain points.",
  },
  {
    title: "Organize",
    text: "We establish credentialing, authorization, and referral workflows tailored to your practice.",
  },
  {
    title: "Coordinate",
    text: "We support day-to-day administrative coordination so cases keep moving.",
  },
  {
    title: "Refine",
    text: "We review what's working and adjust processes as your workers' compensation practice develops.",
  },
];

export default function WorkersCompPage() {
  return (
    <>
      <PageHero
        eyebrow="Workers' Compensation"
        title="Workers' compensation administration, handled with precision."
        intro={
          <p>
            Treating injured workers is meaningful work — and it comes with administrative requirements unlike any
            other part of practice. We help providers manage those demands with structure and consistency.
          </p>
        }
      >
        <ButtonLink href="/contact#schedule" arrow>
          Schedule a Consultation
        </ButtonLink>
        <ButtonLink href="/contact#inquiry" variant="secondary">
          Send an Inquiry
        </ButtonLink>
      </PageHero>

      <section className="section bg-white">
        <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Why it matters"
              title="Fewer delays. Clearer processes. More time for treatment."
            />
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink/75">
              <p>
                Workers&apos; compensation involves multiple parties, network requirements, authorization procedures,
                and strict documentation timelines. Without dependable systems, administrative tasks can slow care
                and consume valuable time.
              </p>
              <p>
                Isla Solutions helps your practice build and maintain the administrative infrastructure that workers&apos;
                compensation care requires — so you can serve injured workers with confidence.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <ArtPanel className="aspect-[4/3.6] w-full">
              <div className="flex h-full flex-col justify-end p-10 sm:p-12">
                <p className="eyebrow-light">For providers serving injured workers</p>
                <p className="mt-4 max-w-sm font-serif text-3xl leading-tight text-ivory sm:text-4xl">
                  Structured support at every administrative step.
                </p>
              </div>
            </ArtPanel>
          </Reveal>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="What we provide"
              title="Workers' compensation services"
              intro="Select the support you need, or combine services into a comprehensive workers' compensation administration program."
            />
          </Reveal>
          <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {offerings.map((o, i) => (
              <Reveal as="li" key={o.title} delay={(i % 3) * 80} className="card bg-white">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-900 text-gold-300">
                  <Icon name={o.icon} />
                </span>
                <h3 className="mt-6 font-serif text-2xl">{o.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">{o.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell">
          <Reveal>
            <SectionHeading align="center" eyebrow="Our process" title="How we support your workers' compensation practice." />
          </Reveal>
          <ol className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 100} className="relative text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold-500/50 font-serif text-xl text-forest-900">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-serif text-2xl">{s.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">{s.text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mx-auto mt-20 max-w-3xl rounded-2xl border border-forest-900/[0.08] bg-ivory p-7 text-sm leading-relaxed text-ink/70">
            <p>
              <strong className="font-semibold text-forest-900">Please note:</strong> Workers&apos; compensation rules,
              network requirements, and forms vary by state and by payer. Isla Solutions provides administrative
              support only and does not provide legal advice or make clinical or claims determinations. Please do not
              send patient or claim information through this website.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Ready to streamline your workers' compensation administration?"
        text="Let's talk about your current workflow and where structured support could make the biggest difference."
      />
    </>
  );
}
