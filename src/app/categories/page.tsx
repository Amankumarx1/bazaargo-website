import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MARKETPLACE_CATEGORIES } from "@/lib/categories";
import { DownloadSection } from "@/components/DownloadSection";

export const metadata: Metadata = {
  title: "Marketplace Categories",
  description:
    "Explore BazaarGo's five local categories: Groceries, Fast Food, Stationery, Food and Restaurants, and Laundry Services.",
  alternates: { canonical: "/categories" },
};

export default function CategoriesPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF6B00]">
            FIVE CORE CATEGORIES
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#151515] sm:text-5xl">
            Everything Everyday Shopping &amp; Services Need.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#686868] sm:text-lg">
            Browse what participating neighbourhood stores and service providers offer across BazaarGo&apos;s five dedicated categories inside the Android app.
          </p>
        </div>

        <div className="mt-12 space-y-10">
          {MARKETPLACE_CATEGORIES.map((cat, index) => (
            <section
              key={cat.id}
              id={cat.slug}
              className="grid grid-cols-1 items-center gap-8 rounded-[28px] border border-[#F0E4DC] bg-white p-6 shadow-[0_8px_26px_rgba(21,21,21,0.04)] sm:p-8 lg:grid-cols-12"
            >
              <div className={`lg:col-span-5 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#FFF0E5]/50">
                  <Image
                    src={cat.imagePath}
                    alt={cat.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className={`lg:col-span-7 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF0E5] px-3 py-1 text-xs font-extrabold text-[#E95400]">
                  <span>CATEGORY {cat.number}</span>
                  <span>·</span>
                  <span>{cat.name}</span>
                </div>

                <h2 className="mt-3 text-2xl font-extrabold text-[#151515] sm:text-3xl">
                  {cat.headline}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#686868]">{cat.description}</p>
                <p className="mt-2 text-sm font-medium text-[#218B45]">{cat.workflowNote}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[#F0E4DC] bg-[#FFFAF6] px-3 py-1 text-xs font-semibold text-[#151515]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/categories/${cat.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#E95400]"
                  >
                    <span>{cat.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/download"
                    className="inline-flex items-center gap-2 rounded-full border border-[#F0E4DC] bg-[#FFFAF6] px-5 py-2.5 text-sm font-bold text-[#151515] hover:border-[#FF6B00]"
                  >
                    <span>Open in Android App</span>
                  </Link>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>

      <DownloadSection />
    </div>
  );
}
