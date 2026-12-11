import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Store, Smartphone, ShieldCheck } from "lucide-react";
import { DownloadSection } from "@/components/DownloadSection";

export const metadata: Metadata = {
  title: "About BazaarGo",
  description:
    "Learn how BazaarGo brings groceries, fast food, stationery, restaurants, and laundry services from neighbourhood businesses into one Android application.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF6B00]">
              ABOUT BAZAARGO
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#151515] sm:text-5xl">
              Your Neighbourhood Marketplace, Reimagined.
            </h1>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#686868]">
              <p>
                BazaarGo brings everyday shopping and local services together in one place — built around participating local businesses in your neighbourhood.
              </p>
              <p>
                Instead of switching between disconnected apps for kirana groceries, quick snacks, stationery supplies, restaurant meals, and laundry bookings, BazaarGo organizes all five categories inside one Android customer application.
              </p>
              <p>
                Our goal is to make local shopping simpler for customers while creating digital opportunities for independent local merchants to reach nearby households.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/categories"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-6 py-3 text-sm font-bold text-white hover:bg-[#E95400]"
              >
                <span>Explore 5 Categories</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/partner"
                className="inline-flex items-center gap-2 rounded-full border border-[#F0E4DC] bg-white px-6 py-3 text-sm font-bold text-[#151515] hover:border-[#FF6B00]"
              >
                <span>Partner With BazaarGo</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#F0E4DC] bg-white shadow-[0_14px_34px_rgba(21,21,21,0.06)]">
              <Image
                src="/images/intro-marketplace.png"
                alt="Neighbourhood local store counter with shopping bag filled with fresh groceries"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-[#F0E4DC] bg-white p-6">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0E5] text-[#FF6B00]">
              <Smartphone className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-extrabold text-[#151515]">Customer-First Android App</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#686868]">
              Search items, pin delivery addresses, track active orders, save favorite shops, and download itemized order invoices from one application.
            </p>
          </div>

          <div className="rounded-2xl border border-[#F0E4DC] bg-white p-6">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#218B45]/10 text-[#218B45]">
              <Store className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-extrabold text-[#151515]">Focused on Local Merchants</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#686868]">
              Designed to help independent grocery stores, eateries, stationery vendors, and laundry providers connect digitally with customers inside their service area.
            </p>
          </div>

          <div className="rounded-2xl border border-[#F0E4DC] bg-white p-6">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0E5] text-[#E95400]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-extrabold text-[#151515]">Transparent Platform Experience</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#686868]">
              Clear pricing breakdowns, category-tailored workflows, and straightforward customer support when an order needs attention.
            </p>
          </div>
        </div>
      </div>

      <DownloadSection />
    </div>
  );
}
