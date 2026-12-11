import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Download } from "lucide-react";
import { MARKETPLACE_CATEGORIES, getCategoryBySlug } from "@/lib/categories";
import { DownloadSection } from "@/components/DownloadSection";

interface CategoryDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return MARKETPLACE_CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: CategoryDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category Not Found" };

  return {
    title: `${category.name} on BazaarGo`,
    description: category.description,
    alternates: { canonical: `/categories/${category.slug}` },
  };
}

export default async function CategoryDetailPage({ params }: CategoryDetailProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const otherCategories = MARKETPLACE_CATEGORIES.filter((c) => c.slug !== category.slug);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/categories"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#686868] transition-colors hover:text-[#FF6B00]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to all categories</span>
        </Link>

        <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[#FFF0E5] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#E95400]">
              CATEGORY {category.number} · {category.name}
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#151515] sm:text-5xl">
              {category.headline}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#686868] sm:text-lg">
              {category.description}
            </p>
            <p className="mt-3 rounded-2xl border border-[#218B45]/25 bg-[#218B45]/10 px-4 py-3 text-sm font-medium text-[#151515]">
              {category.workflowNote}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/download"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(255,107,0,0.24)] hover:bg-[#E95400]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Order via Android App</span>
              </Link>
              <Link
                href="/partner"
                className="inline-flex items-center gap-2 rounded-full border border-[#F0E4DC] bg-white px-6 py-3.5 text-sm font-bold text-[#151515] hover:border-[#FF6B00]"
              >
                <span>Register a {category.name} Store</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#F0E4DC] bg-white shadow-[0_16px_40px_rgba(21,21,21,0.06)]">
              <Image
                src={category.imagePath}
                alt={category.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Available Products & Services */}
        <div className="mt-14 rounded-3xl border border-[#F0E4DC] bg-white p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-[#151515]">
            Examples Available Under {category.name}
          </h2>
          <p className="mt-1 text-sm text-[#686868]">
            Actual stock, variants, and availability depend on participating local businesses in your selected area.
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {category.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 rounded-xl border border-[#F0E4DC] bg-[#FFFAF6] px-4 py-3 text-sm font-semibold text-[#151515]"
              >
                <Check className="h-4 w-4 shrink-0 text-[#218B45]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Explore Other Categories */}
        <div className="mt-14">
          <h2 className="text-xl font-extrabold text-[#151515]">Explore Other Categories</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherCategories.map((other) => (
              <Link
                key={other.id}
                href={`/categories/${other.slug}`}
                className="rounded-2xl border border-[#F0E4DC] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#FF6B00]"
              >
                <div className="text-xs font-extrabold text-[#FF6B00]">CATEGORY {other.number}</div>
                <div className="mt-1 text-base font-extrabold text-[#151515]">{other.name}</div>
                <p className="mt-1 line-clamp-2 text-xs text-[#686868]">{other.headline}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <DownloadSection />
    </div>
  );
}
