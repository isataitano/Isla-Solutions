/** Shared definitions for the business inquiry form (used by browser + server). */

export const roleOptions = [
  "Psychologist",
  "Mental health professional",
  "Independent healthcare provider",
  "Practice owner / administrator",
  "Other",
] as const;

export const interestOptions = [
  "Healthcare practice management",
  "Workers' compensation administration",
  "Provider credentialing & MPN enrollment",
  "Patient scheduling & intake coordination",
  "Authorization management",
  "Administrative workflow development",
  "Practice establishment & business growth",
  "Operational compliance support",
  "Not sure yet",
] as const;

export const stageOptions = [
  "Planning to open a practice",
  "Recently opened",
  "Established practice",
  "Growing or adding providers",
] as const;

export const limits = {
  name: 100,
  email: 160,
  phone: 40,
  organization: 160,
  message: 2000,
} as const;

export type InquiryPayload = {
  name: string;
  email: string;
  phone: string;
  organization: string;
  role: string;
  interest: string;
  stage: string;
  message: string;
  acknowledgement: boolean;
  /** honeypot — must stay empty */
  website: string;
  /** milliseconds since the form was shown (spam timing check) */
  elapsed: number;
};

export type FieldErrors = Partial<Record<keyof InquiryPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiry(p: Partial<InquiryPayload>): FieldErrors {
  const e: FieldErrors = {};
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

  if (!str(p.name)) e.name = "Please enter your name.";
  else if (str(p.name).length > limits.name) e.name = "Please shorten your name.";

  if (!str(p.email)) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(str(p.email)) || str(p.email).length > limits.email)
    e.email = "Please enter a valid email address.";

  if (str(p.phone).length > limits.phone) e.phone = "Please shorten the phone number.";
  if (str(p.phone) && !/^[\d\s().+\-x]{7,}$/i.test(str(p.phone))) e.phone = "Please enter a valid phone number.";

  if (str(p.organization).length > limits.organization) e.organization = "Please shorten the practice name.";

  if (p.role && !(roleOptions as readonly string[]).includes(str(p.role))) e.role = "Please choose an option.";
  if (!str(p.interest)) e.interest = "Please choose an area of interest.";
  else if (!(interestOptions as readonly string[]).includes(str(p.interest))) e.interest = "Please choose an option.";
  if (p.stage && !(stageOptions as readonly string[]).includes(str(p.stage))) e.stage = "Please choose an option.";

  if (!str(p.message)) e.message = "Please tell us a little about how we can help.";
  else if (str(p.message).length > limits.message)
    e.message = `Please keep your message under ${limits.message} characters.`;

  if (p.acknowledgement !== true)
    e.acknowledgement = "Please confirm that your message contains no patient information.";

  return e;
}
