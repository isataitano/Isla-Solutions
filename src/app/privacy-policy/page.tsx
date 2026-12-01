import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Isla Solutions LLC collects, uses, and protects information submitted through this website.",
  alternates: { canonical: "/privacy-policy" },
};

// ✏️ Update this date whenever you change the policy.
const LAST_UPDATED = "December 1, 2026";

export default function PrivacyPolicyPage() {
  const { contact, legalName } = siteConfig;
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" intro={<p>Last updated: {LAST_UPDATED}</p>} />

      <section className="section bg-white">
        <div className="shell">
          <article className="mx-auto max-w-prose space-y-10 text-[1.05rem] leading-relaxed text-ink/80 [&_h2]:mb-4 [&_h2]:font-serif [&_h2]:text-3xl [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
            <section>
              <p>
                {legalName} (&ldquo;Isla Solutions,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;)
                respects your privacy. This Privacy Policy explains what information we collect through this website,
                how we use it, and the choices available to you.
              </p>
            </section>

            <section>
              <h2>This website does not collect patient information</h2>
              <p>
                This website is intended solely for business inquiries from healthcare providers, practice owners, and
                other professionals. We do not request, and you should not submit, any patient information or
                protected health information (PHI) — including patient names, dates of birth, diagnoses, treatment
                details, insurance or claim numbers, or medical records. If PHI is submitted to us through this
                website despite this notice, we will make reasonable efforts to delete it.
              </p>
            </section>

            <section>
              <h2>Information we collect</h2>
              <p>When you submit our business inquiry form, we collect the information you choose to provide:</p>
              <ul>
                <li>Your name and email address</li>
                <li>Your phone number (optional)</li>
                <li>Your practice or organization name (optional)</li>
                <li>Your professional role and practice stage (optional)</li>
                <li>The service you are interested in and the message you write</li>
              </ul>
              <p className="mt-4">
                When you visit the site, our hosting provider may automatically process limited technical information
                such as your IP address, browser type, and pages requested, in order to deliver and secure the
                website.
              </p>
            </section>

            <section>
              <h2>How we use information</h2>
              <ul>
                <li>To respond to your inquiry and communicate with you about our services</li>
                <li>To schedule and prepare for consultations you request</li>
                <li>To operate, maintain, and protect the security of this website</li>
                <li>To comply with legal obligations</li>
              </ul>
              <p className="mt-4">We do not sell your personal information, and we do not use it for third-party advertising.</p>
            </section>

            <section>
              <h2>Service providers</h2>
              <p>We use trusted third-party providers to operate this website, including:</p>
              <ul>
                <li>
                  <strong className="font-medium text-forest-900">Website hosting</strong> (Vercel), which delivers the
                  site and processes technical request data.
                </li>
                <li>
                  <strong className="font-medium text-forest-900">Email delivery</strong> (Resend), which transmits
                  inquiry form submissions to our team by email.
                </li>
                <li>
                  <strong className="font-medium text-forest-900">Online scheduling</strong>, if you book a
                  consultation using the embedded calendar. Information you enter into the scheduling tool is
                  collected by that provider and governed by its own privacy policy.
                </li>
              </ul>
              <p className="mt-4">
                These providers process information on our behalf and only as needed to provide their services.
              </p>
            </section>

            <section>
              <h2>Cookies</h2>
              <p>
                This website does not use advertising or analytics cookies. The embedded scheduling tool, if you use
                it, may set its own cookies necessary for booking to function.
              </p>
            </section>

            <section>
              <h2>Data security and retention</h2>
              <p>
                Information submitted through this website is transmitted over an encrypted (HTTPS) connection. The
                website itself does not store form submissions in a database; inquiries are delivered to our business
                email. We retain inquiry correspondence only as long as reasonably necessary for the purposes
                described above or as required by law. No method of transmission or storage is completely secure, but
                we take reasonable measures to protect the information you share with us.
              </p>
            </section>

            <section>
              <h2>Your choices and rights</h2>
              <p>
                You may request access to, correction of, or deletion of the personal information you have submitted
                to us. Depending on where you live, you may have additional rights under applicable privacy laws. To
                make a request, please contact us using the details below.
              </p>
            </section>

            <section>
              <h2>Children&apos;s privacy</h2>
              <p>
                This website is intended for business professionals and is not directed to children under 13. We do
                not knowingly collect personal information from children.
              </p>
            </section>

            <section>
              <h2>Changes to this policy</h2>
              <p>
                We may update this Privacy Policy from time to time. The &ldquo;Last updated&rdquo; date above shows
                when it was most recently revised.
              </p>
            </section>

            <section>
              <h2>Contact us</h2>
              <p>
                If you have questions about this Privacy Policy, please contact {legalName}
                {contact.email ? (
                  <>
                    {" "}
                    at{" "}
                    <a href={`mailto:${contact.email}`} className="text-forest-900 underline decoration-gold-500 underline-offset-4">
                      {contact.email}
                    </a>
                  </>
                ) : (
                  <>
                    {" "}
                    using our{" "}
                    <Link href="/contact" className="text-forest-900 underline decoration-gold-500 underline-offset-4">
                      contact form
                    </Link>
                  </>
                )}
                {contact.address ? <>, or by mail at {contact.address}</> : null}.
              </p>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
