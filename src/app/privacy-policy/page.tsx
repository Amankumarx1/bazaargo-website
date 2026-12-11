import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How BazaarGo handles customer account data, delivery location coordinates, order history, support tickets, and data deletion requests.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="py-12 sm:py-16">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF6B00]">
          LEGAL &amp; PRIVACY
        </p>
        <h1 className="mt-2.5 text-4xl font-extrabold tracking-tight text-[#151515]">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-[#686868]">
          Last Updated: {siteConfig.legal.lastUpdated}
        </p>

        <div className="mt-6 rounded-2xl border border-[#F0E4DC] bg-[#FFF0E5]/60 p-4 text-xs leading-relaxed text-[#151515]">
          <strong>Operator Details Configuration:</strong> Operated by{" "}
          <span className="font-mono">{siteConfig.legal.entityName}</span> · Registered Address:{" "}
          <span className="font-mono">{siteConfig.legal.registeredAddress}</span> · Grievance / Privacy Contact:{" "}
          <span className="font-mono">{siteConfig.legal.grievanceOfficerName}</span>
          {siteConfig.contact.supportEmail ? ` (${siteConfig.contact.supportEmail})` : " (via /contact)"}.
        </div>

        <div className="mt-8 space-y-8 rounded-3xl border border-[#F0E4DC] bg-white p-6 text-sm leading-relaxed text-[#686868] sm:p-10">
          <section>
            <h2 className="text-lg font-extrabold text-[#151515]">1. Overview</h2>
            <p className="mt-2">
              This Privacy Policy explains how BazaarGo collects, uses, stores, and protects information when you browse this informational website or use the BazaarGo Android customer application.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-[#151515]">2. Information Collected in the BazaarGo App</h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-[#151515]">Account Information:</strong> When you sign up or sign in inside the BazaarGo Android app, we collect your name, email address, and optional phone number to maintain your customer profile.
              </li>
              <li>
                <strong className="text-[#151515]">Saved Addresses &amp; Location Pins:</strong> Delivery address lines, landmarks, and optional map coordinates (`lat`/`lng`) you choose so the app can discover participating local stores in range and route deliveries to your doorstep.
              </li>
              <li>
                <strong className="text-[#151515]">Orders, Laundry Bookings &amp; Preferences:</strong> Items ordered, special instructions, laundry pickup dates/slots, saved favorites, fulfillment choice (delivery or self-pickup), and order status/handoff verification records.
              </li>
              <li>
                <strong className="text-[#151515]">Support &amp; Device Push Tokens:</strong> Messages you send through support tickets or the website Contact Us form, plus Android push notification tokens (when enabled) to deliver order status updates.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-[#151515]">3. Information Collected on This Website</h2>
            <p className="mt-2">
              This public promotional website does not require user login or checkout. When you submit a message on our{" "}
              <Link href="/contact" className="font-bold text-[#FF6B00] hover:underline">
                Contact Us
              </Link>{" "}
              or{" "}
              <Link href="/partner" className="font-bold text-[#FF6B00] hover:underline">
                Partner With BazaarGo
              </Link>{" "}
              page, we process only the name, email address, subject, and message you submit to respond to your inquiry and prevent automated spam.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-[#151515]">4. How We Use Your Information</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>Display nearby participating merchants covering your selected delivery area.</li>
              <li>Transmit order and laundry booking details to the selected merchant and assigned delivery partner for fulfillment.</li>
              <li>Provide order tracking status updates, doorstep QR/PIN verification, and downloadable itemized invoices.</li>
              <li>Respond to customer support tickets, partnership inquiries, and account deletion requests.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-[#151515]">5. Infrastructure &amp; Third-Party Services</h2>
            <p className="mt-2">
              BazaarGo relies on cloud database/authentication infrastructure (Supabase) and mobile push/map services where enabled in the Android app. We do not sell customer personal information to third-party advertisers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-[#151515]">6. Data Retention &amp; Account Deletion</h2>
            <p className="mt-2">
              Customer profile, address, and order records are retained while your account remains active or as required to resolve disputes, maintain tax/invoice history, or satisfy legal obligations. You may request account deletion at any time by following our{" "}
              <Link href="/account-deletion" className="font-bold text-[#FF6B00] hover:underline">
                Account Deletion Instructions
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
