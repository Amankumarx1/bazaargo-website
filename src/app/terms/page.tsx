import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms governing the use of the BazaarGo promotional website and Android local marketplace application.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <article className="py-12 sm:py-16">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF6B00]">
          LEGAL &amp; TERMS
        </p>
        <h1 className="mt-2.5 text-4xl font-extrabold tracking-tight text-[#151515]">
          Terms and Conditions
        </h1>
        <p className="mt-2 text-sm text-[#686868]">
          Last Updated: {siteConfig.legal.lastUpdated}
        </p>

        <div className="mt-6 rounded-2xl border border-[#F0E4DC] bg-[#FFF0E5]/60 p-4 text-xs leading-relaxed text-[#151515]">
          <strong>Legal Entity Configuration:</strong> <span className="font-mono">{siteConfig.legal.entityName}</span> ·{" "}
          <span className="font-mono">{siteConfig.legal.registeredAddress}</span>
        </div>

        <div className="mt-8 space-y-8 rounded-3xl border border-[#F0E4DC] bg-white p-6 text-sm leading-relaxed text-[#686868] sm:p-10">
          <section>
            <h2 className="text-lg font-extrabold text-[#151515]">1. Platform Role</h2>
            <p className="mt-2">
              BazaarGo provides a technology marketplace connecting customers with independent participating local merchants across Groceries, Fast Food, Stationery, Food and Restaurants, and Laundry Services inside the BazaarGo Android application.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-[#151515]">2. Participating Merchants &amp; Product Availability</h2>
            <p className="mt-2">
              Merchants list and maintain their own product details, pricing, stock availability, operating hours, and service eligibility. Product availability, preparation times, and delivery coverage depend on the participating store selected at checkout.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-[#151515]">3. Pricing, Delivery &amp; Platform Charges</h2>
            <p className="mt-2">
              All applicable item totals, discounts, delivery charges, and platform charges are presented cleanly inside the Cart, Checkout, and Order Detail screens before order confirmation and on itemized invoices inside the Android app.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-[#151515]">4. Orders, Laundry Adjustments &amp; Cancellations</h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-[#151515]">Order Confirmation:</strong> Orders placed via the Android app are subject to acceptance by the participating local store.
              </li>
              <li>
                <strong className="text-[#151515]">Laundry Weight Adjustments:</strong> Where laundry pricing depends on verified weight or garment count after pickup, updated pricing adjustments are presented inside your app for customer acceptance or decline.
              </li>
              <li>
                <strong className="text-[#151515]">Cancellations:</strong> Eligible pre-dispatch orders can be cancelled inside the Android app; once an order is prepared or out for delivery, cancellation eligibility may be restricted.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-[#151515]">5. Acceptable Use</h2>
            <p className="mt-2">
              Users agree to provide accurate delivery addresses, valid contact details, and lawful payment upon Cash on Delivery or Self-Pickup handoff. Abuse, fraudulent orders, or unauthorized automated access to platform services may result in account suspension.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-[#151515]">6. Contact &amp; Disputes</h2>
            <p className="mt-2">
              For questions about these Terms or order disputes, contact our team through{" "}
              <Link href="/contact" className="font-bold text-[#FF6B00] hover:underline">
                Contact Us
              </Link>{" "}
              or via in-app order support.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
