import ButtonLink from "./ButtonLink";
import { Frond, Waves } from "./BotanicalArt";
import Reveal from "./Reveal";

export default function CtaBand({
  title = "Let's build the foundation your practice deserves.",
  text = "Schedule a complimentary consultation to talk through where your practice is today and where you would like it to go.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-ivory py-20 sm:py-24">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-forest-900 px-8 py-16 sm:px-14 sm:py-20 lg:px-20">
            <div aria-hidden className="absolute -right-28 -top-28 h-96 w-96 rounded-full border border-gold-400/25" />
            <div aria-hidden className="absolute -right-12 -top-12 h-60 w-60 rounded-full border border-gold-400/15" />
            <Frond className="pointer-events-none absolute -bottom-10 right-10 hidden h-[120%] w-auto text-olive-400/25 md:block" />
            <Waves className="pointer-events-none absolute bottom-6 left-0 h-12 w-2/3 opacity-50" />
            <div className="relative max-w-2xl">
              <p className="eyebrow-light">Begin the conversation</p>
              <h2 className="h2 mt-5 text-ivory">{title}</h2>
              <p className="mt-6 text-lg leading-relaxed text-ivory/75">{text}</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <ButtonLink href="/contact#schedule" variant="light" arrow>
                  Schedule a Consultation
                </ButtonLink>
                <ButtonLink href="/contact#inquiry" variant="ghost">
                  Send an Inquiry
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
