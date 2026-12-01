import Link from "next/link";
import { mainNav, siteConfig } from "@/config/site";
import { services } from "@/lib/services";
import Logo from "./Logo";
import Icon from "./Icon";

export default function Footer() {
  const { contact, social } = siteConfig;
  const year = new Date().getFullYear();
  const hasContact = contact.email || contact.phone || contact.address || contact.hours;

  return (
    <footer className="border-t border-forest-900/[0.08] bg-ivory-200">
      <div className="shell grid gap-14 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Logo className="h-32 w-auto sm:h-36" sizes="216px" />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-ink/70">
            Administrative and business management services for psychologists, mental health professionals, and
            independent healthcare providers.
          </p>
          <Link
            href="/contact#schedule"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium tracking-wide text-forest-900 underline decoration-gold-500 decoration-1 underline-offset-[6px] transition-colors hover:text-forest-600"
          >
            Schedule a consultation <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="font-sans text-xs font-medium uppercase tracking-eyebrow text-gold-700">Explore</h2>
          <ul className="mt-5 space-y-3">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[0.95rem] text-ink/75 transition-colors hover:text-forest-900">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-xs font-medium uppercase tracking-eyebrow text-gold-700">Services</h2>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services#${s.slug}`}
                  className="text-[0.95rem] text-ink/75 transition-colors hover:text-forest-900"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-xs font-medium uppercase tracking-eyebrow text-gold-700">Contact</h2>
          {hasContact ? (
            <ul className="mt-5 space-y-4 text-[0.95rem] text-ink/75">
              {contact.email && (
                <li className="flex gap-3">
                  <Icon name="mail" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <a href={`mailto:${contact.email}`} className="hover:text-forest-900">
                    {contact.email}
                  </a>
                </li>
              )}
              {contact.phone && (
                <li className="flex gap-3">
                  <Icon name="phone" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className="hover:text-forest-900">
                    {contact.phone}
                  </a>
                </li>
              )}
              {contact.address && (
                <li className="flex gap-3">
                  <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <span>{contact.address}</span>
                </li>
              )}
              {contact.hours && (
                <li className="flex gap-3">
                  <Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <span>{contact.hours}</span>
                </li>
              )}
            </ul>
          ) : (
            <p className="mt-5 text-[0.95rem] text-ink/75">
              <Link href="/contact" className="underline decoration-gold-500 underline-offset-4 hover:text-forest-900">
                Send us an inquiry
              </Link>{" "}
              and our team will be in touch.
            </p>
          )}
          {social.linkedin && (
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-sm text-ink/75 underline decoration-gold-500 underline-offset-4 hover:text-forest-900"
            >
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>

      <div className="bg-forest-900 text-ivory/70">
        <div className="shell flex flex-col gap-4 py-7 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-ivory">
              Privacy Policy
            </Link>
            <span className="text-ivory/65">
              Administrative services only — not medical, legal, or tax advice.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
