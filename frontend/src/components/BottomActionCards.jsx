import React, { useState } from "react";
import {
  ChevronRightIcon,
  EnvironmentIcon,
  TrajectoryIcon,
  ReportIcon
} from "./Icons";

export default function BottomActionCards({
  hindcast,
  impact,
  timeline = [],
  isDemoMode = false,
  onOpenTrajectory,
  onOpenEnvironmental,
  onOpenTimeline,
  onExpandedChange,
}) {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    const next = openSection === section ? null : section;
    setOpenSection(next);
    onExpandedChange?.(next);
  };

  const defaultTimelineItems = [
    { step: "Satellite Acquisition", timestamp: "18 Jul 2025, 10:28 AM", agent: "Sentinel-1A SAR (Team 1)", note: "Dual-pol C-band acquisition processed with U-Net++ segmentation" },
    { step: "Spill Detection & Masking", timestamp: "18 Jul 2025, 10:30 AM", agent: "AI Detection Engine (Team 1)", note: "Spill polygon (12.4 km²) & centroid verified with 87% confidence" },
    { step: "Reverse Drift Hindcast", timestamp: "18 Jul 2025, 10:34 AM", agent: "Forensics Engine (Team 2)", note: "OpenDrift backward trajectory modeled 24h with ERA5 marine currents" },
    { step: "AIS Correlation & Vessel Matching", timestamp: "18 Jul 2025, 10:38 AM", agent: "AIS Attribution Engine (Team 2)", note: "18 vessels filtered; 3 candidate vessels correlated with source corridor" },
    { step: "Environmental Exposure Analysis", timestamp: "18 Jul 2025, 10:41 AM", agent: "Impact Model (Team 3)", note: "Spatial overlap computed: Coral Reef (1.2 km²), Sanctuary (0.3 km²)" },
    { step: "Forensic Intelligence Report", timestamp: "18 Jul 2025, 10:42 AM", agent: "Decision Support System", note: "Comprehensive decision-support investigation dossier generated" }
  ];

  const activeTimeline = (timeline && timeline.length > 0) ? timeline : defaultTimelineItems;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start select-none">

      {/* ======================================================
          01 — TRAJECTORY & DRIFT PREDICTION
      ======================================================= */}
      <div
        className={`
          rounded-xl
          overflow-hidden
          bg-gradient-to-br
          from-slate-800/90
          to-slate-900/90
          border
          transition-all
          duration-300
          backdrop-blur-sm
          ${
            openSection === "trajectory"
              ? "border-cyan-400/70 shadow-[0_0_25px_rgba(6,182,219,0.3)]"
              : "border-cyan-500/30 hover:border-cyan-400/50"
          }
        `}
      >
        {/* HEADER BUTTON */}
        <button
          type="button"
          onClick={() => toggleSection("trajectory")}
          className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-700/40 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <span className="text-base font-mono font-bold text-cyan-400">01</span>
            <div>
              <h4 className="text-sm font-bold text-white tracking-wide">TRAJECTORY</h4>
              <p className="text-xs text-slate-400 mt-0.5">View drift prediction & source corridor</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider hidden sm:inline-block">
              {openSection === "trajectory" ? "Hide Details" : "Expand"}
            </span>
            <ChevronRightIcon
              className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${
                openSection === "trajectory" ? "rotate-90 text-cyan-300" : ""
              }`}
            />
          </div>
        </button>

        {/* EXPANDABLE SECTION */}
        <div
          className={`grid transition-all duration-300 ease-in-out ${
            openSection === "trajectory" ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-5 pb-5 pt-2 border-t border-cyan-500/20 space-y-4">
              {/* Header Tag */}
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-300 font-bold">
                  Hydrodynamic Drift & Origin Analysis
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
                  {isDemoMode ? "Simulated / Demo Data" : "Live ERA5 & OpenDrift"}
                </span>
              </div>

              {/* Trajectory Vector Graphic */}
              <div className="p-3 rounded-lg bg-slate-950/70 border border-cyan-500/30 flex flex-col gap-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-300">
                  <span>Current Spill</span>
                  <span className="text-yellow-400 font-bold">← Probable Origin</span>
                </div>
                <div className="relative py-1">
                  <svg viewBox="0 0 240 45" className="w-full h-10 overflow-visible">
                    <path d="M 15 35 Q 70 40 120 22 T 225 10" fill="none" stroke="#00e5ff" strokeWidth="2.5" strokeDasharray="4 4" className="animated-trajectory-line" />
                    <circle cx="15" cy="35" r="4" fill="#00e5ff" />
                    <circle cx="80" cy="31" r="3" fill="#00e5ff" />
                    <circle cx="150" cy="18" r="3" fill="#00e5ff" />
                    <circle cx="225" cy="10" r="9" fill="rgba(234,179,8,0.2)" stroke="#eab308" strokeWidth="2" />
                    <circle cx="225" cy="10" r="4" fill="#eab308" />
                  </svg>
                </div>
              </div>

              {/* Parameters Breakdown */}
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2.5 rounded-md bg-slate-900/80 border border-slate-700/60">
                  <span className="text-[10px] text-slate-400 uppercase block">Probable Origin Time</span>
                  <span className="text-slate-100 font-semibold text-[11px] block mt-0.5 truncate">
                    {hindcast?.probable_origin_time || "17 Jul 2025, 06:30 PM UTC"}
                  </span>
                </div>
                <div className="p-2.5 rounded-md bg-slate-900/80 border border-slate-700/60">
                  <span className="text-[10px] text-slate-400 uppercase block">Likely Release Window</span>
                  <span className="text-slate-100 font-semibold text-[11px] block mt-0.5 truncate">
                    {hindcast?.likely_release_window || "17 Jul 14:00 – 19:30 UTC"}
                  </span>
                </div>
                <div className="p-2.5 rounded-md bg-slate-900/80 border border-slate-700/60">
                  <span className="text-[10px] text-slate-400 uppercase block">Drift Direction</span>
                  <span className="text-cyan-300 font-bold text-[11px] block mt-0.5">
                    {hindcast?.drift_direction || "235° SW (South-West)"}
                  </span>
                </div>
                <div className="p-2.5 rounded-md bg-slate-900/80 border border-slate-700/60">
                  <span className="text-[10px] text-slate-400 uppercase block">Current & Wind</span>
                  <span className="text-slate-100 font-semibold text-[11px] block mt-0.5 truncate">
                    {hindcast?.current_velocity || "1.35 kts"} / {hindcast?.wind_forcing || "14 kts"}
                  </span>
                </div>
              </div>

              {/* Waypoints Sequence */}
              {hindcast?.waypoints && hindcast.waypoints.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                    Modeled Waypoint Steps
                  </span>
                  <div className="space-y-1">
                    {hindcast.waypoints.map((wp, idx) => (
                      <div key={idx} className="flex items-center justify-between text-[11px] font-mono bg-slate-950/50 px-2.5 py-1.5 rounded border border-slate-800">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: wp.color || "#00e5ff" }}></span>
                          <span className="text-slate-200 font-medium">{wp.name}</span>
                        </div>
                        <span className="text-slate-400 text-[10px]">{wp.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Scientific Disclaimer */}
              <p className="text-[10px] text-slate-400 leading-tight font-mono italic bg-slate-950/40 p-2 rounded border border-slate-800">
                * Decision-support visualization. Reverse-drift trajectory represents hydrodynamically modeled particle movement based on ERA5 & OpenDrift analysis.
              </p>

              {/* Interactive Drawer Action */}
              <button
                type="button"
                onClick={onOpenTrajectory}
                className="w-full py-2.5 px-3 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 hover:text-white border border-cyan-400/50 flex items-center justify-center gap-2 text-xs font-heading font-bold transition-all cursor-pointer"
              >
                <TrajectoryIcon className="w-4 h-4" />
                <span>Open Interactive Trajectory Drawer →</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================
          02 — ENVIRONMENTAL ISSUES (TEAM 3 IMPACT PIPELINE)
      ======================================================= */}
      <div
        className={`
          rounded-xl
          overflow-hidden
          bg-gradient-to-br
          from-slate-800/90
          to-slate-900/90
          border
          transition-all
          duration-300
          backdrop-blur-sm
          ${
            openSection === "environmental"
              ? "border-emerald-400/70 shadow-[0_0_25px_rgba(16,185,129,0.3)]"
              : "border-cyan-500/30 hover:border-emerald-400/50"
          }
        `}
      >
        {/* HEADER BUTTON */}
        <button
          type="button"
          onClick={() => toggleSection("environmental")}
          className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-700/40 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <span className="text-base font-mono font-bold text-emerald-400">02</span>
            <div>
              <h4 className="text-sm font-bold text-white tracking-wide">ENVIRONMENTAL ISSUES</h4>
              <p className="text-xs text-slate-400 mt-0.5">Explore ecological risk zones</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <EnvironmentIcon className="w-4 h-4" />
            </div>
            <ChevronRightIcon
              className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${
                openSection === "environmental" ? "rotate-90 text-emerald-300" : ""
              }`}
            />
          </div>
        </button>

        {/* EXPANDABLE SECTION */}
        <div
          className={`grid transition-all duration-300 ease-in-out ${
            openSection === "environmental" ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-5 pb-5 pt-2 border-t border-emerald-500/20 space-y-4">
              {/* Header Tag */}
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-300 font-bold">
                  Ecological Exposure & Vulnerability
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                  Team 3 Impact Pipeline
                </span>
              </div>

              {/* Overall Risk & Score Card */}
              <div className="p-3 rounded-lg bg-slate-950/70 border border-emerald-500/30 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Overall Risk Level</span>
                  <span className={`text-base font-heading font-black tracking-wide ${
                    (impact?.overall_risk || "HIGH") === "HIGH" ? "text-rose-400" : "text-amber-400"
                  }`}>
                    {impact?.overall_risk || "HIGH"}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Vulnerability Score</span>
                  <span className="text-lg font-mono font-bold text-emerald-300">
                    {impact?.risk_score || 82} / 100
                  </span>
                </div>
              </div>

              {/* Affected Features List */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                  Spatial Overlap & Proximity Analysis
                </span>
                {(impact?.habitats || [
                  { name: "Coral Reefs", risk: "HIGH", overlap_km2: 1.2, distance_km: 0.0, status: "Direct Exposure Zone", description: "Direct spatial overlap with coastal reef ecosystem." },
                  { name: "Marine Sanctuary", risk: "HIGH", overlap_km2: 0.3, distance_km: 0.0, status: "Direct Exposure Zone", description: "Intersection with Marine Sanctuary perimeter." },
                  { name: "Coastal Mangroves", risk: "MEDIUM", overlap_km2: 0.0, distance_km: 4.2, status: "Adjacent Risk", description: "Shoreline exposure potential within 36h." }
                ]).map((habitat, idx) => (
                  <div key={idx} className="p-2.5 rounded-md bg-slate-900/90 border border-slate-700/70 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">{habitat.name}</span>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                        habitat.risk === "HIGH" ? "bg-rose-950 text-rose-300 border border-rose-500/40" : "bg-emerald-950 text-emerald-300 border border-emerald-500/40"
                      }`}>
                        {habitat.risk}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 pt-0.5">
                      <span>Distance: <strong className="text-slate-100">{habitat.distance_km} km</strong></span>
                      <span>Spatial Overlap: <strong className="text-emerald-300">{habitat.overlap_km2} km²</strong></span>
                    </div>
                    {habitat.description && (
                      <p className="text-[10px] text-slate-400 font-sans leading-tight pt-1">
                        {habitat.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Responsible Language Disclaimer */}
              <p className="text-[10px] text-slate-400 leading-tight font-mono italic bg-slate-950/40 p-2 rounded border border-slate-800">
                * Assessment metrics reflect spatial proximity and potential environmental vulnerability. They do not constitute confirmed biological mortality or physical damage.
              </p>

              {/* Interactive Drawer Action */}
              <button
                type="button"
                onClick={onOpenEnvironmental}
                className="w-full py-2.5 px-3 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 hover:text-white border border-emerald-400/50 flex items-center justify-center gap-2 text-xs font-heading font-bold transition-all cursor-pointer"
              >
                <EnvironmentIcon className="w-4 h-4" />
                <span>Open Full Environmental Exposure Drawer →</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================
          03 — INVESTIGATION PROGRESSION TIMELINE
      ======================================================= */}
      <div
        className={`
          rounded-xl
          overflow-hidden
          bg-gradient-to-br
          from-slate-800/90
          to-slate-900/90
          border
          transition-all
          duration-300
          backdrop-blur-sm
          ${
            openSection === "timeline"
              ? "border-purple-400/70 shadow-[0_0_25px_rgba(168,85,247,0.3)]"
              : "border-cyan-500/30 hover:border-purple-400/50"
          }
        `}
      >
        {/* HEADER BUTTON */}
        <button
          type="button"
          onClick={() => toggleSection("timeline")}
          className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-700/40 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <span className="text-base font-mono font-bold text-purple-400">03</span>
            <div>
              <h4 className="text-sm font-bold text-white tracking-wide">INVESTIGATION TIMELINE</h4>
              <p className="text-xs text-slate-400 mt-0.5">Chronological audit trail</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-purple-400 uppercase tracking-wider hidden sm:inline-block">
              {openSection === "timeline" ? "Hide Audit" : "Expand"}
            </span>
            <ChevronRightIcon
              className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${
                openSection === "timeline" ? "rotate-90 text-purple-300" : ""
              }`}
            />
          </div>
        </button>

        {/* EXPANDABLE SECTION */}
        <div
          className={`grid transition-all duration-300 ease-in-out ${
            openSection === "timeline" ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-5 pb-5 pt-2 border-t border-purple-500/20 space-y-4">
              {/* Header Tag */}
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-widest text-purple-300 font-bold">
                  Forensic Pipeline Audit Log
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-400/40">
                  Automated Sequence
                </span>
              </div>

              {/* Timeline Items */}
              <div className="relative pl-5 space-y-3.5 before:content-[''] before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-purple-500/30">
                {activeTimeline.map((item, idx) => (
                  <div key={idx} className="relative space-y-1">
                    <span className="absolute -left-[18px] top-1 w-3 h-3 rounded-full bg-slate-900 border-2 border-purple-400" />
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-white">{item.step || item.title}</span>
                      <span className="text-[10px] font-mono text-purple-300">{item.timestamp || item.time}</span>
                    </div>
                    {item.agent && (
                      <span className="text-[10px] font-mono text-cyan-300 block">
                        Engine: {item.agent}
                      </span>
                    )}
                    {item.note && (
                      <p className="text-[11px] text-slate-300 font-sans leading-tight bg-slate-950/40 p-2 rounded border border-slate-800/80">
                        {item.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Scientific Disclaimer */}
              <p className="text-[10px] text-slate-400 leading-tight font-mono italic bg-slate-950/40 p-2 rounded border border-slate-800">
                * Event timeline represents automated agent workflow execution log for incident verification.
              </p>

              {/* Interactive Drawer Action */}
              <button
                type="button"
                onClick={onOpenTimeline}
                className="w-full py-2.5 px-3 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 hover:text-white border border-purple-400/50 flex items-center justify-center gap-2 text-xs font-heading font-bold transition-all cursor-pointer"
              >
                <ReportIcon className="w-4 h-4" />
                <span>Open Full Investigation Timeline Drawer →</span>
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
