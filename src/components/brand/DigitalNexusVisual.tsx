"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Move3d } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const DigitalNexusCanvas = dynamic(
  () =>
    import("@/components/brand/DigitalNexusCanvas").then(
      (mod) => mod.DigitalNexusCanvas
    ),
  { ssr: false }
);

interface DigitalNexusVisualProps {
  previewLabel?: string;
  previewTitle?: string;
}

export function DigitalNexusVisual({}: DigitalNexusVisualProps) {
  const { lang } = useLanguage();
  const [canvasReady, setCanvasReady] = useState(false);
  const [canvasFailed, setCanvasFailed] = useState(false);

  const interactiveHint =
    lang === "id"
      ? "3D Interaktif · Geser untuk putar"
      : "Interactive 3D · Drag to orbit";

  return (
    <div className="relative mx-auto w-full max-w-[560px] select-none">
      {/* Subtle Clarity Blue radial aura behind 3D sculpture */}
      <div
        className="pointer-events-none absolute inset-4 rounded-full opacity-75 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(37,99,235,0.18), rgba(96,165,250,0.08) 55%, transparent 78%)",
        }}
        aria-hidden="true"
      />

      {/* Frameless 3D Stage */}
      <div className="relative h-[360px] w-full sm:h-[420px] lg:h-[460px]">
        {/* Static SVG placeholder / fallback (zero CLS until WebGL first frame renders) */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
            canvasReady && !canvasFailed
              ? "pointer-events-none opacity-0"
              : "opacity-100"
          }`}
        >
          <svg
            viewBox="0 0 460 320"
            className="mx-auto h-full w-full max-w-[460px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="SolvikaSpace Digital Nexus 3D visual"
          >
            <defs>
              <linearGradient id="prismTopCosmetic" x1="270" y1="32" x2="402" y2="168" gradientUnits="userSpaceOnUse">
                <stop stopColor="#60A5FA" stopOpacity="0.45" />
                <stop offset="1" stopColor="#2563EB" stopOpacity="0.88" />
              </linearGradient>
              <linearGradient id="prismBottomCosmetic" x1="58" y1="156" x2="188" y2="274" gradientUnits="userSpaceOnUse">
                <stop stopColor="#2563EB" stopOpacity="0.88" />
                <stop offset="1" stopColor="#93C5FD" stopOpacity="0.38" />
              </linearGradient>
            </defs>
            <g stroke="#93C5FD" strokeWidth="1" strokeDasharray="2 4" strokeOpacity="0.8">
              <circle cx="230" cy="160" r="96" />
              <ellipse cx="230" cy="160" rx="96" ry="68" />
              <ellipse cx="230" cy="160" rx="96" ry="36" />
              <ellipse cx="230" cy="160" rx="50" ry="96" />
            </g>
            <g className="animate-nexus-orbit">
              <ellipse
                cx="230"
                cy="160"
                rx="145"
                ry="60"
                transform="rotate(-22 230 160)"
                stroke="#2563EB"
                strokeWidth="1.6"
                strokeOpacity="0.72"
              />
              <ellipse
                cx="230"
                cy="160"
                rx="138"
                ry="54"
                transform="rotate(28 230 160)"
                stroke="#2563EB"
                strokeWidth="1.5"
                strokeDasharray="6 5"
                strokeOpacity="0.65"
              />
              <circle cx="102" cy="212" r="5" fill="#2563EB" />
              <circle cx="358" cy="108" r="5" fill="#2563EB" />
            </g>
            <path
              d="M276 48L386 48L386 152L354 168L354 80L260 80L276 48Z"
              fill="url(#prismTopCosmetic)"
              stroke="#2563EB"
              strokeWidth="1.2"
            />
            <path
              d="M74 168L106 152L106 240L200 240L184 272L74 272L74 168Z"
              fill="url(#prismBottomCosmetic)"
              stroke="#2563EB"
              strokeWidth="1.2"
            />
            <circle cx="230" cy="160" r="24" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
            <circle cx="230" cy="160" r="12" fill="#172554" />
          </svg>
        </div>

        {/* Interactive Three.js WebGL 3D Digital Nexus */}
        {!canvasFailed && (
          <div
            className={`absolute inset-0 transition-opacity duration-500 ${
              canvasReady ? "opacity-100" : "opacity-0"
            }`}
          >
            <DigitalNexusCanvas
              className="h-full w-full"
              onReady={() => setCanvasReady(true)}
              onError={() => setCanvasFailed(true)}
            />
          </div>
        )}

        {/* Restrained bottom-right interaction hint */}
        {canvasReady && !canvasFailed && (
          <div className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white/90 px-3 py-1.5 text-[11px] font-medium text-[#475569] shadow-2xs backdrop-blur-xs">
            <Move3d className="h-3.5 w-3.5 text-[#2563EB]" />
            <span>{interactiveHint}</span>
          </div>
        )}
      </div>
    </div>
  );
}
