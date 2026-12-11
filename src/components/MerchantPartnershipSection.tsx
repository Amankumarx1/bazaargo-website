import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChefHat,
  Shirt,
  ShoppingBasket,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const MERCHANT_TYPES = [
  { name: "Grocery & Kirana Stores", Icon: ShoppingBasket, color: "text-[#218B45] bg-[#218B45]/10" },
  { name: "Fast-Food Outlets", Icon: UtensilsCrossed, color: "text-[#FF6B00] bg-[#FFF0E5]" },
  { name: "Stationery Shops", Icon: BookOpen, color: "text-[#151515] bg-[#F0E4DC]/70" },
  { name: "Local Restaurants", Icon: ChefHat, color: "text-[#E95400] bg-[#FFF0E5]" },
  { name: "Laundry Providers", Icon: Shirt, color: "text-[#218B45] bg-[#218B45]/10" },
];

export function MerchantPartnershipSection() {
  const partnerHref = siteConfig.contact.merchantContactUrl || "/partner";

  return (
    <section id="partner" className="py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] border border-[#F0E4DC] bg-white p-6 shadow-[0_10px_34px_rgba(21,21,21,0.05)] sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF0E5] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#E95400]">
                <Store className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Merchant Partnerships</span>
              </div>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#151515] sm:text-4xl">
                Are You a Local Business Owner?
              </h2>
              <p className="mt-2 text-lg font-bold text-[#FF6B00]">
                Bring Your Business Closer to Customers.
              </p>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#686868]">
                BazaarGo aims to help local grocery stores, restaurants, stationery shops, fast-food outlets, and laundry providers establish a digital presence and reach customers in their service areas.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href={partnerHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#151515] px-7 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#FF6B00]"
                >
                  <span>Partner With BazaarGo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span className="text-xs font-medium text-[#686868]">
                  Submit a partnership expression of interest for review by our onboarding team.
                </span>
              </div>
            </div>

            {/* 5 Merchant Types Visual Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
              {MERCHANT_TYPES.map(({ name, Icon, color }) => (
                <div
                  key={name}
                  className="flex items-center gap-3 rounded-2xl border border-[#F0E4DC] bg-[#FFFAF6] p-3.5"
                >
                  <div className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${color}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-bold text-[#151515]">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
