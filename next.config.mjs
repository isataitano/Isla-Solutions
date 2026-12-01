/** @type {import('next').NextConfig} */

const isDev = process.env.NODE_ENV !== "production";

// Allow the scheduling page (e.g. Calendly) to be embedded on the Contact page.
function schedulingOrigins() {
  const origins = new Set(["https://calendly.com", "https://*.calendly.com"]);
  try {
    if (process.env.NEXT_PUBLIC_SCHEDULING_URL) {
      origins.add(new URL(process.env.NEXT_PUBLIC_SCHEDULING_URL).origin);
    }
  } catch {
    /* ignore an invalid URL; the embed simply will not render */
  }
  return [...origins].join(" ");
}

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://assets.calendly.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  `frame-src ${schedulingOrigins()}`,
  "form-action 'self'",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
