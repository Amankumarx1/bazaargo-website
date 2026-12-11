"use client";

import { useState } from "react";
import Image from "next/image";
import {
  MapPin,
  Search,
  ShoppingBasket,
  UtensilsCrossed,
  BookOpen,
  ChefHat,
  Shirt,
  PackageCheck,
} from "lucide-react";

type PreviewTab = "explore" | "cart" | "orders";

export function HeroPhonePreview() {
  const [tab, setTab] = useState<PreviewTab>("explore");

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      {/* Subtle soft orange gradient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[40px] bg-gradient-to-br from-[#FFF0E5] via-[#FFFAF6] to-[#FFE0C9] opacity-90 blur-xl"
      />

      {/* Android Smartphone Mockup */}
      <div className="relative z-10 rounded-[38px] border-[7px] border-[#151515] bg-white p-3.5 shadow-[0_24px_60px_rgba(21,21,21,0.14)]">
        {/* Camera speaker bar */}
        <div className="mx-auto mb-2.5 flex w-24 items-center justify-center rounded-full bg-[#151515] py-1">
          <span className="h-1.5 w-10 rounded-full bg-white/25" />
        </div>

        {/* App Header inside Mockup */}
        <div className="mb-3 flex items-center justify-between rounded-2xl bg-[#FFF0E5] px-3 py-2.5">
          <div className="flex items-center gap-2">
            <Image
              src="/images/bazaargo-logo.png"
              alt="BazaarGo icon"
              width={28}
              height={28}
              className="h-7 w-7 object-contain"
            />
            <div>
              <div className="text-xs font-extrabold text-[#151515]">BazaarGo Android</div>
              <div className="flex items-center gap-1 text-[10px] font-semibold text-[#686868]">
                <MapPin className="h-2.5 w-2.5 text-[#FF6B00]" aria-hidden="true" />
                <span>Selected neighbourhood pin</span>
              </div>
            </div>
          </div>
          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#E95400] shadow-xs">
            Illustrative UI
          </span>
        </div>

        {/* Interactive Tab Bar */}
        <div
          role="tablist"
          aria-label="Illustrative App Screens"
          className="mb-3 grid grid-cols-3 gap-1 rounded-full bg-[#FFFAF6] p-1 border border-[#F0E4DC]"
        >
          {[
            { id: "explore" as const, label: "Categories" },
            { id: "cart" as const, label: "Cart & COD" },
            { id: "orders" as const, label: "Orders & QR" },
          ].map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`relative z-20 cursor-pointer rounded-full px-2 py-1.5 text-[11px] font-bold transition-colors ${
                  active ? "bg-[#FF6B00] text-white" : "text-[#686868] hover:text-[#151515]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Mockup Viewport */}
        <div className="min-h-[300px] space-y-2.5">
          {tab === "explore" ? (
            <>
              <div className="flex items-center gap-2 rounded-xl border border-[#F0E4DC] bg-[#FFFAF6] px-3 py-2 text-xs text-[#686868]">
                <Search className="h-3.5 w-3.5 text-[#FF6B00]" aria-hidden="true" />
                <span>Search groceries, food, stationery, laundry…</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-xl border border-[#F0E4DC] bg-[#FFFAF6] p-2.5">
                  <ShoppingBasket className="h-4 w-4 text-[#218B45]" aria-hidden="true" />
                  <div className="mt-1.5 text-xs font-bold text-[#151515]">Groceries</div>
                  <div className="text-[10px] text-[#686868]">Produce, dairy, staples</div>
                </div>
                <div className="rounded-xl border border-[#F0E4DC] bg-[#FFFAF6] p-2.5">
                  <UtensilsCrossed className="h-4 w-4 text-[#FF6B00]" aria-hidden="true" />
                  <div className="mt-1.5 text-xs font-bold text-[#151515]">Fast Food</div>
                  <div className="text-[10px] text-[#686868]">Burgers, rolls, snacks</div>
                </div>
                <div className="rounded-xl border border-[#F0E4DC] bg-[#FFFAF6] p-2.5">
                  <BookOpen className="h-4 w-4 text-[#151515]" aria-hidden="true" />
                  <div className="mt-1.5 text-xs font-bold text-[#151515]">Stationery</div>
                  <div className="text-[10px] text-[#686868]">Notebooks, pens, art</div>
                </div>
                <div className="rounded-xl border border-[#F0E4DC] bg-[#FFFAF6] p-2.5">
                  <ChefHat className="h-4 w-4 text-[#E95400]" aria-hidden="true" />
                  <div className="mt-1.5 text-xs font-bold text-[#151515]">Restaurants</div>
                  <div className="text-[10px] text-[#686868]">Thalis, biryani, meals</div>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-[#F0E4DC] bg-[#FFF0E5]/70 p-2.5">
                <div className="flex items-center gap-2">
                  <Shirt className="h-4 w-4 text-[#E95400]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-bold text-[#151515]">Laundry Services</div>
                    <div className="text-[10px] text-[#686868]">Pickup slot &amp; garment care</div>
                  </div>
                </div>
                <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#151515]">
                  Book
                </span>
              </div>
            </>
          ) : null}

          {tab === "cart" ? (
            <div className="space-y-2.5">
              <div className="rounded-xl border border-[#F0E4DC] bg-[#FFFAF6] p-3">
                <div className="text-[11px] font-bold uppercase tracking-wide text-[#686868]">
                  Illustrative Order Summary
                </div>
                <div className="mt-2 space-y-1.5 text-xs text-[#151515]">
                  <div className="flex justify-between">
                    <span>Selected store items</span>
                    <span className="font-semibold">Calculated in-app</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fulfillment option</span>
                    <span className="font-semibold text-[#218B45]">Delivery or Self-Pickup</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Payment mode</span>
                    <span className="font-semibold text-[#FF6B00]">Cash on Delivery</span>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-[#218B45]/25 bg-[#218B45]/10 p-3 text-xs text-[#151515]">
                <div className="font-bold text-[#218B45]">Transparent Bill Breakdown</div>
                <p className="mt-1 text-[11px] text-[#686868]">
                  Review subtotal, applicable delivery or platform charges, discounts, and downloadable PDF invoice directly in the app.
                </p>
              </div>
            </div>
          ) : null}

          {tab === "orders" ? (
            <div className="space-y-2.5">
              <div className="rounded-xl border border-[#F0E4DC] bg-[#FFFAF6] p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#151515]">Order Status &amp; Updates</span>
                  <span className="rounded-full bg-[#218B45]/15 px-2 py-0.5 text-[10px] font-bold text-[#218B45]">
                    Active
                  </span>
                </div>
                <div className="mt-2.5 space-y-1.5 text-[11px] text-[#686868]">
                  <div className="flex items-center gap-2 text-[#151515]">
                    <PackageCheck className="h-3.5 w-3.5 text-[#218B45]" aria-hidden="true" />
                    <span>Confirmed → Preparing → Ready / Dispatched</span>
                  </div>
                  <p>Follow order updates, view saved addresses, reorder items, or raise support tickets from your account.</p>
                </div>
              </div>
              <div className="rounded-xl border border-[#F0E4DC] bg-white p-3 text-center">
                <div className="text-xs font-bold text-[#151515]">Doorstep Verification</div>
                <p className="mt-1 text-[11px] text-[#686868]">
                  Show your in-app delivery QR or PIN at handoff to confirm completion.
                </p>
              </div>
            </div>
          ) : null}
        </div>

        {/* Footer note explicitly identifying mockup */}
        <div className="mt-3 border-t border-[#F0E4DC] pt-2 text-center text-[10px] font-medium text-[#686868]">
          Illustrative Android interface preview · Features shown match live app workflows
        </div>
      </div>
    </div>
  );
}
