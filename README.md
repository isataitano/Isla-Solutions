# Isla Solutions LLC — Website

The official website for **Isla Solutions LLC**, a Management Services Organization (MSO).
Built with **Next.js 15**, **React 19** and **Tailwind CSS 4**, ready to deploy on **Vercel** from **GitHub**.

---

## What's included

| Page | Address |
| --- | --- |
| Home | `/` |
| About Us | `/about` |
| Services | `/services` |
| Workers' Compensation | `/workers-compensation` |
| Practice Launch & Growth | `/practice-launch-growth` |
| Contact (inquiry form + scheduling) | `/contact` |
| Privacy Policy | `/privacy-policy` |
| Page not found | any unknown address |

**Built in:**

- Responsive layouts for desktop, tablet and mobile, with an accessible mobile menu
- Business inquiry form that sends to a secure server-side handler (`/api/inquiry`), with validation,
  spam protection and rate limiting. It does **not** store submissions and asks visitors **not** to send
  patient information or PHI
- Online scheduling: embeds your Calendly (or other) booking page on the Contact page
- SEO: page titles and descriptions, Open Graph tags, structured data, `sitemap.xml`, `robots.txt`
- Accessibility: skip link, keyboard-friendly navigation, visible focus styles, labelled form fields,
  readable color contrast, and reduced motion for visitors who ask for it
- Performance: static pages, optimized images and self-hosted fonts
- Security headers, including a Content Security Policy

---

## Brand system

The colors were sampled from the official logo:

| Name | Hex | Taken from |
| --- | --- | --- |
| Forest 900 | `#0F1E12` | "ISLA SOLUTIONS" lettering |
| Olive 600 | `#47511C` | Palm leaf |
| Gold 500 | `#B59052` | Circular ring |
| Champagne | `#D9CDA6` | Water / wave strokes |
| Ivory | `#FAF8F2` | Page background |

- **Headings:** Cormorant Garamond (elegant serif)
- **Body text:** Inter (clean sans-serif)
- All colors and fonts are defined in `src/app/globals.css` (inside the `@theme` block).

**Logo:** the original file is at `public/brand/isla-solutions-logo.png`. It is a byte-for-byte copy
of the file you supplied. The site only scales it proportionally and never recolors, crops or redraws it.
The logo has dark lettering on a transparent background, so it always sits on light areas of the site.

**Favicon:** a simplified mark (a gold ring with a forest-green serif "I") lives in `src/app/icon.svg`,
`src/app/favicon.ico` and `src/app/apple-icon.png`.

---

## The most common edits

All of these files can be edited directly on GitHub (open the file, click the ✏️ pencil, then
**Commit changes**). Vercel redeploys the site automatically after each change.

| To change… | Edit this file |
| --- | --- |
| Email, phone, address, hours, service area, LinkedIn | `src/config/site.ts` |
| Service names and descriptions | `src/lib/services.ts` |
| Home page text | `src/app/page.tsx` |
| About page | `src/app/about/page.tsx` |
| Workers' Compensation page | `src/app/workers-compensation/page.tsx` |
| Practice Launch & Growth page | `src/app/practice-launch-growth/page.tsx` |
| Privacy Policy (and its "last updated" date) | `src/app/privacy-policy/page.tsx` |
| Colors and fonts | `src/app/globals.css` |

In `src/config/site.ts`, any value left as `""` is simply hidden from the website.

---

## Settings (environment variables)

Enter these in **Vercel → your project → Settings → Environment Variables**. For testing on
your own computer, copy `.env.example` to a new file named `.env.local` and fill in the values there.

| Name | What it does | Example |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your public web address, used for SEO | `https://www.your-domain.com` |
| `NEXT_PUBLIC_SCHEDULING_URL` | Your booking page, shown on the Contact page | `https://calendly.com/your-name/consultation` |
| `RESEND_API_KEY` | Secret key that lets the form send email | `re_xxxxxxxx` |
| `INQUIRY_TO_EMAIL` | The inbox that receives inquiries (separate several with commas) | `info@your-domain.com` |
| `INQUIRY_FROM_EMAIL` | The sender shown on inquiry emails | `Isla Solutions Website <website@your-domain.com>` |

> After you add or change any setting, redeploy: **Deployments → ⋯ → Redeploy**.

Until `RESEND_API_KEY` and `INQUIRY_TO_EMAIL` are set, the form shows visitors a polite
"temporarily unavailable" message. Until `NEXT_PUBLIC_SCHEDULING_URL` is set, the Contact page shows
"Online scheduling is coming soon" in place of the calendar.

---

## Run it on your own computer (optional)

1. Install **Node.js 20 or newer** from <https://nodejs.org> (choose the "LTS" version).
2. Open a terminal in this folder and run:

   ```bash
   npm install
   npm run dev
   ```

3. Visit <http://localhost:3000>.

To check that the production build works, run `npm run build`.

---

## Publish with GitHub and Vercel

The step-by-step guide below assumes no coding experience.

### Step 1: Put the files on GitHub

1. Create a free account at <https://github.com>.
2. Click **+** (top right) → **New repository**.
3. Name it `isla-solutions-website`, choose **Private**, and click **Create repository**.
4. On the next page, click **uploading an existing file**.
5. Unzip the website folder on your computer. Open the `isla-solutions` folder, select **everything
   inside it**, including the `public` and `src` folders, and drag it into the GitHub upload area.
   *(Upload the contents, not the zip file itself.)*
6. Click **Commit changes**.

> **Tip:** On a Mac, files that start with a dot (such as `.gitignore`) are hidden. Press
> **Cmd + Shift + .** in Finder to show them. It is fine if `.gitignore` and `.env.example`
> don't upload, because the site works without them.

### Step 2: Deploy on Vercel

1. Go to <https://vercel.com> and click **Sign Up**, then choose **Continue with GitHub**.
2. Click **Add New… → Project**.
3. Find `isla-solutions-website` and click **Import**. (If it isn't listed, click
   **Adjust GitHub App Permissions** and allow access to the repository.)
4. Vercel detects Next.js automatically. Leave the build settings as they are.
5. Open **Environment Variables** and add the settings from the table above.
   *(You can also skip this step and add them later.)*
6. Click **Deploy**. In about a minute, your site will be live at an address like
   `isla-solutions-website.vercel.app`.

### Step 3: Turn on the inquiry form (Resend)

1. Create a free account at <https://resend.com>.
2. Go to **Domains → Add Domain**, enter your domain, and add the DNS records Resend shows you at your
   domain provider (GoDaddy, Squarespace, Namecheap, etc.). Wait until the domain shows **Verified**.
3. Go to **API Keys → Create API Key** and copy the key.
4. In Vercel, add `RESEND_API_KEY` (the key), `INQUIRY_TO_EMAIL` (your inbox) and
   `INQUIRY_FROM_EMAIL` (for example `Isla Solutions Website <website@your-domain.com>`), then redeploy.
5. Submit a test inquiry on your live site and confirm the email arrives.

> **Before your domain is verified:** you can use `onboarding@resend.dev` as the "from" address, but
> Resend will then only deliver to the email address you used to sign up for Resend.

### Step 4: Turn on online scheduling (Calendly)

1. In Calendly, create an event type (for example "Consultation, 30 min").
2. Copy its link, for example `https://calendly.com/your-name/consultation`.
3. In Vercel, add it as `NEXT_PUBLIC_SCHEDULING_URL`, then redeploy.
4. **Important:** keep the booking questions to business details only (name, email, practice name).
   Don't ask for patient information.

Any HTTPS booking page can be used. Calendly pages get the brand colors automatically.

### Step 5: Connect your own domain

1. In Vercel, open your project → **Settings → Domains**, type your domain, and click **Add**.
2. Vercel shows one or two DNS records. Add them at your domain provider.
3. Wait for Vercel to show **Valid Configuration**. This usually takes minutes but can take up to 48
   hours. HTTPS is set up automatically.
4. Set `NEXT_PUBLIC_SITE_URL` to your domain (for example `https://www.your-domain.com`) and redeploy.

### Step 6: Help Google find the site

1. Go to <https://search.google.com/search-console> and add your domain.
2. Submit your sitemap: `https://www.your-domain.com/sitemap.xml`.

---

## Project structure

```
isla-solutions/
├── public/brand/isla-solutions-logo.png   ← original logo (unchanged)
├── src/
│   ├── app/                                ← one folder per page
│   │   ├── layout.tsx                      ← fonts, header, footer, global SEO
│   │   ├── globals.css                     ← brand colors, fonts, styles
│   │   ├── api/inquiry/route.ts            ← secure form handler
│   │   ├── icon.svg / favicon.ico / apple-icon.png
│   │   ├── sitemap.ts / robots.ts / manifest.ts
│   │   └── …page folders
│   ├── components/                         ← header, footer, form, scheduler, artwork
│   ├── config/site.ts                      ← contact details and settings
│   └── lib/                                ← service content and form rules
├── .env.example
├── next.config.mjs                         ← security headers
└── package.json
```

## Using photography

The site uses original line artwork in the brand palette instead of stock photos, because no
licensed photography was supplied. To add your own photos (for example of your team or office), put
them in `public/images/` and use the Next.js `<Image>` component. Use only photos you own or have a
license for.

## Privacy and compliance notes

- The website collects business contact details only. The form, the Contact page and the Privacy
  Policy all tell visitors not to send patient information.
- Inquiries are emailed and not stored by the website. The server does not log message contents.
- The Privacy Policy is a general starting point. Have it reviewed by your attorney before launch.
- The site states that Isla Solutions provides administrative services only, not
  medical, legal or tax advice.
