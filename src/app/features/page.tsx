import type { Metadata } from "next";
import { FeaturesShowcaseSection } from "@/components/FeaturesShowcaseSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { DownloadSection } from "@/components/DownloadSection";

export const metadata: Metadata = {
  title: "App Features",
  description:
    "Explore BazaarGo Android app features including smart search, nearby discovery, simple cart checkout, order updates, saved addresses, favorites, and laundry booking.",
  alternates: { canonical: "/features" },
};

export default function FeaturesPage() {
  return (
    <div className="pt-8">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF6B00]">
          BAZAARGO ANDROID FEATURES
        </p>
        <h1 className="mt-2.5 text-4xl font-extrabold tracking-tight text-[#151515] sm:text-5xl">
          Built for Everyday Local Convenience.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#686868] sm:text-lg">
          Every workflow in BazaarGo is crafted for quick discovery, clean order management, and category-specific convenience.
        </p>
      </div>

      <FeaturesShowcaseSection />
      <WhyChooseSection />
      <DownloadSection />
    </div>
  );
}
