import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { DownloadSection } from "@/components/DownloadSection";
import { FAQ_ITEMS } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about BazaarGo categories, downloading the Android app, local discovery, laundry booking, support, and account deletion.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF6B00]">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#151515] sm:text-5xl">
            How Can We Help?
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[#686868]">
            Everything you need to know about shopping, ordering food, booking laundry, partnering, or managing your account on BazaarGo.
          </p>
        </div>

        <div className="mt-10">
          <FaqAccordion items={FAQ_ITEMS} />
        </div>

        <div className="mt-10 rounded-2xl border border-[#F0E4DC] bg-white p-6 text-center">
          <h2 className="text-lg font-extrabold text-[#151515]">Still have a question?</h2>
          <p className="mt-1 text-sm text-[#686868]">
            Contact our team directly and we will respond as soon as possible.
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center justify-center rounded-full bg-[#FF6B00] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#E95400]"
          >
            Go to Contact Us
          </Link>
        </div>
      </div>

      <DownloadSection />
    </div>
  );
}
