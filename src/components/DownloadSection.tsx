"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Copy, Download, ShieldCheck, Smartphone, AlertCircle } from "lucide-react";
import { siteConfig, resolveActiveDownloadDestination } from "@/lib/site-config";
import { QrCodeSvg } from "@/components/QrCodeSvg";

interface DownloadSectionProps {
  compact?: boolean;
}

export function DownloadSection({ compact = false }: DownloadSectionProps) {
  const [copiedSha, setCopiedSha] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState("");
  const destination = resolveActiveDownloadDestination();
  const [qrUrl, setQrUrl] = useState(destination.fullShareUrl);
  const { version, releaseDate, fileSize, sha256, packageId } = siteConfig.download;

  useEffect(() => {
    if (!destination.isAvailable) {
      setQrUrl("");
      return;
    }
    if (destination.url.startsWith("/") && typeof window !== "undefined") {
      setQrUrl(`${window.location.origin}${destination.url}`);
    } else {
      setQrUrl(destination.fullShareUrl);
    }
  }, [destination.isAvailable, destination.url, destination.fullShareUrl]);

  const handleCopySha = async () => {
    if (!sha256) return;
    try {
      await navigator.clipboard.writeText(sha256);
      setCopiedSha(true);
      setTimeout(() => setCopiedSha(false), 2600);
    } catch {
      setDownloadNotice(`SHA-256: ${sha256}`);
    }
  };

  return (
    <section id="download" className={compact ? "py-8" : "py-16 sm:py-20"}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] border border-[#2C2521] bg-[#151515] p-6 text-white shadow-[0_24px_60px_rgba(21,21,21,0.18)] sm:p-10 lg:p-14">
          {/* Subtle orange ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#FF6B00]/22 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-[#E95400]/16 blur-3xl"
          />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left content */}
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5">
                <Image
                  src="/images/bazaargo-logo.png"
                  alt="BazaarGo App Icon"
                  width={26}
                  height={26}
                  className="h-6.5 w-6.5 object-contain"
                />
                <span className="text-xs font-bold uppercase tracking-wider text-[#FFF0E5]">
                  Android Application Portal
                </span>
              </div>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                Your Everyday Marketplace Awaits.
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
                Get BazaarGo on your Android device and explore shopping, food, and local services in one convenient place.
              </p>

              {/* CTA Row based strictly on configured download mode */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                {destination.isAvailable && destination.mode === "apk" ? (
                  <a
                    href={destination.url}
                    download="BaazarGo.apk"
                    onClick={() =>
                      setDownloadNotice("Download started. Open BaazarGo.apk from your Downloads folder to install.")
                    }
                    className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#FF6B00] px-7 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_rgba(255,107,0,0.32)] transition-all hover:-translate-y-0.5 hover:bg-[#E95400]"
                  >
                    <Download className="h-5 w-5" aria-hidden="true" />
                    <span>{destination.buttonLabel}</span>
                  </a>
                ) : destination.isAvailable && destination.mode === "play_store" ? (
                  <a
                    href={destination.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#FF6B00] px-7 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_rgba(255,107,0,0.32)] transition-all hover:-translate-y-0.5 hover:bg-[#E95400]"
                  >
                    <Smartphone className="h-5 w-5" aria-hidden="true" />
                    <span>{destination.buttonLabel}</span>
                  </a>
                ) : (
                  <Link
                    href="/contact?topic=android-release"
                    className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#FF6B00] px-7 py-3.5 text-base font-bold text-white transition-all hover:bg-[#E95400]"
                  >
                    <AlertCircle className="h-5 w-5" aria-hidden="true" />
                    <span>Android Release Coming Soon · Request Updates</span>
                  </Link>
                )}

                <Link
                  href="/download#install-guide"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#FF6B00] hover:bg-white/10"
                >
                  Installation Instructions
                </Link>
              </div>

              {downloadNotice ? (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-3 text-sm font-medium text-[#FFF0E5]"
                >
                  {downloadNotice}
                </p>
              ) : null}

              {/* Accurate Release & Verification Metadata */}
              {destination.isAvailable && destination.mode === "apk" ? (
                <div className="mt-7 rounded-2xl border border-white/12 bg-white/5 p-4 text-xs text-white/75">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                      {/* Android SVG badge */}
                      <svg className="h-4 w-4 text-[#218B45]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24a11.43 11.43 0 00-8.94 0L5.65 5.67c-.19-.29-.55-.38-.84-.22-.3.16-.42.54-.26.85l1.84 3.18C4.83 10.67 3.74 12.69 3.55 15h16.9c-.19-2.31-1.28-4.33-2.85-5.52zM9 13c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm6 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
                      </svg>
                      Android 7.0+ (APK)
                    </span>
                    {version ? (
                      <span>
                        Version: <strong className="text-white">{version}</strong>
                      </span>
                    ) : null}
                    {releaseDate ? (
                      <span>
                        Released: <strong className="text-white">{releaseDate}</strong>
                      </span>
                    ) : null}
                    {fileSize ? (
                      <span>
                        Size: <strong className="text-white">{fileSize}</strong>
                      </span>
                    ) : null}
                    {packageId ? (
                      <span className="font-mono text-[11px] text-white/70">Pkg: {packageId}</span>
                    ) : null}
                  </div>

                  {sha256 ? (
                    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-[#218B45]" aria-hidden="true" />
                      <span className="font-mono text-[11px] break-all text-white/80">
                        SHA-256: {sha256}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopySha}
                        className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:border-[#FF6B00]"
                      >
                        {copiedSha ? (
                          <>
                            <Check className="h-3 w-3 text-[#218B45]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>Copy Hash</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>

            {/* Right column: QR code ONLY for configured active destination */}
            <div className="flex flex-col items-center justify-center lg:col-span-4">
              {destination.isAvailable && qrUrl ? (
                <div className="flex flex-col items-center text-center">
                  <QrCodeSvg
                    value={qrUrl}
                    size={168}
                    label="QR code linking to official BazaarGo Android download"
                  />
                  <p className="mt-3 max-w-[240px] text-xs text-white/70">
                    Scan with your Android camera to open the official BazaarGo download link directly on your phone.
                  </p>
                  {qrUrl.includes("://localhost") || qrUrl.includes("://127.0.0.1") ? (
                    <p className="mt-1.5 max-w-[240px] text-[11px] text-[#FFF0E5]/80">
                      Previewing on localhost — scan once deployed on your live domain or LAN IP.
                    </p>
                  ) : null}
                </div>
              ) : (
                <div className="rounded-2xl border border-white/15 bg-white/5 p-6 text-center">
                  <Smartphone className="mx-auto h-10 w-10 text-[#FF6B00]" aria-hidden="true" />
                  <div className="mt-3 text-sm font-bold text-white">Android Focused Release</div>
                  <p className="mt-1 text-xs text-white/65">
                    Check back here or contact our team for the active release link.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
