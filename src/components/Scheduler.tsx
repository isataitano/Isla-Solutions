import { siteConfig } from "@/config/site";
import ButtonLink from "./ButtonLink";
import Icon from "./Icon";

/** Builds the embed address for the booking page, with brand colors for Calendly. */
function embedUrl(raw: string): string | null {
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:") return null;
    if (url.hostname.endsWith("calendly.com")) {
      url.searchParams.set("hide_gdpr_banner", "1");
      url.searchParams.set("background_color", "fdfcf9");
      url.searchParams.set("text_color", "1e2620");
      url.searchParams.set("primary_color", "0f1e12");
    }
    return url.toString();
  } catch {
    return null;
  }
}

export default function Scheduler() {
  const src = siteConfig.schedulingUrl ? embedUrl(siteConfig.schedulingUrl) : null;

  if (!src) {
    return (
      <div className="card flex flex-col items-start gap-5 p-10">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-100 text-gold-700">
          <Icon name="calendar" className="h-6 w-6" />
        </span>
        <h3 className="font-serif text-3xl">Online scheduling is coming soon.</h3>
        <p className="text-ink/75">
          In the meantime, send us a business inquiry and we&apos;ll reply to arrange a time that works for you.
        </p>
        <ButtonLink href="#inquiry" variant="secondary" arrow>
          Send an inquiry
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-forest-900/[0.07] bg-white shadow-soft">
      <iframe
        src={src}
        title="Schedule a consultation with Isla Solutions"
        loading="lazy"
        className="h-[720px] w-full"
        referrerPolicy="strict-origin-when-cross-origin"
      />
      <p className="border-t border-forest-900/[0.07] px-6 py-4 text-sm text-ink/65">
        Trouble viewing the calendar?{" "}
        <a
          href={siteConfig.schedulingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-forest-900 underline decoration-gold-500 underline-offset-4"
        >
          Open the scheduling page in a new tab
        </a>
        .
      </p>
    </div>
  );
}
