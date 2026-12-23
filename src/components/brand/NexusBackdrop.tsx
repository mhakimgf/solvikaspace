import React from "react";

interface NexusBackdropProps {
  variant?: "light" | "dark";
  className?: string;
}

export function NexusBackdrop({
  variant = "light",
  className = "",
}: NexusBackdropProps) {
  const strokeColor = variant === "dark" ? "#60A5FA" : "#2563EB";
  const ringOpacity = variant === "dark" ? 0.16 : 0.1;

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg
        className="absolute -right-24 -top-24 h-[520px] w-[520px] opacity-80"
        viewBox="0 0 520 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="260"
          cy="260"
          r="210"
          stroke={strokeColor}
          strokeOpacity={ringOpacity}
          strokeDasharray="6 8"
          strokeWidth="1.25"
        />
        <circle
          cx="260"
          cy="260"
          r="150"
          stroke={strokeColor}
          strokeOpacity={ringOpacity * 1.2}
          strokeWidth="1"
        />
        <ellipse
          cx="260"
          cy="260"
          rx="235"
          ry="92"
          transform="rotate(-24 260 260)"
          stroke={strokeColor}
          strokeOpacity={ringOpacity * 1.5}
          strokeWidth="1.25"
        />
        <ellipse
          cx="260"
          cy="260"
          rx="225"
          ry="84"
          transform="rotate(32 260 260)"
          stroke={strokeColor}
          strokeOpacity={ringOpacity * 1.2}
          strokeDasharray="5 6"
          strokeWidth="1.25"
        />
        <circle cx="96" cy="182" r="4" fill={strokeColor} fillOpacity={ringOpacity * 3} />
        <circle cx="422" cy="336" r="4" fill={strokeColor} fillOpacity={ringOpacity * 3} />
        <circle cx="260" cy="260" r="6" fill={strokeColor} fillOpacity={ringOpacity * 2.5} />
      </svg>
    </div>
  );
}
