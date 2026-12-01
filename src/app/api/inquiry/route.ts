import { NextResponse } from "next/server";
import { validateInquiry, type InquiryPayload } from "@/lib/inquiry";
import { siteConfig } from "@/config/site";

/**
 * Secure server-side handler for the business inquiry form.
 *
 * - Runs only on the server; API keys never reach the browser.
 * - Validates every field again (never trust the browser).
 * - Rejects cross-site submissions, oversized bodies and obvious spam.
 * - Applies a basic per-visitor rate limit.
 * - Sends the inquiry by email through Resend (https://resend.com).
 * - Does not store submissions anywhere and does not log their contents.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 10_000;
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX_PER_WINDOW;
}

function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return true; // some privacy tools strip the header
  try {
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

const clean = (v: unknown, max = 2000) =>
  (typeof v === "string" ? v : "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, max);

const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ");

export async function POST(req: Request) {
  if (!sameOrigin(req)) {
    return NextResponse.json({ message: "Request not allowed." }, { status: 403 });
  }
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) {
    return NextResponse.json({ message: "Unsupported request." }, { status: 415 });
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { message: "You've sent several inquiries in a short time. Please wait a few minutes and try again." },
      { status: 429 }
    );
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ message: "Your message is too long." }, { status: 413 });
  }

  let body: Partial<InquiryPayload>;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  // Spam traps: a filled hidden field or an instant submission. Respond as if
  // successful so bots learn nothing, but send nothing.
  if (clean(body.website) || (typeof body.elapsed === "number" && body.elapsed < 2500)) {
    return NextResponse.json({ ok: true });
  }

  const data = {
    name: oneLine(clean(body.name, 100)),
    email: oneLine(clean(body.email, 160)),
    phone: oneLine(clean(body.phone, 40)),
    organization: oneLine(clean(body.organization, 160)),
    role: clean(body.role, 80),
    interest: clean(body.interest, 80),
    stage: clean(body.stage, 80),
    message: clean(body.message, 2000),
    acknowledgement: body.acknowledgement === true,
  };

  const errors = validateInquiry(data);
  if (Object.keys(errors).length) {
    return NextResponse.json({ message: "Please review the highlighted fields.", errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL;
  const from = process.env.INQUIRY_FROM_EMAIL || "Isla Solutions Website <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.error("[inquiry] RESEND_API_KEY or INQUIRY_TO_EMAIL is not configured.");
    return NextResponse.json(
      {
        message:
          "Our inquiry form is temporarily unavailable. Please try again later or schedule a consultation using the calendar on this page.",
      },
      { status: 503 }
    );
  }

  const text = [
    `New business inquiry from the ${siteConfig.shortName} website`,
    "",
    `Name:          ${data.name}`,
    `Email:         ${data.email}`,
    `Phone:         ${data.phone || "—"}`,
    `Organization:  ${data.organization || "—"}`,
    `Role:          ${data.role || "—"}`,
    `Practice stage:${data.stage ? " " + data.stage : " —"}`,
    `Interest:      ${data.interest}`,
    "",
    "Message:",
    data.message,
    "",
    "—",
    "The sender confirmed this message contains no patient information or PHI.",
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        reply_to: data.email,
        subject: `Website inquiry: ${data.interest} — ${data.name}`,
        text,
      }),
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("[inquiry] Email provider returned status", res.status);
      return NextResponse.json(
        { message: "We couldn't send your inquiry just now. Please try again in a few minutes." },
        { status: 502 }
      );
    }
  } catch {
    console.error("[inquiry] Could not reach the email provider.");
    return NextResponse.json(
      { message: "We couldn't send your inquiry just now. Please try again in a few minutes." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}

export function GET() {
  return NextResponse.json({ message: "Method not allowed." }, { status: 405 });
}
