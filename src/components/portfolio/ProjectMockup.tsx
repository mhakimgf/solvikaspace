import React from "react";
import type { PortfolioItem } from "@/data/portfolio";

interface ProjectMockupProps {
  type: PortfolioItem["mockupType"];
}

export function ProjectMockup({ type }: ProjectMockupProps) {
  if (type === "bulog") {
    return (
      <svg
        viewBox="0 0 420 230"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="SIGAP BULOG 2D Warehouse Stapel Matrix interface illustration"
      >
        <rect width="420" height="230" rx="12" fill="#0F172A" />
        {/* Top app bar */}
        <rect x="14" y="14" width="392" height="32" rx="8" fill="#172554" />
        <circle cx="30" cy="30" r="5" fill="#60A5FA" />
        <rect x="44" y="26" width="110" height="8" rx="4" fill="#E2E8F0" fillOpacity="0.85" />
        <rect x="318" y="22" width="76" height="16" rx="6" fill="#2563EB" />
        {/* 4x3 Stapel Matrix Grid */}
        <g transform="translate(14 58)">
          {[0, 1, 2, 3].map((col) =>
            [0, 1, 2].map((row) => {
              const x = col * 64;
              const y = row * 50;
              const isFull = (col + row) % 3 === 0;
              const isAlert = col === 2 && row === 1;
              const fill = isAlert
                ? "#1E3A8A"
                : isFull
                ? "#2563EB"
                : "#1E293B";
              const stroke = isAlert ? "#60A5FA" : "#334155";
              return (
                <g key={`${col}-${row}`}>
                  <rect
                    x={x}
                    y={y}
                    width="56"
                    height="42"
                    rx="7"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth="1.2"
                  />
                  <rect
                    x={x + 8}
                    y={y + 10}
                    width="24"
                    height="5"
                    rx="2.5"
                    fill="#FFFFFF"
                    fillOpacity="0.85"
                  />
                  <rect
                    x={x + 8}
                    y={y + 22}
                    width="38"
                    height="5"
                    rx="2.5"
                    fill="#93C5FD"
                    fillOpacity="0.6"
                  />
                </g>
              );
            })
          )}
        </g>
        {/* Right QR & FIFO Panel */}
        <rect x="278" y="58" width="128" height="148" rx="10" fill="#1E293B" stroke="#334155" />
        <rect x="292" y="72" width="44" height="44" rx="6" fill="#FFFFFF" />
        <rect x="298" y="78" width="12" height="12" fill="#0F172A" />
        <rect x="318" y="78" width="12" height="12" fill="#0F172A" />
        <rect x="298" y="98" width="12" height="12" fill="#0F172A" />
        <rect x="316" y="96" width="14" height="14" fill="#2563EB" />
        <rect x="346" y="76" width="46" height="6" rx="3" fill="#60A5FA" />
        <rect x="346" y="90" width="38" height="5" rx="2.5" fill="#94A3B8" />
        <rect x="292" y="132" width="100" height="8" rx="4" fill="#334155" />
        <rect x="292" y="132" width="76" height="8" rx="4" fill="#2563EB" />
        <rect x="292" y="152" width="100" height="8" rx="4" fill="#334155" />
        <rect x="292" y="152" width="54" height="8" rx="4" fill="#60A5FA" />
        <rect x="292" y="174" width="100" height="20" rx="6" fill="#2563EB" />
      </svg>
    );
  }

  if (type === "batari") {
    return (
      <svg
        viewBox="0 0 420 230"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Batari Energy solar simulation and Tri-Funnel interface illustration"
      >
        <rect width="420" height="230" rx="12" fill="#F8FAFC" stroke="#E2E8F0" />
        {/* Funnel pills */}
        <rect x="18" y="18" width="96" height="24" rx="12" fill="#2563EB" />
        <rect x="122" y="18" width="96" height="24" rx="12" fill="#FFFFFF" stroke="#CBD5E1" />
        <rect x="226" y="18" width="96" height="24" rx="12" fill="#FFFFFF" stroke="#CBD5E1" />
        {/* 24h Solar Curve Chart */}
        <rect x="18" y="56" width="256" height="154" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
        <path
          d="M34 182 C70 182, 92 92, 146 92 C200 92, 222 182, 258 182"
          stroke="#2563EB"
          strokeWidth="3"
          fill="none"
        />
        <path
          d="M34 182 C70 182, 92 92, 146 92 C200 92, 222 182, 258 182 L258 192 L34 192 Z"
          fill="#2563EB"
          fillOpacity="0.12"
        />
        <line x1="34" y1="184" x2="258" y2="184" stroke="#CBD5E1" strokeWidth="1" />
        <circle cx="146" cy="92" r="5" fill="#2563EB" />
        {/* Right summary & PDF card */}
        <rect x="286" y="56" width="116" height="72" rx="10" fill="#0F172A" />
        <rect x="300" y="72" width="60" height="7" rx="3.5" fill="#60A5FA" />
        <rect x="300" y="88" width="84" height="10" rx="4" fill="#FFFFFF" />
        <rect x="300" y="106" width="48" height="6" rx="3" fill="#94A3B8" />

        <rect x="286" y="138" width="116" height="72" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
        <rect x="300" y="152" width="88" height="8" rx="4" fill="#E2E8F0" />
        <rect x="300" y="168" width="68" height="8" rx="4" fill="#E2E8F0" />
        <rect x="300" y="184" width="88" height="16" rx="5" fill="#2563EB" />
      </svg>
    );
  }

  if (type === "handtech") {
    return (
      <svg
        viewBox="0 0 420 230"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="HandTech 3D WebGL STL Viewer interface illustration"
      >
        <rect width="420" height="230" rx="12" fill="#0F172A" />
        {/* WebGL viewport grid */}
        <rect x="16" y="16" width="260" height="198" rx="10" fill="#172554" stroke="#334155" />
        <g stroke="#60A5FA" strokeOpacity="0.2" strokeWidth="1">
          <line x1="36" y1="168" x2="256" y2="168" />
          <line x1="56" y1="150" x2="236" y2="150" />
          <line x1="76" y1="186" x2="216" y2="186" />
        </g>
        {/* Isometric 3D wireframe cube/part */}
        <polygon
          points="146,52 204,84 146,116 88,84"
          fill="#2563EB"
          fillOpacity="0.35"
          stroke="#60A5FA"
          strokeWidth="1.75"
        />
        <polygon
          points="88,84 146,116 146,174 88,142"
          fill="#2563EB"
          fillOpacity="0.55"
          stroke="#60A5FA"
          strokeWidth="1.75"
        />
        <polygon
          points="204,84 146,116 146,174 204,142"
          fill="#1D4ED8"
          fillOpacity="0.7"
          stroke="#93C5FD"
          strokeWidth="1.75"
        />
        {/* Controls panel */}
        <rect x="288" y="16" width="116" height="198" rx="10" fill="#1E293B" stroke="#334155" />
        <rect x="302" y="34" width="70" height="8" rx="4" fill="#F8FAFC" />
        <rect x="302" y="54" width="88" height="28" rx="6" fill="#0F172A" stroke="#334155" />
        <rect x="302" y="92" width="88" height="28" rx="6" fill="#0F172A" stroke="#334155" />
        {/* Filament color dots */}
        <circle cx="312" cy="142" r="8" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="336" cy="142" r="8" fill="#60A5FA" />
        <circle cx="360" cy="142" r="8" fill="#CBD5E1" />
        <rect x="302" y="168" width="88" height="30" rx="7" fill="#2563EB" />
      </svg>
    );
  }

  if (type === "convexo") {
    return (
      <svg
        viewBox="0 0 420 230"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Convexo catalog and SEO landing pages interface illustration"
      >
        <rect width="420" height="230" rx="12" fill="#F8FAFC" stroke="#E2E8F0" />
        {/* Header bar */}
        <rect x="16" y="16" width="388" height="30" rx="7" fill="#FFFFFF" stroke="#E2E8F0" />
        <rect x="28" y="26" width="64" height="10" rx="4" fill="#0F172A" />
        <rect x="316" y="23" width="76" height="16" rx="6" fill="#2563EB" />
        {/* Product catalog cards */}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${16 + i * 132} 60)`}>
            <rect width="124" height="152" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
            <rect x="10" y="10" width="104" height="74" rx="7" fill="#EFF6FF" />
            <path
              d="M42 32 L54 26 L70 26 L82 32 L78 44 L72 42 L72 68 L52 68 L52 42 L46 44 Z"
              fill={i === 1 ? "#2563EB" : "#172554"}
              fillOpacity="0.85"
            />
            <rect x="10" y="96" width="84" height="8" rx="4" fill="#0F172A" />
            <rect x="10" y="112" width="64" height="6" rx="3" fill="#94A3B8" />
            <rect x="10" y="128" width="104" height="14" rx="5" fill="#EFF6FF" />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 230"
      className="h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="AMI Scientific technical SEO audit matrix illustration"
    >
      <rect width="420" height="230" rx="12" fill="#FFFFFF" stroke="#E2E8F0" />
      <rect x="16" y="16" width="388" height="32" rx="8" fill="#0F172A" />
      <rect x="30" y="28" width="140" height="8" rx="4" fill="#60A5FA" />
      {/* Diagnostic rows */}
      {[
        { y: 64, w1: 110, w2: 180, color: "#2563EB" },
        { y: 102, w1: 96, w2: 145, color: "#172554" },
        { y: 140, w1: 120, w2: 160, color: "#60A5FA" },
        { y: 178, w1: 104, w2: 196, color: "#2563EB" },
      ].map((row, idx) => (
        <g key={idx}>
          <rect x="16" y={row.y} width="388" height="30" rx="7" fill="#F8FAFC" stroke="#E2E8F0" />
          <circle cx="34" cy={row.y + 15} r="5" fill={row.color} />
          <rect x="48" y={row.y + 11} width={row.w1} height="8" rx="4" fill="#0F172A" />
          <rect x="190" y={row.y + 11} width="198" height="8" rx="4" fill="#E2E8F0" />
          <rect x="190" y={row.y + 11} width={row.w2} height="8" rx="4" fill={row.color} />
        </g>
      ))}
    </svg>
  );
}
