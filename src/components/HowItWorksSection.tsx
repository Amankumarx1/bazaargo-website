import { Download, MapPin, PackageCheck, ShoppingBag } from "lucide-react";
import { MotionReveal } from "@/components/MotionReveal";

const STEPS = [
  {
    number: "01",
    title: "Download the App",
    description: "Get BazaarGo on your Android smartphone.",
    Icon: Download,
  },
  {
    number: "02",
    title: "Select Your Location",
    description: "Choose your delivery address and find businesses serving your area.",
    Icon: MapPin,
  },
  {
    number: "03",
    title: "Explore and Order",
    description: "Browse categories, discover stores, select products, or book services.",
    Icon: ShoppingBag,
  },
  {
    number: "04",
    title: "Track Your Order",
    description: "Follow available order updates from your account.",
    Icon: PackageCheck,
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="border-y border-[#F0E4DC] bg-white py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF6B00]">
            HOW IT WORKS
          </p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#151515] sm:text-4xl">
            Getting Started Is Simple.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#686868]">
            Find what you need and explore your neighbourhood marketplace in a few simple steps.
          </p>
        </div>

        <div className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Desktop connecting rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-12 right-12 top-11 hidden h-[2px] bg-[#F0E4DC] lg:block"
          />

          {STEPS.map(({ number, title, description, Icon }, index) => (
            <MotionReveal
              key={number}
              delay={index * 0.06}
              className="relative flex flex-col rounded-2xl border border-[#F0E4DC] bg-[#FFFAF6] p-6 shadow-[0_4px_16px_rgba(21,21,21,0.03)]"
            >
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF6B00] text-white shadow-[0_8px_18px_rgba(255,107,0,0.22)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-extrabold tracking-widest text-[#E95400]">
                  STEP {number}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-extrabold text-[#151515]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#686868]">{description}</p>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
