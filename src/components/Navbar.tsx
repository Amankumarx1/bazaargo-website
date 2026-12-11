"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

const NAV_ITEMS = [
  { label: "Home", href: "/", sectionId: "top" },
  { label: "About", href: "/#about", sectionId: "about", routeMatch: "/about" },
  { label: "Categories", href: "/#categories", sectionId: "categories", routeMatch: "/categories" },
  { label: "How It Works", href: "/#how-it-works", sectionId: "how-it-works", routeMatch: "/how-it-works" },
  { label: "Features", href: "/#features", sectionId: "features", routeMatch: "/features" },
  { label: "Contact", href: "/contact", sectionId: "contact", routeMatch: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("top");

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = ["top", "about", "categories", "how-it-works", "features", "partner", "download", "faq"];
    const handleScroll = () => {
      const scrollY = window.scrollY + 130;
      let current = "top";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveHash(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const isNavItemActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (pathname === "/") {
      return activeHash === item.sectionId;
    }
    if (item.href === "/" && pathname === "/") return true;
    return item.routeMatch ? pathname.startsWith(item.routeMatch) : false;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#F0E4DC] bg-[#FFFAF6]/92 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo + Brand Name */}
        <div className="flex items-center">
          <div className="hidden sm:block">
            <BrandLogo variant="header" />
          </div>
          <div className="sm:hidden">
            <BrandLogo variant="compact" />
          </div>
        </div>

        {/* Center: Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active ? "text-[#FF6B00]" : "text-[#151515]/80 hover:text-[#FF6B00]"
                }`}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 -bottom-[1px] h-[2.5px] rounded-full bg-[#FF6B00]"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Right: Download CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/download"
            className="hidden items-center gap-2 rounded-full bg-[#FF6B00] px-5 py-2.5 text-sm font-bold text-white shadow-[0_6px_18px_rgba(255,107,0,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#E95400] sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download App</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#F0E4DC] bg-white text-[#151515] transition-colors hover:border-[#FF6B00] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#F0E4DC] bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-semibold transition-colors ${
                    active
                      ? "bg-[#FFF0E5] text-[#E95400]"
                      : "text-[#151515] hover:bg-[#FFFAF6] hover:text-[#FF6B00]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? <span className="h-2 w-2 rounded-full bg-[#FF6B00]" aria-hidden="true" /> : null}
                </Link>
              );
            })}
            <div className="mt-3 border-t border-[#F0E4DC] pt-3">
              <Link
                href="/download"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-5 py-3 text-base font-bold text-white shadow-[0_8px_20px_rgba(255,107,0,0.24)] hover:bg-[#E95400]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download App</span>
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
