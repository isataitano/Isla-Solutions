import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ButtonLink from "@/components/ButtonLink";
import { ArtPanel } from "@/components/BotanicalArt";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Isla Solutions LLC, a Management Services Organization supporting psychologists, mental health professionals, and independent healthcare providers with practice management and business operations.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "Clarity",
    text: "Clear processes, clear communication, and clear expectations — so you always know where things stand.",
  },
  {
    title: "Integrity",
    text: "We do what we say, handle sensitive matters with discretion, and keep your best interests at the center.",
  },
  {
    title: "Partnership",
    text: "We work alongside you as an extension of your practice, not as a distant vendor.",
  },
  {
    title: "Respect for clinical autonomy",
    text: "Clinical decisions belong to licensed providers. Our role is to support the business — never to direct care.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Isla Solutions"
        title={
          <>
            Steady operations for the practices that <em className="font-normal italic text-olive-600">care</em>{" "}
            for others.
          </>
        }
        intro={
          <p>
            Isla Solutions LLC is a Management Services Organization dedicated to the business and administrative
            needs of psychologists, mental health professionals, and independent healthcare providers.
          </p>
        }
      />

      <section className="section bg-white">
        <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Our purpose" title="Giving providers room to focus on their work." />
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink/75">
              <p>
                Independent practice offers freedom and the ability to care for patients in the way you believe is
                right. It also brings a steady stream of administrative and operational responsibilities that can
                pull time and energy away from clinical work.
              </p>
              <p>
                Isla Solutions exists to carry that weight. We provide the structure, systems, and day-to-day
                administrative support that allow practices to operate with confidence — and to grow on their own
                terms.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <ArtPanel className="aspect-square w-full">
              <div className="flex h-full items-center justify-center p-12 text-center">
                <p className="max-w-xs font-serif text-3xl italic leading-snug text-ivory sm:text-4xl">
                  &ldquo;Structure that supports care.&rdquo;
                </p>
              </div>
            </ArtPanel>
          </Reveal>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow="What is an MSO?" title="A business partner behind the scenes." />
          </Reveal>
          <Reveal delay={120} className="space-y-6 text-lg leading-relaxed text-ink/75 lg:col-span-7">
            <p>
              A Management Services Organization (MSO) provides non-clinical business and administrative services to
              healthcare practices. Rather than each practice building every operational function on its own, an MSO
              brings those capabilities together — from credentialing and scheduling coordination to workflow design
              and compliance support.
            </p>
            <p>
              The practice and its licensed providers remain fully responsible for patient care and all clinical
              decisions. The MSO&apos;s role is to make the business of practice run smoothly, consistently, and
              efficiently.
            </p>
            <div className="rounded-2xl border border-gold-500/30 bg-white p-7 text-base">
              <p className="font-medium text-forest-900">What we don&apos;t do</p>
              <p className="mt-2 text-ink/70">
                Isla Solutions does not provide clinical services, medical advice, legal advice, or tax advice. When
                your practice needs those services, we coordinate with your licensed professionals and advisors.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Our values"
              title="The principles that guide every engagement."
            />
          </Reveal>
          <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 80} className="card">
                <span className="font-serif text-3xl text-gold-500" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-serif text-2xl">{v.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">{v.text}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-16 flex justify-center">
            <ButtonLink href="/services" variant="secondary" arrow>
              View Our Services
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
