"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

interface QrCodeSvgProps {
  value: string;
  size?: number;
  label?: string;
}

export function QrCodeSvg({ value, size = 148, label = "Scan to open official Android download" }: QrCodeSvgProps) {
  const [svgMarkup, setSvgMarkup] = useState<string>("");

  useEffect(() => {
    let cancelled = false;
    if (!value) {
      setSvgMarkup("");
      return;
    }

    QRCode.toString(value, {
      type: "svg",
      margin: 1,
      width: size,
      color: {
        dark: "#151515",
        light: "#FFFFFF",
      },
    })
      .then((svg) => {
        if (!cancelled) setSvgMarkup(svg);
      })
      .catch(() => {
        if (!cancelled) setSvgMarkup("");
      });

    return () => {
      cancelled = true;
    };
  }, [value, size]);

  if (!value || !svgMarkup) return null;

  return (
    <div className="inline-flex flex-col items-center rounded-2xl border border-[#F0E4DC] bg-white p-3 shadow-sm">
      <div
        role="img"
        aria-label={label}
        style={{ width: size, height: size }}
        className="[&_svg]:h-full [&_svg]:w-full"
        dangerouslySetInnerHTML={{ __html: svgMarkup }}
      />
      <span className="mt-2 text-[11px] font-semibold text-[#686868]">Scan on Android</span>
    </div>
  );
}
