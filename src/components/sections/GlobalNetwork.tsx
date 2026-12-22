"use client";

import { useState, type CSSProperties } from "react";
import { Radio } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  ASIA_JAPAN_DOTS_PATH,
  BANGLADESH_DOTS_PATH,
} from "@/data/world-map-dots";

interface NetworkNode {
  id: string;
  name: string;
  nameBn: string;
  group: "bangladesh" | "japan";
  role: string;
  roleBn: string;
  x: number;
  y: number;
  isHub?: boolean;
  labelDx?: number;
  labelDy?: number;
  labelAnchor?: "start" | "middle" | "end";
  pulseDelay: string;
}

const BD_DIVISIONS: NetworkNode[] = [
  {
    id: "dhaka",
    name: "Dhaka",
    nameBn: "ঢাকা",
    group: "bangladesh",
    role: "National Headquarters & Central Hub",
    roleBn: "প্রধান কার্যালয় ও কেন্দ্রীয় হাব",
    x: 133.2,
    y: 151.9,
    isHub: true,
    labelDx: 10,
    labelDy: 4,
    labelAnchor: "start",
    pulseDelay: "0s",
  },
  {
    id: "rangpur",
    name: "Rangpur",
    nameBn: "রংপুর",
    group: "bangladesh",
    role: "Northern Division Operations",
    roleBn: "উত্তরাঞ্চল বিভাগীয় কার্যক্রম",
    x: 75.2,
    y: 53.6,
    labelDx: 0,
    labelDy: -11,
    labelAnchor: "middle",
    pulseDelay: "0.3s",
  },
  {
    id: "rajshahi",
    name: "Rajshahi",
    nameBn: "রাজশাহী",
    group: "bangladesh",
    role: "North-West Community Programs",
    roleBn: "উত্তর-পশ্চিমাঞ্চল কমিউনিটি কার্যক্রম",
    x: 41.0,
    y: 123.2,
    labelDx: 0,
    labelDy: -11,
    labelAnchor: "middle",
    pulseDelay: "0.6s",
  },
  {
    id: "mymensingh",
    name: "Mymensingh",
    nameBn: "ময়মনসিংহ",
    group: "bangladesh",
    role: "North-Central Outreach Center",
    roleBn: "উত্তর-মধ্যাঞ্চল আউটরিচ কেন্দ্র",
    x: 133.6,
    y: 104.3,
    labelDx: 0,
    labelDy: -11,
    labelAnchor: "middle",
    pulseDelay: "0.9s",
  },
  {
    id: "sylhet",
    name: "Sylhet",
    nameBn: "সিলেট",
    group: "bangladesh",
    role: "North-East Regional Network",
    roleBn: "উত্তর-পূর্বাঞ্চল আঞ্চলিক নেটওয়ার্ক",
    x: 207.4,
    y: 96.8,
    labelDx: 0,
    labelDy: -11,
    labelAnchor: "middle",
    pulseDelay: "1.2s",
  },
  {
    id: "khulna",
    name: "Khulna",
    nameBn: "খুলনা",
    group: "bangladesh",
    role: "South-West Welfare & Finance",
    roleBn: "দক্ষিণ-পশ্চিমাঞ্চল কল্যাণ ও আর্থিক সেবা",
    x: 88.7,
    y: 200.9,
    labelDx: -9,
    labelDy: 4,
    labelAnchor: "end",
    pulseDelay: "1.5s",
  },
  {
    id: "barishal",
    name: "Barishal",
    nameBn: "বরিশাল",
    group: "bangladesh",
    role: "Southern Coastal Initiatives",
    roleBn: "দক্ষিণাঞ্চল উপকূলীয় উদ্যোগ",
    x: 130.2,
    y: 208.2,
    labelDx: 0,
    labelDy: 16,
    labelAnchor: "middle",
    pulseDelay: "1.8s",
  },
  {
    id: "chattogram",
    name: "Chattogram",
    nameBn: "চট্টগ্রাম",
    group: "bangladesh",
    role: "South-East Commercial & Health Hub",
    roleBn: "দক্ষিণ-পূর্বাঞ্চল বাণিজ্যিক ও স্বাস্থ্য হাব",
    x: 203.1,
    y: 225.7,
    labelDx: 0,
    labelDy: 16,
    labelAnchor: "middle",
    pulseDelay: "2.1s",
  },
];

const JAPAN_NODE: NetworkNode = {
  id: "japan",
  name: "Japan (Tokyo)",
  nameBn: "জাপান (টোকিও)",
  group: "japan",
  role: "International Partner & Cooperation Hub",
  roleBn: "আন্তর্জাতিক অংশীদারিত্ব ও সহযোগিতা কেন্দ্র",
  x: 887.2,
  y: 150.9,
  labelDx: -14,
  labelDy: -16,
  labelAnchor: "end",
  pulseDelay: "0.5s",
};

const ALL_NODES: NetworkNode[] = [...BD_DIVISIONS, JAPAN_NODE];
const NODE_MAP = Object.fromEntries(ALL_NODES.map((n) => [n.id, n]));

const BD_ROUTES = [
  { id: "rangpur-dhaka", from: "rangpur", to: "dhaka", lift: 14, duration: "2.8s", delay: "0s" },
  { id: "rajshahi-dhaka", from: "rajshahi", to: "dhaka", lift: 14, duration: "2.6s", delay: "0.4s" },
  { id: "mymensingh-dhaka", from: "mymensingh", to: "dhaka", lift: 8, duration: "2.2s", delay: "0.8s" },
  { id: "sylhet-dhaka", from: "sylhet", to: "dhaka", lift: 16, duration: "2.9s", delay: "1.1s" },
  { id: "khulna-dhaka", from: "khulna", to: "dhaka", lift: 12, duration: "2.5s", delay: "1.4s" },
  { id: "barishal-dhaka", from: "barishal", to: "dhaka", lift: 10, duration: "2.3s", delay: "1.7s" },
  { id: "chattogram-dhaka", from: "chattogram", to: "dhaka", lift: 18, duration: "3.0s", delay: "2.0s" },
];

const INTERNATIONAL_CORRIDOR = {
  fromX: 221.8,
  fromY: 316.3,
  toX: 887.2,
  toY: 150.9,
  midX: 554.5,
  midY: 125.0,
};

function buildCurve(x1: number, y1: number, x2: number, y2: number, lift: number): string {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 - lift;
  return `M ${x1} ${y1} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2} ${y2}`;
}

export function GlobalNetwork() {
  const { language } = useLanguage();
  const isBn = language === "BN";
  const [activeId, setActiveId] = useState<string>("dhaka");

  const activeNode = NODE_MAP[activeId] ?? NODE_MAP.dhaka;

  return (
    <section
      id="global-network"
      aria-labelledby="global-network-heading"
      className="bg-white py-14 sm:py-16 lg:py-20 border-b border-outline-variant"
    >
      <div className="max-w-5xl lg:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary-brand">
              {isBn ? "জাতীয় ও আন্তর্জাতিক সংযোগ" : "National & International Reach"}
            </span>
            <h2
              id="global-network-heading"
              className="font-headline text-2xl sm:text-3xl lg:text-4xl font-bold text-heading-text text-balance"
            >
              {isBn
                ? "বাংলাদেশ বিভাগীয় ও আন্তর্জাতিক নেটওয়ার্ক"
                : "Bangladesh Divisions & International Network"}
            </h2>
            <p className="text-sm sm:text-base text-body-text text-pretty">
              {isBn
                ? "বাংলাদেশের ৮টি বিভাগীয় কেন্দ্রের সমন্বিত নেটওয়ার্ক এবং আমাদের আন্তর্জাতিক অংশীদারিত্ব করিডোর।"
                : "Connecting all 8 divisions across Bangladesh with our international cooperation network."}
            </p>
          </div>
        </div>

        {/* Unified Deep-Navy Executive Map Showcase */}
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#1e3a8a]/60 bg-gradient-to-br from-[#002a77] via-[#001d54] to-[#020f2b] text-white shadow-xl">
          {/* Subtle architectural coordinate grid & ambient radial glows */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(147, 197, 253, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(147, 197, 253, 0.14) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#2563EB]/25 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 right-1/6 w-96 h-96 rounded-full bg-[#d5a52e]/15 blur-3xl"
            aria-hidden="true"
          />

          {/* Top Status Strip */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 px-4 sm:px-6 py-3 sm:py-4 border-b border-white/10 bg-white/[0.03] backdrop-blur-sm">
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-wide text-blue-100">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#60a5fa] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#3b82f6]" />
              </span>
              <span className="uppercase">
                {isBn ? "লাইভ অপারেশনাল নেটওয়ার্ক" : "Active Operational Network"}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[11px] sm:text-xs text-blue-200/90">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#d5a52e]" aria-hidden="true" />
                {isBn ? "ঢাকা সদর দপ্তর" : "Dhaka HQ"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#60a5fa]" aria-hidden="true" />
                {isBn ? "৮ বিভাগ ও আন্তর্জাতিক" : "8 Divisions & International"}
              </span>
            </div>
          </div>

          {/* Dual Map Grid inside Single Unified Dark Canvas */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Bangladesh 8 Divisions */}
            <div className="lg:col-span-4 min-w-0 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between bg-white/[0.02]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                  <span
                    className="inline-flex items-center justify-center w-5 h-3.5 rounded-[3px] bg-[#006A4E] border border-white/25 shadow-xs shrink-0"
                    aria-hidden="true"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F42A41] -ml-0.5" />
                  </span>
                  {isBn ? "বাংলাদেশ (৮টি বিভাগ)" : "Bangladesh (8 Divisions)"}
                </span>
                <span className="text-[10px] font-medium uppercase tracking-wider text-blue-200/90 bg-blue-500/15 border border-blue-300/20 px-2 py-0.5 rounded-full">
                  {isBn ? "৬৪ জেলা" : "64 Districts"}
                </span>
              </div>

              <svg
                viewBox="0 0 260 280"
                role="img"
                aria-label={
                  isBn
                    ? "বাংলাদেশের ৮টি বিভাগ — ঢাকা, চট্টগ্রাম, রাজশাহী, খুলনা, বরিশাল, সিলেট, রংপুর ও ময়মনসিংহ"
                    : "Dotted map of Bangladesh showing all 8 divisions connected to Dhaka"
                }
                className="w-full max-w-[270px] sm:max-w-[300px] lg:max-w-full mx-auto h-auto block select-none"
              >
                <defs>
                  <filter
                    id="bd-signal-glow-dark"
                    x="-30%"
                    y="-30%"
                    width="160%"
                    height="160%"
                  >
                    <feGaussianBlur stdDeviation="2.2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <radialGradient id="bd-sun-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#f42a41" stopOpacity="0.22" />
                    <stop offset="60%" stopColor="#d5a52e" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#001d54" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Subtle Bangladesh sun glow centered on Dhaka */}
                <circle cx={133.2} cy={151.9} r={70} fill="url(#bd-sun-glow)" />

                {/* Natural Earth 50m Bangladesh dotted outline in rich emerald */}
                <path
                  d={BANGLADESH_DOTS_PATH}
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2.9"
                  strokeLinecap="round"
                  opacity="0.6"
                />

                {/* Division-to-Dhaka curved routes & animated signals */}
                <g>
                  {BD_ROUTES.map((route) => {
                    const fromNode = NODE_MAP[route.from];
                    const toNode = NODE_MAP[route.to];
                    if (!fromNode || !toNode) return null;
                    const d = buildCurve(
                      fromNode.x,
                      fromNode.y,
                      toNode.x,
                      toNode.y,
                      route.lift
                    );
                    const isHighlighted =
                      activeId === route.from || activeId === "dhaka";

                    return (
                      <g key={route.id}>
                        <path
                          d={d}
                          fill="none"
                          stroke="#60a5fa"
                          strokeWidth={isHighlighted ? 1.5 : 1.1}
                          strokeOpacity={isHighlighted ? 0.5 : 0.25}
                        />
                        <path
                          d={d}
                          fill="none"
                          stroke="#93c5fd"
                          strokeWidth={isHighlighted ? 2.6 : 2}
                          strokeLinecap="round"
                          pathLength={100}
                          filter="url(#bd-signal-glow-dark)"
                          className="network-signal"
                          style={
                            {
                              "--signal-duration": route.duration,
                              "--signal-delay": route.delay,
                            } as CSSProperties
                          }
                        />
                      </g>
                    );
                  })}
                </g>

                {/* 8 Division markers */}
                <g>
                  {BD_DIVISIONS.map((div) => {
                    const isActive = activeId === div.id;
                    const labelX = div.x + (div.labelDx ?? 0);
                    const labelY = div.y + (div.labelDy ?? -10);

                    return (
                      <g
                        key={div.id}
                        className="cursor-pointer focus:outline-none"
                        onMouseEnter={() => setActiveId(div.id)}
                        onFocus={() => setActiveId(div.id)}
                        onClick={() => setActiveId(div.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setActiveId(div.id);
                          }
                        }}
                        tabIndex={0}
                        role="button"
                        aria-label={`${isBn ? div.nameBn : div.name} — ${
                          isBn ? div.roleBn : div.role
                        }`}
                      >
                        <circle cx={div.x} cy={div.y} r={14} fill="transparent" />
                        <circle
                          cx={div.x}
                          cy={div.y}
                          r={div.isHub ? 6.5 : 4.8}
                          fill={div.isHub ? "#d5a52e" : "#60a5fa"}
                          className="network-pulse"
                          style={
                            { "--pulse-delay": div.pulseDelay } as CSSProperties
                          }
                        />
                        <circle
                          cx={div.x}
                          cy={div.y}
                          r={isActive || div.isHub ? 6.5 : 4.8}
                          fill="#001d54"
                          stroke={div.isHub ? "#d5a52e" : "#60a5fa"}
                          strokeWidth={isActive ? 2.2 : 1.6}
                        />
                        <circle
                          cx={div.x}
                          cy={div.y}
                          r={isActive || div.isHub ? 3.2 : 2.5}
                          fill={div.isHub ? "#f5e9c8" : "#ffffff"}
                        />
                        <text
                          x={labelX}
                          y={labelY}
                          textAnchor={div.labelAnchor ?? "middle"}
                          className={`text-[10px] font-semibold ${
                            isActive
                              ? "fill-[#f5e9c8]"
                              : div.isHub
                                ? "fill-white"
                                : "fill-blue-100"
                          }`}
                          style={{
                            paintOrder: "stroke",
                            stroke: "#001d54",
                            strokeWidth: "3.5px",
                            strokeLinejoin: "round",
                          }}
                        >
                          {isBn ? div.nameBn : div.name}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>

            {/* Right: Bangladesh -> International Corridor */}
            <div className="lg:col-span-8 min-w-0 p-4 sm:p-6 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                  <Radio className="w-3.5 h-3.5 text-[#60a5fa] shrink-0" aria-hidden="true" />
                  {isBn
                    ? "বাংলাদেশ ↔ আন্তর্জাতিক করিডোর"
                    : "Bangladesh ↔ International Corridor"}
                </span>
              </div>

              <svg
                viewBox="0 0 1000 460"
                role="img"
                aria-label={
                  isBn
                    ? "বাংলাদেশ থেকে জাপান সংযোগকারী ডটেড মানচিত্র"
                    : "Dotted geographic map connecting Bangladesh to Japan"
                }
                className="w-full h-auto block select-none"
              >
                <defs>
                  <filter
                    id="intl-signal-glow-dark"
                    x="-30%"
                    y="-30%"
                    width="160%"
                    height="160%"
                  >
                    <feGaussianBlur stdDeviation="2.8" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <linearGradient id="corridor-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#d5a52e" />
                    <stop offset="45%" stopColor="#60a5fa" />
                    <stop offset="100%" stopColor="#93c5fd" />
                  </linearGradient>
                </defs>

                {/* Natural Earth 50m Asia-to-Japan dotted map */}
                <path
                  d={ASIA_JAPAN_DOTS_PATH}
                  fill="none"
                  stroke="#93c5fd"
                  strokeWidth="3.1"
                  strokeLinecap="round"
                  opacity="0.3"
                />

                {/* Smooth curved corridor: Bangladesh (Dhaka) -> International */}
                <path
                  d={`M ${INTERNATIONAL_CORRIDOR.fromX} ${INTERNATIONAL_CORRIDOR.fromY} Q ${INTERNATIONAL_CORRIDOR.midX} ${INTERNATIONAL_CORRIDOR.midY} ${INTERNATIONAL_CORRIDOR.toX} ${INTERNATIONAL_CORRIDOR.toY}`}
                  fill="none"
                  stroke="url(#corridor-grad)"
                  strokeWidth="2.2"
                  strokeOpacity="0.45"
                  strokeDasharray="4 4"
                />
                <path
                  d={`M ${INTERNATIONAL_CORRIDOR.fromX} ${INTERNATIONAL_CORRIDOR.fromY} Q ${INTERNATIONAL_CORRIDOR.midX} ${INTERNATIONAL_CORRIDOR.midY} ${INTERNATIONAL_CORRIDOR.toX} ${INTERNATIONAL_CORRIDOR.toY}`}
                  fill="none"
                  stroke="#60a5fa"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  pathLength={100}
                  filter="url(#intl-signal-glow-dark)"
                  className="network-signal"
                  style={
                    {
                      "--signal-duration": "3.4s",
                      "--signal-delay": "0s",
                    } as CSSProperties
                  }
                />

                {/* Bangladesh Origin Marker */}
                <g
                  className="cursor-pointer focus:outline-none"
                  onMouseEnter={() => setActiveId("dhaka")}
                  onFocus={() => setActiveId("dhaka")}
                  onClick={() => setActiveId("dhaka")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveId("dhaka");
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={isBn ? "বাংলাদেশ (ঢাকা)" : "Bangladesh (Dhaka)"}
                >
                  <circle
                    cx={INTERNATIONAL_CORRIDOR.fromX}
                    cy={INTERNATIONAL_CORRIDOR.fromY}
                    r={20}
                    fill="transparent"
                  />
                  <circle
                    cx={INTERNATIONAL_CORRIDOR.fromX}
                    cy={INTERNATIONAL_CORRIDOR.fromY}
                    r={9}
                    fill="#d5a52e"
                    className="network-pulse"
                    style={{ "--pulse-delay": "0s" } as CSSProperties}
                  />
                  <circle
                    cx={INTERNATIONAL_CORRIDOR.fromX}
                    cy={INTERNATIONAL_CORRIDOR.fromY}
                    r={8.5}
                    fill="#001d54"
                    stroke="#d5a52e"
                    strokeWidth={2.4}
                  />
                  <circle
                    cx={INTERNATIONAL_CORRIDOR.fromX}
                    cy={INTERNATIONAL_CORRIDOR.fromY}
                    r={4}
                    fill="#f5e9c8"
                  />
                  <text
                    x={INTERNATIONAL_CORRIDOR.fromX}
                    y={INTERNATIONAL_CORRIDOR.fromY + 24}
                    textAnchor="middle"
                    className="text-[15px] sm:text-[13px] font-bold fill-white"
                    style={{
                      paintOrder: "stroke",
                      stroke: "#001d54",
                      strokeWidth: "4.5px",
                      strokeLinejoin: "round",
                    }}
                  >
                    {isBn ? "বাংলাদেশ (ঢাকা)" : "Bangladesh (Dhaka)"}
                  </text>
                </g>

                {/* Japan Destination Marker */}
                <g
                  className="cursor-pointer focus:outline-none"
                  onMouseEnter={() => setActiveId("japan")}
                  onFocus={() => setActiveId("japan")}
                  onClick={() => setActiveId("japan")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveId("japan");
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`${isBn ? JAPAN_NODE.nameBn : JAPAN_NODE.name} — ${
                    isBn ? JAPAN_NODE.roleBn : JAPAN_NODE.role
                  }`}
                >
                  <circle
                    cx={JAPAN_NODE.x}
                    cy={JAPAN_NODE.y}
                    r={20}
                    fill="transparent"
                  />
                  <circle
                    cx={JAPAN_NODE.x}
                    cy={JAPAN_NODE.y}
                    r={9}
                    fill="#60a5fa"
                    className="network-pulse"
                    style={{ "--pulse-delay": "0.6s" } as CSSProperties}
                  />
                  <circle
                    cx={JAPAN_NODE.x}
                    cy={JAPAN_NODE.y}
                    r={8.5}
                    fill="#001d54"
                    stroke="#60a5fa"
                    strokeWidth={2.4}
                  />
                  <circle
                    cx={JAPAN_NODE.x}
                    cy={JAPAN_NODE.y}
                    r={4}
                    fill="#ffffff"
                  />
                  <text
                    x={JAPAN_NODE.x - 14}
                    y={JAPAN_NODE.y - 16}
                    textAnchor="end"
                    className="text-[15px] sm:text-[13px] font-bold fill-white"
                    style={{
                      paintOrder: "stroke",
                      stroke: "#001d54",
                      strokeWidth: "4.5px",
                      strokeLinejoin: "round",
                    }}
                  >
                    {isBn ? JAPAN_NODE.nameBn : JAPAN_NODE.name}
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* Bottom Interactive Glassmorphic HUD */}
          <div className="relative z-10 px-4 sm:px-6 py-4 border-t border-white/10 bg-white/[0.04] backdrop-blur-md flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {ALL_NODES.map((node) => {
                const isActive = node.id === activeId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] ${
                      isActive
                        ? "bg-[#2563EB] text-white shadow-sm ring-1 ring-blue-300/60"
                        : "bg-white/10 text-blue-100 border border-white/15 hover:bg-white/20 hover:text-white"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isActive
                          ? "bg-white"
                          : node.isHub
                            ? "bg-[#d5a52e]"
                            : "bg-[#60a5fa]"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{isBn ? node.nameBn : node.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-blue-100 shrink-0">
              <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                <span
                  className={`w-2 h-2 rounded-full ${
                    activeNode.isHub ? "bg-[#d5a52e]" : "bg-[#60a5fa]"
                  }`}
                  aria-hidden="true"
                />
                {isBn ? activeNode.nameBn : activeNode.name}
              </span>
              <span className="text-white/30" aria-hidden="true">
                •
              </span>
              <span className="text-[#f5e9c8] font-medium">
                {isBn ? activeNode.roleBn : activeNode.role}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
