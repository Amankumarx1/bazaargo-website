import type { Metadata } from "next";
import { Store, CheckCircle2 } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Partner With BazaarGo",
  description:
    "Introduce your local grocery store, fast-food outlet, stationery shop, restaurant, or laundry business to BazaarGo through our merchant partnership inquiry form.",
  alternates: { canonical: "/partner" },
};

const ELIGIBLE_BUSINESSES = [
  "Grocery and kirana stores",
  "Fast-food outlets and snack kitchens",
  "Stationery, book, and office-supply shops",
  "Restaurants and regional kitchens",
  "Laundry, ironing, and dry-cleaning providers",
];

export default function PartnerPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF0E5] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#E95400]">
              <Store className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LOCAL BUSINESS PARTNERSHIP</span>
            </div>

            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#151515] sm:text-5xl">
              Bring Your Business Closer to Customers.
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#686868]">
              BazaarGo is built to help neighbourhood stores and local service providers reach customers inside their service area without building their own standalone app.
            </p>

            <div className="mt-8 rounded-2xl border border-[#F0E4DC] bg-white p-6">
              <h2 className="text-base font-extrabold text-[#151515]">Who Can Express Interest</h2>
              <ul className="mt-4 space-y-2.5">
                {ELIGIBLE_BUSINESSES.map((biz) => (
                  <li key={biz} className="flex items-center gap-2.5 text-sm text-[#151515]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#218B45]" aria-hidden="true" />
                    <span>{biz}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-[#F0E4DC] pt-4 text-xs leading-relaxed text-[#686868]">
                Merchant onboarding is reviewed by our operations team. Submit your store name, business category, city/locality, and contact details using the form to begin verification.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm
              defaultInquiryType="partner"
              heading="Merchant Partnership Expression of Interest"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
