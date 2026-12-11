import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Smartphone, CheckCircle2, FileCheck2 } from "lucide-react";
import { DownloadSection } from "@/components/DownloadSection";
import { siteConfig, resolveActiveDownloadDestination } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Download BazaarGo for Android",
  description:
    "Get the official BazaarGo Android application to explore local groceries, fast food, stationery, restaurants, and laundry services.",
  alternates: { canonical: "/download" },
};

export default function DownloadPage() {
  const destination = resolveActiveDownloadDestination();

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF6B00]">
            OFFICIAL ANDROID DOWNLOAD PORTAL
          </p>
          <h1 className="mt-2.5 text-4xl font-extrabold tracking-tight text-[#151515] sm:text-5xl">
            Download BazaarGo on Android
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#686868] sm:text-lg">
            BazaarGo is currently released for Android smartphones (Android 7.0 and higher). Use the official download destination below to install safely.
          </p>
        </div>
      </div>

      <DownloadSection compact />

      {/* Installation & Security Verification Details */}
      <section id="install-guide" className="py-12">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Step-by-step APK Permissions Guide */}
            <div className="rounded-3xl border border-[#F0E4DC] bg-white p-6 sm:p-8 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF0E5] px-3 py-1 text-xs font-bold text-[#E95400]">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                <span>Android Installation Instructions</span>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold text-[#151515]">
                How to Install Safely on Your Android Device
              </h2>

              {destination.mode === "play_store" ? (
                <p className="mt-4 text-sm leading-relaxed text-[#686868]">
                  Tap the Google Play button above to open the official BazaarGo listing on your Android device and tap <strong>Install</strong>.
                </p>
              ) : destination.mode === "coming_soon" ? (
                <p className="mt-4 text-sm leading-relaxed text-[#686868]">
                  The official Android package is not enabled for public download in the current environment yet. Reach out via{" "}
                  <Link href="/contact" className="font-bold text-[#FF6B00] hover:underline">
                    Contact Us
                  </Link>{" "}
                  to be notified when the release goes live.
                </p>
              ) : (
                <ol className="mt-5 space-y-4">
                  <li className="flex gap-4 rounded-2xl border border-[#F0E4DC] bg-[#FFFAF6] p-4">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF6B00] text-sm font-extrabold text-white">
                      1
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-[#151515]">Download the Official APK</h3>
                      <p className="mt-1 text-sm text-[#686868]">
                        Tap <strong>Download BazaarGo for Android</strong> above to save{" "}
                        <code className="rounded bg-white px-1.5 py-0.5 text-xs">BaazarGo.apk</code> (
                        {siteConfig.download.fileSize}) over HTTPS. Downloads only start when you explicitly click the download button.
                      </p>
                    </div>
                  </li>

                  <li className="flex gap-4 rounded-2xl border border-[#F0E4DC] bg-[#FFFAF6] p-4">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF6B00] text-sm font-extrabold text-white">
                      2
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-[#151515]">Grant Browser Install Permission Once</h3>
                      <p className="mt-1 text-sm text-[#686868]">
                        Open the downloaded file from your notification shade or Downloads app. If Android asks to{" "}
                        <em>&ldquo;Allow from this source&rdquo;</em> for Chrome or your file manager, tap{" "}
                        <strong>Settings</strong> and enable the toggle for this installation.
                      </p>
                    </div>
                  </li>

                  <li className="flex gap-4 rounded-2xl border border-[#F0E4DC] bg-[#FFFAF6] p-4">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#218B45] text-sm font-extrabold text-white">
                      3
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-[#151515]">Complete Installation &amp; Verify</h3>
                      <p className="mt-1 text-sm text-[#686868]">
                        Tap <strong>Install</strong> and open <strong>BazaarGo</strong>. You can optionally disable the browser&apos;s unknown-apps permission right after installation finishes.
                      </p>
                    </div>
                  </li>
                </ol>
              )}
            </div>

            {/* Release Verification & Integrity Policy */}
            <div className="rounded-3xl border border-[#F0E4DC] bg-white p-6 sm:p-8 lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#218B45]/10 px-3 py-1 text-xs font-bold text-[#218B45]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Release Integrity &amp; Security</span>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold text-[#151515]">
                Verified Packaging Details
              </h2>

              <ul className="mt-5 space-y-3 text-sm text-[#686868]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#218B45]" aria-hidden="true" />
                  <span>Served over HTTPS with strict security headers and no hidden redirects.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[#218B45]" aria-hidden="true" />
                  <span>
                    Verify file authenticity before installing by matching the published SHA-256 checksum for package{" "}
                    <code className="rounded bg-[#FFFAF6] px-1.5 py-0.5 text-xs text-[#151515]">
                      {siteConfig.download.packageId}
                    </code>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#218B45]" aria-hidden="true" />
                  <span>
                    Each build should be scanned with Google Play Protect / VirusTotal prior to updating release checksums in site configuration.
                  </span>
                </li>
              </ul>

              <div className="mt-6 rounded-2xl border border-[#F0E4DC] bg-[#FFFAF6] p-4 text-xs leading-relaxed text-[#686868]">
                <strong className="text-[#151515]">iOS Availability:</strong> BazaarGo is currently focused on Android devices. No iOS release is available yet.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
