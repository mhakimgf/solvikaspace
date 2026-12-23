import React from "react";

interface SolvikaLogoProps {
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

export function SolvikaLogo({
  variant = "light",
  showWordmark = true,
  size = "md",
  className = "",
}: SolvikaLogoProps) {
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
        {/* Interlocking modular crystal S-nexus geometry */}
        <path
          d="M12 15.5L22 9.5L32 15.5L26.5 18.8L22 16.1L17.5 18.8L25.5 23.6L22 25.7L12 19.8V15.5Z"
          fill="#2563EB"
        />
        <path
          d="M32 28.5L22 34.5L12 28.5L17.5 25.2L22 27.9L26.5 25.2L18.5 20.4L22 18.3L32 24.2V28.5Z"
          fill={isDarkSurface ? "#60A5FA" : "#1D4ED8"}
        />
        <path
          d="M12 19.8L22 25.7L22 27.9L12 22V19.8Z"
          fill={isDarkSurface ? "#93C5FD" : "#60A5FA"}
          fillOpacity="0.85"
        />
        {/* Central Nexus node */}
        <circle cx="22" cy="22" r="3.2" fill="#FFFFFF" />
        <circle cx="22" cy="22" r="1.5" fill="#2563EB" />
      </svg>
      {showWordmark && (
        <span
          className={`font-heading font-bold tracking-tight ${text} ${
            isDarkSurface ? "text-white" : "text-[#0F172A]"
          }`}
        >
          Solvika
          <span className={isDarkSurface ? "text-[#60A5FA]" : "text-[#2563EB]"}>
            Space
          </span>
        </span>
      )}
    </span>
  );
}
