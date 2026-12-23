import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={`${
        isCenter ? "mx-auto max-w-3xl text-center" : "max-w-2xl text-left"
      } ${className}`}
    >
      {eyebrow && (
        <p
          className={`mb-3 text-xs font-semibold tracking-[0.14em] uppercase ${
            isDark ? "text-[#60A5FA]" : "text-[#2563EB]"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-heading text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[42px] lg:leading-[1.15] ${
          isDark ? "text-white" : "text-[#0F172A]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-slate-300" : "text-[#64748B]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
