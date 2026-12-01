import { Frond, Waves } from "./BotanicalArt";

export default function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-forest-900/[0.06] bg-ivory">
      <div className="grain absolute inset-0 opacity-60" aria-hidden />
      <Frond className="pointer-events-none absolute -right-6 top-6 hidden h-[115%] w-auto text-olive-500/[0.12] md:block" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 hidden h-[34rem] w-[34rem] rounded-full border border-gold-500/25 md:block"
      />
      <div className="shell relative pb-20 pt-16 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
        <div className="max-w-3xl motion-safe:animate-fade-up">
          <p className="eyebrow">{eyebrow}</p>
          <span className="gold-rule mt-5" aria-hidden />
          <h1 className="display mt-7">{title}</h1>
          {intro && <div className="lead mt-7 max-w-2xl">{intro}</div>}
          {children && <div className="mt-10 flex flex-wrap gap-4">{children}</div>}
        </div>
      </div>
      <Waves className="pointer-events-none absolute -bottom-1 left-0 h-10 w-1/2 opacity-60" />
    </section>
  );
}
