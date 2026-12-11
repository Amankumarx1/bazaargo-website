import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/lib/site-config";

export const viewport: Viewport = {
  themeColor: "#FF6B00",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "BazaarGo — Everything Nearby. One App.",
    template: "%s | BazaarGo",
  },
  description:
    "Discover groceries, fast food, stationery, restaurants, and laundry services through BazaarGo, your local marketplace app.",
  keywords: [
    "BazaarGo",
    "local shopping app",
    "grocery shopping app",
    "restaurant ordering app",
    "nearby stationery stores",
    "laundry booking app",
    "local marketplace",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.siteUrl,
    siteName: "BazaarGo",
    title: "BazaarGo — Everything Nearby. One App.",
    description:
      "Discover groceries, fast food, stationery, restaurants, and laundry services through BazaarGo, your local marketplace app.",
    images: [
      {
        url: "/images/bazaargo-logo.png",
        width: 512,
        height: 512,
        alt: "BazaarGo official logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "BazaarGo — Everything Nearby. One App.",
    description:
      "Shop groceries, fast food, stationery, restaurant meals, and laundry services from nearby local businesses.",
    images: ["/images/bazaargo-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[#FFFAF6] text-[#151515] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#FF6B00] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
