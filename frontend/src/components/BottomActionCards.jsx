import React, { useState } from "react";
import {
  ChevronRightIcon,
  EnvironmentIcon,
} from "./Icons";

export default function BottomActionCards({
  onOpenTrajectory,
  onOpenEnvironmental,
  onOpenTimeline,
}) {
  const [openSection, setOpenSection] = useState(null);

  const timelineItems = [
    {
      time: "18 Jul 2025, 10:30 AM",
      title: "Spill Detected (Satellite)",
    },
    {
      time: "18 Jul 2025, 10:32 AM",
      title: "Hindcast / Backtracking",
    },
    {
      time: "18 Jul 2025, 10:55 AM",
      title: "AIS Correlation & Vessel Matching",
    },
    {
      time: "18 Jul 2025, 11:20 AM",
      title: "Environmental Assessment",
    },
    {
      time: "18 Jul 2025, 11:45 AM",
      title: "Investigation Report Generated",
    },
  ];

  const toggleSection = (section) => {
    setOpenSection((current) =>
      current === section ? null : section
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 select-none pt-1">

      {/* ======================================================
          01 — TRAJECTORY
      ======================================================= */}
      <div
        className={`
          rounded-lg
          overflow-hidden
          bg-gradient-to-br
          from-slate-800/80
          to-slate-900/80
          border
          transition-all
          duration-300
          min-h-[110px]
          backdrop-blur-sm

          ${
            openSection === "trajectory"
              ? "border-cyan-400/60 shadow-[0_0_20px_rgba(6,182,219,0.25)]"
              : "border-cyan-500/30 hover:border-cyan-400/50"
          }
        `}
      >
        {/* HEADER */}
        <button
          type="button"
          onClick={() => toggleSection("trajectory")}
          className="w-full min-h-[110px] px-5 py-4 flex items-center justify-between text-left hover:bg-slate-700/30 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="text-base font-mono font-bold text-cyan-400">01</span>
            <div>
              <h4 className="text-sm font-bold text-white">TRAJECTORY</h4>
              <p className="text-xs text-slate-400 mt-0.5">View drift prediction</p>
            </div>
          </div>

          <ChevronRightIcon
            className={`w-5 h-5 text-slate-400 transition-all duration-300 flex-shrink-0 ${
              openSection === "trajectory" ? "rotate-90 text-cyan-300" : ""
            }`}
          />
        </button>

        {/* CONTENT */}
        <div
          className={`grid transition-all duration-300 ease-in-out ${
            openSection === "trajectory" ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-5 pb-4">
              <p className="text-xs text-slate-300 mb-4">
                View drift prediction and source corridor
              </p>

              <div className="flex items-center justify-center relative py-2">
                <svg viewBox="0 0 240 45" className="w-full h-12 overflow-visible">
                  <path d="M 15 35 Q 70 40 120 22 T 225 10" fill="none" stroke="#00e5ff" strokeWidth="2.5" strokeDasharray="4 4" className="animated-trajectory-line" />
                  <circle cx="15" cy="35" r="3" fill="#00e5ff" />
                  <circle cx="80" cy="31" r="3" fill="#00e5ff" />
                  <circle cx="150" cy="18" r="3" fill="#00e5ff" />
                  <circle cx="225" cy="10" r="8" fill="rgba(0,229,255,0.2)" stroke="#00e5ff" strokeWidth="1.5" />
                  <circle cx="225" cy="10" r="3" fill="#00e5ff" />
                </svg>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-700/80">
                <button
                  type="button"
                  onClick={onOpenTrajectory}
                  className="w-full flex items-center justify-between text-xs text-slate-300 hover:text-cyan-300 transition-colors font-medium"
                >
                  <span>View Details</span>
                  <ChevronRightIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================
          02 — ENVIRONMENTAL ISSUES
      ======================================================= */}
      <div
        className={`
          rounded-lg
          overflow-hidden
          bg-gradient-to-br
          from-slate-800/80
          to-slate-900/80
          border
          transition-all
          duration-300
          min-h-[110px]
          backdrop-blur-sm

          ${
            openSection === "environmental"
              ? "border-cyan-400/60 shadow-[0_0_20px_rgba(6,182,219,0.25)]"
              : "border-cyan-500/30 hover:border-cyan-400/50"
          }
        `}
      >
        {/* HEADER */}
        <button
          type="button"
          onClick={() => toggleSection("environmental")}
          className="w-full min-h-[110px] px-5 py-4 flex items-center justify-between text-left hover:bg-slate-700/30 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="text-base font-mono font-bold text-emerald-400">02</span>
            <div>
              <h4 className="text-sm font-bold text-white">ENVIRONMENTAL ISSUES</h4>
              <p className="text-xs text-slate-400 mt-0.5">Explore risk zones</p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <EnvironmentIcon className="w-4.5 h-4.5" />
            </div>
            <ChevronRightIcon
              className={`w-5 h-5 text-slate-400 transition-all duration-300 ${
                openSection === "environmental" ? "rotate-90 text-emerald-300" : ""
              }`}
            />
          </div>
        </button>

        {/* CONTENT */}
        <div
          className={`grid transition-all duration-300 ease-in-out ${
            openSection === "environmental" ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-5 pb-4">
              <p className="text-xs text-slate-300 mb-3">Risk assessment and habitat impact data</p>

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Overall Risk</span>
                  <span className="font-bold text-rose-400">HIGH</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Risk Score</span>
                  <span className="font-mono font-bold text-slate-100">82/100</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Habitats</span>
                  <div className="flex items-center gap-1.5">
                    <span title="Coral Reef" className="w-6 h-6 rounded-full bg-rose-950/80 border border-rose-500/50 flex items-center justify-center text-sm">🪸</span>
                    <span title="Mangroves" className="w-6 h-6 rounded-full bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center text-sm">🌿</span>
                    <span title="Protected Area" className="w-6 h-6 rounded-full bg-blue-950/80 border border-blue-500/50 flex items-center justify-center text-sm">🛡️</span>
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-700/80">
                <button
                  type="button"
                  onClick={onOpenEnvironmental}
                  className="w-full flex items-center justify-between text-xs text-slate-300 hover:text-emerald-300 transition-colors font-medium"
                >
                  <span>View Details</span>
                  <ChevronRightIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================
          03 — INVESTIGATION PROGRESSION TIMELINE
      ======================================================= */}
      <div
        className={`
          rounded-lg
          overflow-hidden
          bg-gradient-to-br
          from-slate-800/80
          to-slate-900/80
          border
          transition-all
          duration-300
          min-h-[110px]
          backdrop-blur-sm

          ${
            openSection === "timeline"
              ? "border-cyan-400/60 shadow-[0_0_20px_rgba(6,182,219,0.25)]"
              : "border-cyan-500/30 hover:border-cyan-400/50"
          }
        `}
      >
        {/* HEADER */}
        <button
          type="button"
          onClick={() => toggleSection("timeline")}
          className="w-full min-h-[110px] px-5 py-4 flex items-center justify-between text-left hover:bg-slate-700/30 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="text-base font-mono font-bold text-purple-400">03</span>
            <div>
              <h4 className="text-sm font-bold text-white">INVESTIGATION TIMELINE</h4>
              <p className="text-xs text-slate-400 mt-0.5">Progression of events</p>
            </div>
          </div>

          <ChevronRightIcon
            className={`w-5 h-5 text-slate-400 transition-all duration-300 flex-shrink-0 ${
              openSection === "timeline" ? "rotate-90 text-purple-300" : ""
            }`}
          />
        </button>

        {/* CONTENT */}
        <div
          className={`grid transition-all duration-300 ease-in-out ${
            openSection === "timeline" ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-5 pb-4">
              <div className="relative pl-5 space-y-2 before:content-[''] before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-cyan-500/25">
                {timelineItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="relative flex items-center justify-between gap-3 text-[11px] font-mono leading-tight"
                  >
                    <span className="absolute -left-[14px] top-0.5 w-3 h-3 rounded-full bg-slate-900 border border-cyan-400/60" />
                    <span className="text-slate-400 whitespace-nowrap flex-shrink-0">{item.time}</span>
                    <span className="text-slate-300 truncate flex-1">{item.title}</span>
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-3 border-t border-slate-700/80">
                <button
                  type="button"
                  onClick={onOpenTimeline}
                  className="w-full flex items-center justify-between text-xs text-slate-300 hover:text-purple-300 transition-colors font-medium"
                >
                  <span>View Full Timeline</span>
                  <ChevronRightIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
