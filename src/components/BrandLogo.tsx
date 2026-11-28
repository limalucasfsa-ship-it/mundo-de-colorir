import React from "react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  /** Versão clara para fundos escuros. */
  inverted?: boolean;
}

const SIZES = {
  sm: { icon: 42, top: "text-[0.95rem]", bottom: "text-[1.55rem]" },
  md: { icon: 54, top: "text-[1.1rem]", bottom: "text-[1.9rem]" },
  lg: { icon: 68, top: "text-[1.35rem]", bottom: "text-[2.4rem]" },
} as const;

const LETTER_COLORS = ["#F26B5B", "#F59E0B", "#63B8A8", "#3B82F6", "#8B5CF6", "#E2489A", "#F26B5B"];

export function BrandLogo({
  size = "md",
  showTagline = false,
  inverted = false,
}: BrandLogoProps) {
  const s = SIZES[size];

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={s.icon}
        height={s.icon}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-[0_4px_8px_rgba(28,25,23,0.12)]"
        aria-hidden="true"
      >
        {/* Paleta de pintura */}
        <path
          d="M32 5C16.5 5 5 16 5 30.5 5 44 15.5 57 30 57c5 0 7-3 7-6 0-4-3.5-5.5-3.5-9 0-3 2.5-5 6-5h6C55 37 59 32 59 25 59 13 47 5 32 5Z"
          fill="#FFF4DE"
          stroke="#E9A13B"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="19" cy="22" r="5.2" fill="#F26B5B" />
        <circle cx="31" cy="15" r="5.2" fill="#F59E0B" />
        <circle cx="44" cy="19" r="5.2" fill="#63B8A8" />
        <circle cx="16" cy="36" r="5.2" fill="#8B5CF6" />
        <circle cx="25" cy="47" r="4.2" fill="#3B82F6" />
        {/* Pincel */}
        <path
          d="M60 6 41.5 30.5"
          stroke="#8B5E34"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M41.8 29.2c-3.4.4-6 2.8-6.4 6.6-.2 1.7-.9 3-2.4 3.9 4 1 9.4-.3 11.3-4.7.8-1.9.3-4.3-2.5-5.8Z"
          fill="#E2489A"
        />
      </svg>
      <span className="leading-[0.95] font-brand">
        <span
          className={`block font-semibold tracking-tight ${s.top} ${
            inverted ? "text-white" : "text-[#2E1F6B]"
          }`}
        >
          Mundo de
        </span>
        <span className={`block font-bold tracking-tight ${s.bottom}`}>
          {"Colorir".split("").map((letter, i) => (
            <span key={i} style={{ color: LETTER_COLORS[i % LETTER_COLORS.length] }}>
              {letter}
            </span>
          ))}
        </span>
        {showTagline && (
          <span
            className={`block mt-1.5 text-xs font-sans font-medium ${
              inverted ? "text-white/70" : "text-[#57534E]"
            }`}
          >
            Menos telas, mais criatividade
          </span>
        )}
      </span>
    </span>
  );
}
