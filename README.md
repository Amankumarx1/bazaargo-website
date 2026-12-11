# BazaarGo — Official Website & Android Download Portal (Pure HTML / CSS / JS)

Official customer-facing marketing website and Android application download portal for **BazaarGo** (*"Everything Nearby. One App."*), built strictly with **HTML5**, **CSS3**, and lightweight **Vanilla JavaScript** — zero Node.js build step required.

## Structure
- `index.html` — Complete landing page
- `about.html`, `how-it-works.html`, `features.html`, `download.html`, `partner.html`, `contact.html`, `faq.html`, `privacy-policy.html`, `terms.html`, `account-deletion.html`
- `categories/index.html` + `categories/{groceries,fast-food,stationery,restaurants,laundry}.html`
- `css/styles.css` — Responsive stylesheet with centralized BazaarGo color tokens (`#FF6B00`, `#E95400`, `#FFF0E5`, `#FFFAF6`, `#151515`, `#686868`, `#F0E4DC`, `#218B45`)
- `js/site-config.js` — Central configuration (download mode `"apk" | "play_store" | "coming_soon"`, APK metadata, SHA-256 checksum, optional contact webhook/email, social URLs, and legal entity placeholders)
- `js/qrcode.min.js` + `js/main.js` — Dynamic live-origin QR code generation (`margin: 4`), SHA-256 copy, mobile drawer, smartphone tabs, FAQ accordion, and contact form validation
- `downloads/BaazarGo.apk` — Official Customer APK (`30.2 MB`, `com.aistudio.bazaargo.mkrzqp`)
- `vercel.json`, `sitemap.xml`, `robots.txt`

## Local Preview
```powershell
cd "c:\D Drive\Aman\BaazarGo\Website"
python -m http.server 8080
```

## Vercel Deployment
Push to `https://github.com/Amankumarx1/bazaargo-website`. `vercel.json` sets `"framework": null`, `"cleanUrls": true`, and `Content-Type: application/vnd.android.package-archive` for `/downloads/BaazarGo.apk`.
