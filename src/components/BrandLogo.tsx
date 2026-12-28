import { BUSINESS_CONFIG } from "@/config/business";

interface BrandLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

export function BrandLogo({ variant = "dark", compact = false }: BrandLogoProps) {
  const textColor = variant === "light" ? "text-[#FFFFFF]" : "text-[#242424]";
  const subColor = variant === "light" ? "text-[#E9D9B2]" : "text-[#C5A04B]";

  return (
    <a href="#home" className="group inline-flex items-center gap-3 focus:outline-none">
      {/* Sophisticated Golden Canopy / Wedding Pavilion Emblem */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 transition-transform duration-300 group-hover:scale-105 ${
          compact ? "h-9 w-9 sm:h-[42px] sm:w-[42px]" : "h-10 w-10 sm:h-12 sm:w-12"
        }`}
        aria-hidden="true"
      >
        <circle cx="24" cy="24" r="22" stroke="#C5A04B" strokeWidth="1.2" />
        <circle cx="24" cy="24" r="19" stroke="#E9D9B2" strokeWidth="0.6" />
        {/* Pavilion / Shamiyana Roof */}
        <path
          d="M24 10L11 20H37L24 10Z"
          stroke="#C5A04B"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M24 10V7M21 8.5L24 7L27 8.5"
          stroke="#D4AF62"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Pillars */}
        <path
          d="M15 20V34M33 20V34M24 20V25"
          stroke="#C5A04B"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Draped Arch */}
        <path
          d="M15 23C18.5 26 21.5 26 24 23C26.5 26 29.5 26 33 23"
          stroke="#D4AF62"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Base */}
        <path d="M12 34H36" stroke="#C5A04B" strokeWidth="1.4" strokeLinecap="round" />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif-luxury text-[12px] sm:text-[17px] font-semibold tracking-[0.14em] sm:tracking-[0.2em] ${textColor}`}
        >
          {BUSINESS_CONFIG.name.line1}
        </span>
        <span
          className={`font-serif-luxury text-[9px] sm:text-[12px] font-medium tracking-[0.16em] sm:tracking-[0.24em] mt-0.5 sm:mt-1 ${subColor}`}
        >
          {BUSINESS_CONFIG.name.line2}
        </span>
      </div>
    </a>
  );
}
