import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "header" | "footer" | "compact";
  href?: string;
}

export function BrandLogo({ variant = "header", href = "/" }: BrandLogoProps) {
  const isFooter = variant === "footer";
  const imgSize = variant === "compact" ? 34 : 40;

  const content = (
    <span className="inline-flex items-center gap-2.5 select-none">
      <Image
        src="/images/bazaargo-logo.png"
        alt="BazaarGo official shopping bag logo"
        width={imgSize}
        height={imgSize}
        priority={variant !== "footer"}
        className="h-auto w-auto object-contain drop-shadow-[0_4px_10px_rgba(255,107,0,0.22)]"
        style={{ width: imgSize, height: imgSize }}
      />
      <span
        className={`text-xl font-extrabold tracking-tight ${
          isFooter ? "text-white" : "text-[#151515]"
        }`}
      >
        Bazaar<span className="text-[#FF6B00]">Go</span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} className="inline-flex items-center rounded-lg focus-visible:outline-[#FF6B00]">
      {content}
    </Link>
  );
}
