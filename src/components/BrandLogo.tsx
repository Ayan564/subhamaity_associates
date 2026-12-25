import React from "react";
import Image from "next/image";
import { siteConfig } from "@/lib/siteConfig";

interface BrandLogoProps {
  /** "auto" adapts to light/dark theme; "dark" forces light text for permanently dark surfaces */
  variant?: "auto" | "dark";
  size?: "navbar" | "hero" | "footer" | "compact";
  scrolled?: boolean;
  showSubtitle?: boolean;
  priority?: boolean;
  className?: string;
}

export default function BrandLogo({
  variant = "auto",
  size = "navbar",
  scrolled = false,
  showSubtitle = false,
  priority = false,
  className = "",
}: BrandLogoProps) {
  const isDarkSurface = variant === "dark";

  const emblemClasses = {
    navbar: scrolled
      ? "w-[46px] h-[33px] sm:w-[54px] sm:h-[38px]"
      : "w-[48px] h-[34px] sm:w-[60px] sm:h-[42px]",
    hero: "w-[60px] h-[42px] sm:w-[74px] sm:h-[52px]",
    footer: "w-[66px] h-[47px]",
    compact: "w-[50px] h-[36px]",
  }[size];

  const primaryTextClasses = {
    navbar: scrolled
      ? "text-[13.5px] sm:text-[16px]"
      : "text-[14px] sm:text-[17.5px]",
    hero: "text-[19px] sm:text-[24px]",
    footer: "text-[20px] sm:text-[22px]",
    compact: "text-[15px]",
  }[size];

  const secondaryTextClasses = {
    navbar: "text-[9px] sm:text-[10.5px] tracking-[0.2em]",
    hero: "text-[11px] sm:text-[12.5px] tracking-[0.24em]",
    footer: "text-[11px] tracking-[0.22em]",
    compact: "text-[9.5px] tracking-[0.2em]",
  }[size];

  const primaryColor = isDarkSurface
    ? "text-white"
    : "text-[#0B2545] dark:text-white";

  const secondaryColor = isDarkSurface
    ? "text-sky-300"
    : "text-[#0E4D7B] dark:text-sky-300";

  const subtitleColor = isDarkSurface
    ? "text-slate-400"
    : "text-slate-500 dark:text-slate-400";

  const tileBorder = isDarkSurface
    ? "border-white/20 shadow-[0_8px_22px_-6px_rgba(2,6,23,0.65)]"
    : "border-[#0B2545]/12 dark:border-white/15 shadow-[0_6px_18px_-8px_rgba(11,37,69,0.28)] dark:shadow-[0_8px_22px_-6px_rgba(2,6,23,0.65)]";

  return (
    <div
      className={`inline-flex items-center gap-2.5 sm:gap-3 shrink-0 select-none ${className}`}
    >
      {/* SA Monogram Tile — 1.41:1 aspect crops excess top/bottom whitespace without touching left/right edges */}
      <div
        className={`relative overflow-hidden rounded-xl bg-white border transition-all duration-300 shrink-0 ${tileBorder} ${emblemClasses}`}
      >
        <Image
          src="/logo.png"
          alt={siteConfig.name}
          fill
          sizes="(max-width: 640px) 64px, 84px"
          priority={priority}
          unoptimized
          className="object-cover object-center"
        />
      </div>

      {/* Crisp Brand Wordmark */}
      <div className="flex flex-col leading-none text-left">
        <span
          className={`font-extrabold tracking-tight uppercase whitespace-nowrap transition-all duration-300 ${primaryColor} ${primaryTextClasses}`}
        >
          Subha Maity
        </span>

        {/* Thin tri-tone rule pulling navy, orange, and green from the SA logo */}
        <div
          className="h-[2.5px] w-full rounded-full my-1"
          style={{
            background:
              "linear-gradient(90deg, #0E4D7B 0%, #0E4D7B 60%, #F37021 60%, #F37021 80%, #4DB83C 80%, #4DB83C 100%)",
          }}
          aria-hidden="true"
        />

        <span
          className={`font-bold uppercase whitespace-nowrap ${secondaryColor} ${secondaryTextClasses}`}
        >
          &amp; Associates
        </span>

        {showSubtitle && (
          <span
            className={`text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase mt-1.5 whitespace-nowrap ${subtitleColor}`}
          >
            Tax &bull; GST &bull; Financial Advisory
          </span>
        )}
      </div>
    </div>
  );
}
