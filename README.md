# BazaarGo — Official Website & Android Download Portal

Official customer-facing marketing website and Android application download portal for **BazaarGo** (*"Everything Nearby. One App."*), built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Lucide Icons**, and **Framer Motion**.

---

## Pages & Routes Included

- `/` — Official landing page (Sticky Nav, Hero with Illustrative Android Preview, Brand Introduction, 5 Marketplace Categories, 4-Step How It Works, 8 App Features, Why Choose BazaarGo, Local Business Partnership, App Download Section, FAQ, and Dark Footer)
- `/about` — About BazaarGo
- `/categories` & `/categories/[slug]` — Dedicated views for **Groceries**, **Fast Food**, **Stationery**, **Food and Restaurants**, and **Laundry Services**
- `/how-it-works` — Step-by-step customer guide
- `/features` — Customer Android app feature breakdown
- `/download` — Configurable Android download portal (supports direct APK with SHA-256 checksum & QR code, Google Play mode, or Coming Soon mode)
- `/partner` — Local business partnership information & expression-of-interest form
- `/contact` — Validated Contact Us page backed by `/api/contact`
- `/faq` — Accessible 12-question FAQ with `FAQPage` structured data
- `/privacy-policy`, `/terms`, `/account-deletion` — Transparent policy & deletion pages
- `/sitemap.xml` & `/robots.txt` — Search-engine indexing files

---

## Local Development Setup

```bash
cd "c:\D Drive\Aman\BaazarGo\Website"
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

### Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

---

## Environment Variables (`.env.example`)

Copy `.env.example` to `.env.local` (or set in **Vercel → Project Settings → Environment Variables**):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (e.g. `https://bazaargo.in`) |
| `NEXT_PUBLIC_APP_DOWNLOAD_MODE` | `"apk"`, `"play_store"`, or `"coming_soon"` |
| `NEXT_PUBLIC_PLAY_STORE_URL` | Official Google Play listing URL when `mode=play_store` |
| `NEXT_PUBLIC_APK_DOWNLOAD_URL` | Direct HTTPS APK URL or `/downloads/BaazarGo.apk` |
| `NEXT_PUBLIC_APP_VERSION` | Verified Android release version (e.g. `1.0`) |
| `NEXT_PUBLIC_APP_RELEASE_DATE` | Verified release date (`YYYY-MM-DD`) |
| `NEXT_PUBLIC_APK_SIZE` | Verified APK file size (`30.2 MB`) |
| `NEXT_PUBLIC_APK_SHA256` | Verified SHA-256 checksum of `BaazarGo.apk` |
| `NEXT_PUBLIC_ANDROID_PACKAGE_ID` | Android `applicationId` (`com.aistudio.bazaargo.mkrzqp`) |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Public customer support email address (hidden when blank) |
| `NEXT_PUBLIC_MERCHANT_CONTACT_URL` | Destination for Partner With BazaarGo CTA (default `/partner`) |
| `NEXT_PUBLIC_INSTAGRAM_URL` / `NEXT_PUBLIC_YOUTUBE_URL` | Official social links (hidden automatically when empty) |
| `NEXT_PUBLIC_LEGAL_ENTITY_NAME` | Registered company / proprietor name for legal pages |
| `NEXT_PUBLIC_LEGAL_REGISTERED_ADDRESS` | Registered business address for legal pages |
| `NEXT_PUBLIC_GRIEVANCE_OFFICER_NAME` | Designated grievance/privacy officer name |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `CONTACT_WEBHOOK_URL` | Server-only secrets for forwarding `/api/contact` submissions |

---

## Deploying to Vercel

1. Push updates to `https://github.com/Amankumarx1/bazaargo-website`.
2. In Vercel, import `Amankumarx1/bazaargo-website` (Framework Preset: **Next.js** — auto-detected).
3. Add your environment variables in **Project Settings → Environment Variables** (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPPORT_EMAIL`, legal entity details, optional `RESEND_API_KEY` or `CONTACT_WEBHOOK_URL`).
4. Deploy. `next.config.ts` serves `/downloads/BaazarGo.apk` directly from Vercel's static CDN with `Content-Type: application/vnd.android.package-archive` and `Content-Disposition: attachment; filename="BaazarGo.apk"`.
