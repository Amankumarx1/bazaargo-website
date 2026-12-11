import {
  BellRing,
  CheckCircle2,
  Grid2x2,
  Headphones,
  MapPinned,
  SearchCheck,
} from "lucide-react";

const BENEFITS = [
  {
    title: "Multiple Categories",
    description: "Explore five everyday product and service categories.",
    Icon: Grid2x2,
  },
  {
    title: "Local Discovery",
    description: "Find participating businesses that serve your location.",
    Icon: MapPinned,
  },
  {
    title: "Easy Search",
    description: "Find products, stores, and services without unnecessary browsing.",
    Icon: SearchCheck,
  },
  {
    title: "Simple Ordering",
    description: "Manage selected products and service bookings in one place.",
    Icon: CheckCircle2,
  },
  {
    title: "Order Updates",
    description: "View available order status information through your account.",
    Icon: BellRing,
  },
  {
    title: "Support",
    description: "Access help and support for your shopping and bookings.",
    Icon: Headphones,
  },
];

export function WhyChooseSection() {
  return (
    <section className="border-y border-[#F0E4DC] bg-[#FFF0E5]/45 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#E95400]">
            WHY CHOOSE BAZAARGO
          </p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#151515] sm:text-4xl">
            More Convenience. Less Switching.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#686868]">
            BazaarGo brings multiple everyday shopping and service categories together, helping customers discover local businesses through one application.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="flex items-start gap-4 rounded-2xl border border-[#F0E4DC] bg-white p-6 shadow-[0_4px_16px_rgba(21,21,21,0.03)]"
            >
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E5] text-[#FF6B00]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#151515]">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#686868]">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
