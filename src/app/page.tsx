import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, ShoppingBag, Sparkles } from "lucide-react";
import { HeroPhonePreview } from "@/components/HeroPhonePreview";
import { CategoryCardsSection } from "@/components/CategoryCardsSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { FeaturesShowcaseSection } from "@/components/FeaturesShowcaseSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { MerchantPartnershipSection } from "@/components/MerchantPartnershipSection";
import { DownloadSection } from "@/components/DownloadSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { MotionReveal } from "@/components/MotionReveal";
import { FAQ_ITEMS } from "@/lib/faq";
import { siteConfig, resolveActiveDownloadDestination } from "@/lib/site-config";

export default function HomePage() {
  const downloadTarget = resolveActiveDownloadDestination();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "BazaarGo",
    operatingSystem: "Android",
    applicationCategory: "ShoppingApplication",
    description:
      "BazaarGo brings groceries, fast food, stationery, food and restaurants, and laundry services from participating local businesses into one Android application.",
    url: siteConfig.siteUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* 2. Hero Section */}
      <section id="top" className="relative overflow-hidden pb-14 pt-10 sm:pb-20 sm:pt-14">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F0E4DC] bg-[#FFF0E5] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#E95400]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>YOUR LOCAL MARKETPLACE</span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#151515] sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
              Everything Nearby.
              <br />
              <span className="text-[#FF6B00]">One App.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#686868] sm:text-lg">
              From fresh groceries and delicious meals to stationery and laundry services, discover your everyday essentials and local services through one convenient application.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/download"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#FF6B00] px-7 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_rgba(255,107,0,0.26)] transition-all hover:-translate-y-0.5 hover:bg-[#E95400]"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                <span>Download for Android</span>
              </Link>

              <a
                href="#categories"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[#F0E4DC] bg-white px-7 py-3.5 text-base font-bold text-[#151515] transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00]"
              >
                <span>Explore Categories</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-4 text-sm font-medium text-[#686868]">
              Your everyday local marketplace, right at your fingertips.{" "}
              {downloadTarget.isAvailable ? (
                <span className="text-[#218B45]">
                  · Android {siteConfig.download.mode === "apk" ? `v${siteConfig.download.version}` : "Ready"}
                </span>
              ) : null}
            </p>
          </div>

          {/* Right Column: Illustrative App Preview + Finalized Logo */}
          <div className="lg:col-span-6">
            <HeroPhonePreview />
          </div>
        </div>
      </section>

      {/* 3. Brand Introduction Section */}
      <section id="about" className="border-y border-[#F0E4DC] bg-white py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <MotionReveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[#F0E4DC] bg-[#FFF0E5]/40 shadow-[0_14px_36px_rgba(21,21,21,0.06)]">
              <Image
                src="/images/intro-marketplace.png"
                alt="Warm local Indian marketplace counter with saffron shopping bag filled with fresh groceries"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF6B00]">
              INTRODUCING BAZAARGO
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#151515] sm:text-4xl">
              Your Neighbourhood Marketplace, Reimagined.
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#686868]">
              <p>BazaarGo brings everyday shopping and local services together in one place.</p>
              <p>
                Discover nearby grocery stores, explore restaurant menus, purchase stationery, order quick meals, and book laundry services through one convenient Android application.
              </p>
              <p>
                Our goal is to make local shopping simpler for customers while creating more digital opportunities for neighbourhood businesses.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#F0E4DC] bg-[#FFFAF6] px-6 py-3 text-sm font-bold text-[#151515] transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00]"
              >
                <ShoppingBag className="h-4 w-4 text-[#FF6B00]" aria-hidden="true" />
                <span>About BazaarGo</span>
              </Link>
              <span className="text-sm font-semibold text-[#151515]">
                {siteConfig.supportingMessage}
              </span>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* 4. Five Marketplace Categories */}
      <CategoryCardsSection />

      {/* 5. How It Works */}
      <HowItWorksSection />

      {/* 6. Application Feature Showcase */}
      <FeaturesShowcaseSection />

      {/* 7. Why Choose BazaarGo */}
      <WhyChooseSection />

      {/* 8. Local Business Partnership Section */}
      <MerchantPartnershipSection />

      {/* 9. App Download Section */}
      <DownloadSection />

      {/* 10. FAQ Section */}
      <section id="faq" className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF6B00]">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#151515] sm:text-4xl">
              Helpful Answers Before You Start
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-[#686868]">
              Clear, accurate details about categories, Android installation, location discovery, laundry bookings, and support.
            </p>
          </div>

          <div className="mt-10">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#FF6B00] hover:text-[#E95400]"
            >
              <span>Open dedicated FAQ page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
