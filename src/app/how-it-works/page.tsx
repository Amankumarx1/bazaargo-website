import type { Metadata } from "next";
import Link from "next/link";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { DownloadSection } from "@/components/DownloadSection";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "See how BazaarGo works in four simple steps: download the Android app, select your location, explore local categories or book laundry, and follow order updates.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  return (
    <div className="pt-8">
      <div className="mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF6B00]">
          STEP-BY-STEP GUIDE
        </p>
        <h1 className="mt-2.5 text-4xl font-extrabold tracking-tight text-[#151515] sm:text-5xl">
          From Local Discovery to Doorstep Handoff.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#686868] sm:text-lg">
          All browsing, cart checkout, Cash on Delivery ordering, self-pickup selection, and order updates happen inside the BazaarGo Android app.
        </p>
      </div>

      <HowItWorksSection />

      <section className="py-14">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="rounded-2xl border border-[#F0E4DC] bg-white p-6">
            <h2 className="text-lg font-extrabold text-[#151515]">Delivery or Self-Pickup</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#686868]">
              Choose doorstep delivery to your saved address pin, or select counter Self-Pickup where supported by the merchant.
            </p>
          </div>
          <div className="rounded-2xl border border-[#F0E4DC] bg-white p-6">
            <h2 className="text-lg font-extrabold text-[#151515]">Cash on Delivery &amp; Clear Bills</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#686868]">
              Review itemized totals, applicable delivery and platform charges, and coupon discounts cleanly before confirming your order.
            </p>
          </div>
          <div className="rounded-2xl border border-[#F0E4DC] bg-white p-6">
            <h2 className="text-lg font-extrabold text-[#151515]">Need Help Anytime?</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#686868]">
              Raise order questions directly from your account inside the app or reach us via our{" "}
              <Link href="/contact" className="font-bold text-[#FF6B00] hover:underline">
                Contact Us
              </Link>{" "}
              page.
            </p>
          </div>
        </div>
      </section>

      <DownloadSection />
    </div>
  );
}
