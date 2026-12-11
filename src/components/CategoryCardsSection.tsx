import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChefHat,
  Shirt,
  ShoppingBasket,
  UtensilsCrossed,
} from "lucide-react";
import { MARKETPLACE_CATEGORIES, type CategorySpec } from "@/lib/categories";
import { MotionReveal } from "@/components/MotionReveal";

function CategoryIcon({ slug }: { slug: CategorySpec["slug"] }) {
  switch (slug) {
    case "groceries":
      return <ShoppingBasket className="h-5 w-5 text-[#218B45]" aria-hidden="true" />;
    case "fast-food":
      return <UtensilsCrossed className="h-5 w-5 text-[#FF6B00]" aria-hidden="true" />;
    case "stationery":
      return <BookOpen className="h-5 w-5 text-[#151515]" aria-hidden="true" />;
    case "restaurants":
      return <ChefHat className="h-5 w-5 text-[#E95400]" aria-hidden="true" />;
    case "laundry":
      return <Shirt className="h-5 w-5 text-[#218B45]" aria-hidden="true" />;
  }
}

export function CategoryCardsSection() {
  return (
    <section id="categories" className="py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF6B00]">
              FIVE MARKETPLACE CATEGORIES
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#151515] sm:text-4xl">
              Everyday Categories Built Into One App.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#686868]">
              Each category on BazaarGo has dedicated store listings, item details, and ordering workflows suited to what you need.
            </p>
          </div>
          <Link
            href="/categories"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#FF6B00] transition-colors hover:text-[#E95400]"
          >
            <span>View all 5 categories</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile horizontal scroll hint + Desktop responsive grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MARKETPLACE_CATEGORIES.map((cat, idx) => {
            const isGreen = cat.accentStyle === "green" || cat.slug === "laundry";
            const badgeBg = isGreen ? "bg-[#218B45]/10 text-[#218B45]" : "bg-[#FFF0E5] text-[#E95400]";

            return (
              <MotionReveal
                key={cat.id}
                delay={idx * 0.05}
                className={`group flex flex-col overflow-hidden rounded-3xl border border-[#F0E4DC] bg-white shadow-[0_6px_24px_rgba(21,21,21,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#FF6B00]/45 hover:shadow-[0_14px_34px_rgba(255,107,0,0.10)] ${
                  idx === 3 ? "lg:col-span-1" : ""
                }`}
              >
                {/* Category Photo */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFF0E5]/50">
                  <Image
                    src={cat.imagePath}
                    alt={cat.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-extrabold text-[#151515] shadow-sm backdrop-blur-sm">
                    <CategoryIcon slug={cat.slug} />
                    <span>{cat.number} · {cat.name}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${badgeBg}`}>
                      {cat.name}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-extrabold leading-snug text-[#151515]">
                    {cat.headline}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#686868]">
                    {cat.description}
                  </p>

                  {/* Product / Service Examples */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cat.highlights.slice(0, 8).map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-[#F0E4DC] bg-[#FFFAF6] px-2.5 py-1 text-xs font-medium text-[#151515]"
                      >
                        {item}
                      </span>
                    ))}
                    {cat.highlights.length > 8 ? (
                      <span className="rounded-lg bg-[#FFF0E5] px-2.5 py-1 text-xs font-semibold text-[#E95400]">
                        +{cat.highlights.length - 8} more
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      href={`/categories/${cat.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#F0E4DC] bg-[#FFFAF6] px-5 py-3 text-sm font-bold text-[#151515] transition-colors group-hover:border-[#FF6B00] group-hover:bg-[#FF6B00] group-hover:text-white"
                    >
                      <span>{cat.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
