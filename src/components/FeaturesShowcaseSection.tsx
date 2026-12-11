import {
  BookmarkCheck,
  CalendarClock,
  ClipboardList,
  Compass,
  Heart,
  Search,
  ShoppingCart,
  UserCheck,
} from "lucide-react";
import { MotionReveal } from "@/components/MotionReveal";

const FEATURES = [
  {
    title: "Smart Search",
    description:
      "Find products, stores, restaurants, and services through a convenient search experience.",
    Icon: Search,
    accent: "text-[#FF6B00] bg-[#FFF0E5]",
  },
  {
    title: "Nearby Discovery",
    description: "Explore businesses that serve your selected location.",
    Icon: Compass,
    accent: "text-[#218B45] bg-[#218B45]/10",
  },
  {
    title: "Easy Shopping",
    description: "Manage products, quantities, and selections through a simple cart.",
    Icon: ShoppingCart,
    accent: "text-[#FF6B00] bg-[#FFF0E5]",
  },
  {
    title: "Order Management",
    description: "View current orders, past purchases, and available order updates.",
    Icon: ClipboardList,
    accent: "text-[#151515] bg-[#F0E4DC]/65",
  },
  {
    title: "Saved Addresses",
    description: "Manage the delivery locations you use regularly.",
    Icon: BookmarkCheck,
    accent: "text-[#218B45] bg-[#218B45]/10",
  },
  {
    title: "Favorites",
    description: "Save your preferred products and stores for easy access.",
    Icon: Heart,
    accent: "text-[#E95400] bg-[#FFF0E5]",
  },
  {
    title: "Customer Profile",
    description: "Manage personal information, preferences, addresses, and account settings.",
    Icon: UserCheck,
    accent: "text-[#151515] bg-[#F0E4DC]/65",
  },
  {
    title: "Category-Specific Booking",
    description: "Shop for products or schedule laundry services through workflows designed for each category.",
    Icon: CalendarClock,
    accent: "text-[#FF6B00] bg-[#FFF0E5]",
  },
];

export function FeaturesShowcaseSection() {
  return (
    <section id="features" className="py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF6B00]">
            APPLICATION FEATURES
          </p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#151515] sm:text-4xl">
            Everything You Need. Right in Your Pocket.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#686868]">
            Purpose-built mobile workflows inside the BazaarGo Android app for discovering local shops, placing orders, and booking services cleanly.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ title, description, Icon, accent }, idx) => (
            <MotionReveal
              key={title}
              delay={idx * 0.04}
              className="flex flex-col rounded-2xl border border-[#F0E4DC] bg-white p-6 shadow-[0_4px_18px_rgba(21,21,21,0.035)] transition-all hover:-translate-y-0.5 hover:border-[#FF6B00]/40 hover:shadow-[0_10px_28px_rgba(255,107,0,0.08)]"
            >
              <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${accent}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-extrabold text-[#151515]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#686868]">{description}</p>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
