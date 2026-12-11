import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { siteConfig, resolveActiveDownloadDestination } from "@/lib/site-config";
import { MARKETPLACE_CATEGORIES } from "@/lib/categories";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const downloadTarget = resolveActiveDownloadDestination();
  const hasSocial = Boolean(siteConfig.social.instagramUrl || siteConfig.social.youtubeUrl);

  return (
    <footer className="border-t border-[#2A2623] bg-[#151515] text-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo variant="footer" />
            <p className="mt-4 text-base font-semibold text-white">{siteConfig.tagline}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/65">
              {siteConfig.supportingMessage} Connecting customers with nearby grocery stores, fast-food outlets, stationery shops, restaurants, and laundry providers in one Android app.
            </p>
            {siteConfig.contact.supportEmail ? (
              <p className="mt-4 text-sm text-white/75">
                Support:{" "}
                <a
                  href={`mailto:${siteConfig.contact.supportEmail}`}
                  className="font-semibold text-[#FF6B00] underline-offset-4 hover:underline"
                >
                  {siteConfig.contact.supportEmail}
                </a>
              </p>
            ) : null}
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white/50">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/about" className="transition-colors hover:text-[#FF6B00]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/categories" className="transition-colors hover:text-[#FF6B00]">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="transition-colors hover:text-[#FF6B00]">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/features" className="transition-colors hover:text-[#FF6B00]">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/partner" className="transition-colors hover:text-[#FF6B00]">
                  Partner With Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-[#FF6B00]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories Links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white/50">Categories</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {MARKETPLACE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link href={`/categories/${cat.slug}`} className="transition-colors hover:text-[#FF6B00]">
                    {cat.name === "Food and Restaurants" ? "Restaurants" : cat.name === "Laundry Services" ? "Laundry" : cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white/50">Support</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/faq" className="transition-colors hover:text-[#FF6B00]">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-[#FF6B00]">
                  Help
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="transition-colors hover:text-[#FF6B00]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition-colors hover:text-[#FF6B00]">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link href="/account-deletion" className="transition-colors hover:text-[#FF6B00]">
                  Account Deletion
                </Link>
              </li>
            </ul>
          </div>

          {/* Download & Social */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white/50">Download</h2>
            <div className="mt-4 space-y-3">
              <Link
                href="/download"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#E95400]"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{downloadTarget.mode === "coming_soon" ? "App Info" : "Android App"}</span>
              </Link>
              <p className="text-xs leading-relaxed text-white/60">
                Android application portal. Version {siteConfig.download.version} ({siteConfig.download.fileSize}).
              </p>

              {hasSocial ? (
                <div className="pt-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-white/50">Social</div>
                  <div className="mt-2 flex flex-col gap-1.5 text-sm text-white/80">
                    {siteConfig.social.instagramUrl ? (
                      <a
                        href={siteConfig.social.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-[#FF6B00]"
                      >
                        <span>Instagram</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                    {siteConfig.social.youtubeUrl ? (
                      <a
                        href={siteConfig.social.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-[#FF6B00]"
                      >
                        <span>YouTube</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>© {currentYear} BazaarGo. All rights reserved.</p>
          <p>Everything Nearby. One App. · Shop. Eat. Book. More.</p>
        </div>
      </div>
    </footer>
  );
}
