"use client";

import React from "react";
import { CheckCircle2, Globe, SearchCheck, Layers, Cpu } from "lucide-react";

interface DigitalNexusVisualProps {
  previewLabel: string;
  previewTitle: string;
}

export function DigitalNexusVisual({
  previewLabel,
  previewTitle,
}: DigitalNexusVisualProps) {
  return (
    <div className="relative mx-auto w-full max-w-[540px] select-none">
      {/* Soft radial aura */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(37,99,235,0.16), rgba(96,165,250,0.06) 55%, transparent 75%)",
        }}
        aria-hidden="true"
      />

      {/* Main compositional frame */}
      <div className="relative rounded-2xl border border-[#E2E8F0] bg-white/95 p-5 shadow-[0_12px_36px_rgba(15,23,42,0.07)] sm:p-6">
        {/* Top bar of illustrative system frame */}
        <div className="mb-4 flex items-center justify-between border-b border-[#E2E8F0] pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
            <span className="ml-2 text-xs font-semibold tracking-wide text-[#0F172A]">
              {previewTitle}
            </span>
          </div>
          <span className="rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-medium text-[#1D4ED8]">
            {previewLabel}
          </span>
        </div>

        {/* Central Digital Nexus SVG combining Dotted Orbital Sphere + Faceted Crystal Brackets */}
        <div className="relative overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-6">
          <svg
            viewBox="0 0 460 280"
            className="mx-auto h-auto w-full max-w-[440px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="SolvikaSpace Digital Nexus architectural illustration"
          >
            <defs>
              <linearGradient id="prismTop" x1="270" y1="22" x2="402" y2="148" gradientUnits="userSpaceOnUse">
                <stop stopColor="#60A5FA" stopOpacity="0.45" />
                <stop offset="1" stopColor="#2563EB" stopOpacity="0.88" />
              </linearGradient>
              <linearGradient id="prismBottom" x1="58" y1="136" x2="188" y2="254" gradientUnits="userSpaceOnUse">
                <stop stopColor="#2563EB" stopOpacity="0.88" />
                <stop offset="1" stopColor="#93C5FD" stopOpacity="0.38" />
              </linearGradient>
              <radialGradient id="coreGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(230 140) scale(110)">
                <stop stopColor="#2563EB" stopOpacity="0.18" />
                <stop offset="1" stopColor="#2563EB" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Subtle background geometric grid */}
            <g stroke="#CBD5E1" strokeOpacity="0.4" strokeWidth="0.75">
              <line x1="20" y1="70" x2="440" y2="70" />
              <line x1="20" y1="140" x2="440" y2="140" />
              <line x1="20" y1="210" x2="440" y2="210" />
              <line x1="115" y1="16" x2="115" y2="264" />
              <line x1="230" y1="16" x2="230" y2="264" />
              <line x1="345" y1="16" x2="345" y2="264" />
            </g>

            {/* Radial core glow */}
            <circle cx="230" cy="140" r="110" fill="url(#coreGlow)" />

            {/* Dotted wireframe latitude rings (inspired by Image 2) */}
            <g stroke="#93C5FD" strokeWidth="1" strokeDasharray="2 4" strokeOpacity="0.8">
              <circle cx="230" cy="140" r="88" />
              <ellipse cx="230" cy="140" rx="88" ry="66" />
              <ellipse cx="230" cy="140" rx="88" ry="42" />
              <ellipse cx="230" cy="140" rx="88" ry="18" />
              <ellipse cx="230" cy="140" rx="46" ry="88" />
            </g>

            {/* Sweeping solid & dashed orbital paths with connection nodes */}
            <g className="animate-nexus-orbit">
              <ellipse
                cx="230"
                cy="140"
                rx="132"
                ry="54"
                transform="rotate(-22 230 140)"
                stroke="#2563EB"
                strokeWidth="1.6"
                strokeOpacity="0.72"
              />
              <ellipse
                cx="230"
                cy="140"
                rx="126"
                ry="50"
                transform="rotate(28 230 140)"
                stroke="#2563EB"
                strokeWidth="1.5"
                strokeDasharray="6 5"
                strokeOpacity="0.65"
              />
              {/* Orbital nodes */}
              <circle cx="110" cy="186" r="5" fill="#2563EB" />
              <circle cx="350" cy="94" r="5" fill="#2563EB" />
              <circle cx="122" cy="84" r="4.5" fill="#60A5FA" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="338" cy="198" r="4.5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="1.5" />
            </g>

            {/* Faceted modular crystal brackets (inspired by Image 1) */}
            {/* Top-right translucent prism bracket */}
            <g opacity="0.92">
              <path
                d="M274 36L378 36L378 134L348 150L348 66L258 66L274 36Z"
                fill="url(#prismTop)"
                stroke="#2563EB"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M274 36L258 66L348 66L364 36"
                fill="#FFFFFF"
                fillOpacity="0.32"
                stroke="#60A5FA"
                strokeWidth="0.9"
              />
            </g>

            {/* Bottom-left translucent prism bracket */}
            <g opacity="0.92">
              <path
                d="M82 146L112 130L112 214L202 214L186 244L82 244L82 146Z"
                fill="url(#prismBottom)"
                stroke="#2563EB"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M112 214L202 214L186 244L96 244Z"
                fill="#FFFFFF"
                fillOpacity="0.28"
                stroke="#60A5FA"
                strokeWidth="0.9"
              />
            </g>

            {/* Central Nexus Core */}
            <circle cx="230" cy="140" r="22" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
            <circle cx="230" cy="140" r="11" fill="#172554" />
            <circle cx="230" cy="140" r="4.5" fill="#60A5FA" />
          </svg>

          {/* Bottom-left illustrative module card */}
          <div className="animate-nexus-float mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-[#E2E8F0] bg-white p-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
                  <Globe className="h-3.5 w-3.5 text-[#2563EB]" />
                  Web &amp; SEO/GEO
                </span>
                <CheckCircle2 className="h-3.5 w-3.5 text-[#2563EB]" />
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                <div className="h-full w-4/5 rounded-full bg-[#2563EB]" />
              </div>
              <p className="mt-1.5 text-[11px] text-[#64748B]">
                Semantic HTML · Schema · llms.txt
              </p>
            </div>

            <div className="rounded-lg border border-[#E2E8F0] bg-white p-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
                  <Layers className="h-3.5 w-3.5 text-[#2563EB]" />
                  Operations System
                </span>
                <Cpu className="h-3.5 w-3.5 text-[#60A5FA]" />
              </div>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="inline-block h-2 w-8 rounded bg-[#172554]" />
                <span className="inline-block h-2 w-12 rounded bg-[#2563EB]" />
                <span className="inline-block h-2 w-6 rounded bg-[#60A5FA]" />
              </div>
              <p className="mt-1.5 text-[11px] text-[#64748B]">
                Inventory · RBAC · Workflow Sync
              </p>
            </div>
          </div>
        </div>

        {/* Footer strip of illustrative preview */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#1E293B]">
            <SearchCheck className="h-3.5 w-3.5 text-[#2563EB]" />
            Nexus · Space · Forward
          </span>
          <span>Architecture Blueprint (Illustrative)</span>
        </div>
      </div>
    </div>
  );
}
