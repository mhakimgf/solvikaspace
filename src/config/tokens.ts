/**
 * Centralized Design Tokens: Clarity Blue System
 * Mirrors CSS custom properties declared in src/app/globals.css
 */
export const designTokens = {
  colors: {
    primaryBlue: "#2563EB",
    primaryHover: "#1D4ED8",
    deepBlue: "#172554",
    navy: "#0F172A",
    skyBlue: "#60A5FA",
    background: "#F8FAFC",
    surface: "#FFFFFF",
    surfaceSubtle: "#F1F5F9",
    text: "#1E293B",
    heading: "#0F172A",
    muted: "#64748B",
    border: "#E2E8F0",
  },
  typography: {
    headingFont: "var(--font-plus-jakarta), 'Plus Jakarta Sans', system-ui, sans-serif",
    bodyFont: "var(--font-inter), 'Inter', system-ui, sans-serif",
  },
  radius: {
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: "1.25rem",
    pill: "9999px",
  },
  shadows: {
    card: "0 1px 2px rgba(15, 23, 42, 0.04), 0 6px 20px rgba(15, 23, 42, 0.03)",
    cardHover: "0 4px 12px rgba(37, 99, 235, 0.08), 0 12px 28px rgba(15, 23, 42, 0.06)",
    elevated: "0 12px 32px rgba(15, 23, 42, 0.08)",
  },
  spacing: {
    sectionY: "py-20 lg:py-28",
    sectionCompactY: "py-14 lg:py-20",
    containerX: "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8",
  },
} as const;
