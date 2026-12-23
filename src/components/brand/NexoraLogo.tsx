import React from "react";

interface NexoraLogoProps {
  variant?: "light" | "dark";
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 28, text: "text-lg" },
  md: { icon: 34, text: "text-xl" },
  lg: { icon: 42, text: "text-2xl" },
};

export function NexoraLogo({
  variant = "light",
  showWordmark = true,
  size = "md",
  className = "",
}: NexoraLogoProps) {
  const { icon, text } = SIZE_MAP[size];
  const isDarkSurface = variant === "dark";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="42"
          height="42"
          rx="11"
          fill={isDarkSurface ? "#172554" : "#F8FAFC"}
          stroke={isDarkSurface ? "#60A5FA" : "#2563EB"}
          strokeOpacity={isDarkSurface ? 0.4 : 0.25}
          strokeWidth="1.25"
        />
        {/* Lower-left faceted modular crystal */}
        <path
          d="M11 14L17 10.5V26.5L27 32L21 35.5L11 29.8V14Z"
          fill={isDarkSurface ? "#60A5FA" : "#93C5FD"}
          fillOpacity="0.88"
        />
        <path
          d="M11 14L17 10.5L27 26.8L21 30.2L11 14Z"
          fill="#2563EB"
        />
        {/* Upper-right faceted modular crystal */}
        <path
          d="M33 30L27 33.5V17.5L17 12L23 8.5L33 14.2V30Z"
          fill={isDarkSurface ? "#93C5FD" : "#60A5FA"}
          fillOpacity="0.72"
        />
        <path
          d="M33 30L27 33.5L17 17.2L23 13.8L33 30Z"
          fill={isDarkSurface ? "#3B82F6" : "#1D4ED8"}
        />
        {/* Central Nexus point */}
        <circle cx="22" cy="22" r="3.2" fill="#FFFFFF" />
        <circle cx="22" cy="22" r="1.5" fill="#2563EB" />
      </svg>
      {showWordmark && (
        <span
          className={`font-heading font-bold tracking-tight ${text} ${
            isDarkSurface ? "text-white" : "text-[#0F172A]"
          }`}
        >
          Nexora
          <span className={isDarkSurface ? "text-[#60A5FA]" : "text-[#2563EB]"}>
            Space
          </span>
        </span>
      )}
    </span>
  );
}
