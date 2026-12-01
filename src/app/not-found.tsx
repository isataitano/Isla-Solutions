import ButtonLink from "@/components/ButtonLink";
import { Frond } from "@/components/BotanicalArt";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-ivory">
      <Frond className="pointer-events-none absolute -right-10 top-0 h-full w-auto text-olive-500/10" />
      <div className="shell relative flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p className="eyebrow">Page not found</p>
        <span className="gold-rule mt-5" aria-hidden />
        <h1 className="display mt-7 max-w-2xl">We couldn&apos;t find that page.</h1>
        <p className="lead mt-6 max-w-xl">The page you&apos;re looking for may have moved or no longer exists.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/" arrow>
            Return home
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
