import type { Metadata } from "next";
import Link from "next/link";
import { Trash2, ShieldCheck, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Account Deletion Instructions",
  description:
    "How to request permanent deletion of your BazaarGo customer account and associated personal data.",
  alternates: { canonical: "/account-deletion" },
};

export default function AccountDeletionPage() {
  return (
    <article className="py-12 sm:py-16">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF0E5] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#E95400]">
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>ACCOUNT &amp; DATA PRIVACY</span>
        </div>

        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#151515]">
          Account Deletion Instructions
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#686868]">
          If you wish to delete your BazaarGo account and associated personal profile data, follow the verified deletion procedure below.
        </p>

        <div className="mt-8 space-y-6 rounded-3xl border border-[#F0E4DC] bg-white p-6 sm:p-10">
          <h2 className="text-xl font-extrabold text-[#151515]">How to Submit a Deletion Request</h2>

          <ol className="space-y-4 text-sm text-[#686868]">
            <li className="flex gap-4 rounded-2xl border border-[#F0E4DC] bg-[#FFFAF6] p-4">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FF6B00] text-xs font-extrabold text-white">
                1
              </span>
              <div>
                <h3 className="font-extrabold text-[#151515]">Ensure Any Active Orders Are Completed</h3>
                <p className="mt-1">
                  Make sure you do not have open, out-for-delivery, or uncollected Cash on Delivery orders pending on your account.
                </p>
              </div>
            </li>

            <li className="flex gap-4 rounded-2xl border border-[#F0E4DC] bg-[#FFFAF6] p-4">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FF6B00] text-xs font-extrabold text-white">
                2
              </span>
              <div>
                <h3 className="font-extrabold text-[#151515]">Submit a Verified Deletion Request</h3>
                <p className="mt-1">
                  Open our{" "}
                  <Link href="/contact" className="font-bold text-[#FF6B00] hover:underline">
                    Contact Us
                  </Link>{" "}
                  page, select <strong>Account Deletion Request</strong> under Inquiry Type, and enter the exact email address registered with your BazaarGo account
                  {siteConfig.contact.supportEmail ? (
                    <>
                      {" "}
                      (or write from your registered email to{" "}
                      <a
                        href={`mailto:${siteConfig.contact.supportEmail}`}
                        className="font-bold text-[#FF6B00] hover:underline"
                      >
                        {siteConfig.contact.supportEmail}
                      </a>
                      )
                    </>
                  ) : null}
                  .
                </p>
              </div>
            </li>

            <li className="flex gap-4 rounded-2xl border border-[#F0E4DC] bg-[#FFFAF6] p-4">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#218B45] text-xs font-extrabold text-white">
                3
              </span>
              <div>
                <h3 className="font-extrabold text-[#151515]">Verification &amp; Removal Scope</h3>
                <p className="mt-1">
                  Once ownership of the registered account email is verified, our team removes your active authentication credentials, saved delivery addresses, favorites, and device push notification tokens. Minimal transaction records required by law or dispute accounting may be retained only as permitted under applicable retention rules.
                </p>
              </div>
            </li>
          </ol>

          <div className="flex items-start gap-3 rounded-2xl border border-[#218B45]/25 bg-[#218B45]/10 p-4 text-xs text-[#151515]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#218B45]" aria-hidden="true" />
            <span>
              Deletion requests are processed after email ownership confirmation to protect your account against unauthorized requests.
            </span>
          </div>

          <div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-6 py-3 text-sm font-bold text-white hover:bg-[#E95400]"
            >
              <span>Request Account Deletion</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
