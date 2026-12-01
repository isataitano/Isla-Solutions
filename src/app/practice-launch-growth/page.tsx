import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ButtonLink from "@/components/ButtonLink";

export const metadata: Metadata = {
  title: "Practice Launch & Growth",
  description:
    "Operational support for psychologists and healthcare providers opening a new practice or growing an established one — launch planning, credentialing, systems, workflows, and growth strategy.",
  alternates: { canonical: "/practice-launch-growth" },
};

const stages = [
  {
    label: "Stage one",
    title: "Establish",
    text: "Lay the groundwork for a well-organized practice from day one.",
    items: [
      "Launch planning and timeline",
      "Coordination with your attorney, CPA, and advisors on formation steps",
      "Selection and setup support for practice systems",
      "Initial payer and network credentialing",
    ],
  },
  {
    label: "Stage two",
    title: "Build",
    text: "Put dependable operations in place so the practice runs consistently.",
    items: [
      "Scheduling and intake workflows",
      "Authorization and documentation processes",
      "Standard operating procedures",
      "Administrative staffing structure",
    ],
  },
  {
    label: "Stage three",
    title: "Grow",
    text: "Expand thoughtfully, without losing the quality that defines your practice.",
    items: [
      "Capacity and growth planning",
      "Adding service lines such as workers' compensation",
      "Onboarding additional providers",
      "Operational reporting and review",
    ],
  },
  {
    label: "Stage four",
    title: "Scale",
    text: "Prepare the business for its next chapter — new providers, locations, or partnerships.",
    items: [
      "Multi-provider and multi-location operations",
      "Process standardization across teams",
      "Ongoing compliance and credential maintenance",
      "Long-term operational planning",
    ],
  },
];

const considerations = [
  "Which payers and networks fit the practice you want to build",
  "How patients will find, schedule with, and begin care at your practice",
  "Which systems you'll rely on for scheduling, documentation, and communication",
  "Which administrative tasks you'll keep — and which you'll hand off",
  "What growth looks like for you in one, three, and five years",
];

export default function PracticeLaunchGrowthPage() {
  return (
    <>
      <PageHero
        eyebrow="Practice Launch & Growth"
        title={
          <>
            From vision to a practice that <em className="font-normal italic text-olive-600">endures</em>.
          </>
        }
        intro={
          <p>
            Opening or expanding a practice involves hundreds of business decisions. We help you make them with
            clarity — and build the operational foundation for sustainable growth.
          </p>
        }
      >
        <ButtonLink href="/contact#schedule" arrow>
          Schedule a Consultation
        </ButtonLink>
      </PageHero>

      <section className="section bg-white">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="A path for every stage"
              title="Support that meets you where you are."
              intro="Whether you're planning your first practice or preparing to add providers, our services adapt to your stage of growth."
            />
          </Reveal>
          <ol className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {stages.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                delay={i * 90}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-forest-900/[0.07] bg-ivory p-8 transition-shadow duration-500 hover:shadow-lift"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-gold-500 to-gold-300 transition-transform duration-700 group-hover:scale-x-100"
                />
                <p className="eyebrow">{s.label}</p>
                <h3 className="mt-4 font-serif text-4xl">{s.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">{s.text}</p>
                <ul className="mt-6 space-y-3 border-t border-forest-900/[0.08] pt-6">
                  {s.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink/80">
                      <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-olive-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-forest-900">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading light eyebrow="Questions worth asking" title="Planning your practice with intention." />
            <p className="mt-6 text-lg leading-relaxed text-ivory/75">
              Our consultations often begin with a few foundational questions. Thinking through them early can save
              significant time and cost later.
            </p>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <ul className="divide-y divide-ivory/10 border-y border-ivory/10">
              {considerations.map((c, i) => (
                <li key={c} className="flex gap-6 py-6 text-lg text-ivory/90">
                  <span className="font-serif text-2xl text-gold-400" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="shell">
          <p className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-ink/60">
            Isla Solutions provides administrative and operational support. We do not provide legal, tax, or
            financial advice; we coordinate with your attorney, accountant, and other licensed advisors on those
            matters.
          </p>
        </div>
      </section>

      <CtaBand
        title="Let's map out your next step."
        text="Whether you're opening your doors or planning your next stage, a consultation is the best place to start."
      />
    </>
  );
}
