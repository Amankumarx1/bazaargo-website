import type { Metadata } from "next";
import Link from "next/link";
import { Mail, HelpCircle, ShieldAlert } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact BazaarGo for customer support, order help, merchant partnership inquiries, or account deletion requests.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF6B00]">
              CONTACT BAZAARGO
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#151515] sm:text-5xl">
              We&apos;re Here to Help.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#686868]">
              Have a question about an order, the Android application, local store partnerships, or account deletion? Send us a message using the form.
            </p>

            <div className="mt-8 space-y-4">
              {siteConfig.contact.supportEmail ? (
                <div className="rounded-2xl border border-[#F0E4DC] bg-white p-5">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E5] text-[#FF6B00]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wide text-[#686868]">
                        Configured Support Email
                      </div>
                      <a
                        href={`mailto:${siteConfig.contact.supportEmail}`}
                        className="text-sm font-extrabold text-[#151515] hover:text-[#FF6B00]"
                      >
                        {siteConfig.contact.supportEmail}
                      </a>
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="rounded-2xl border border-[#F0E4DC] bg-white p-5">
                <div className="flex items-start gap-3">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#218B45]/10 text-[#218B45]">
                    <HelpCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-sm font-extrabold text-[#151515]">In-App Order Support</h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#686868]">
                      If your question relates to an active order inside the BazaarGo Android app, you can also open{" "}
                      <strong>Need Help</strong> directly on that order screen for faster order-linked resolution.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#F0E4DC] bg-white p-5">
                <div className="flex items-start gap-3">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E5] text-[#E95400]">
                    <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-sm font-extrabold text-[#151515]">Account &amp; Data Requests</h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#686868]">
                      Looking to remove your account? Read our{" "}
                      <Link href="/account-deletion" className="font-bold text-[#FF6B00] hover:underline">
                        Account Deletion Instructions
                      </Link>{" "}
                      or select <em>Account Deletion Request</em> in the form.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <ContactForm heading="Send Us a Message" />
          </div>
        </div>
      </div>
    </div>
  );
}
