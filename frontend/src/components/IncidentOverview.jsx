import React from "react";
import { InfoIcon, DropletIcon, RadarIcon } from "./Icons";

export default function IncidentOverview({
  overview,
  onOpenEnvironmental
}) {
  if (!overview) return null;

  const confidencePct = Math.round((overview.confidence || 0.85) * 100);
  const riskScore = overview.risk_score || 82;
  const riskLevel = overview.risk_level || "HIGH";

  // Radial gauge needle calculation (-90 deg to +90 deg)
  const needleRotation = -90 + (riskScore / 100) * 180;

  return (
    <div className="w-80 h-full flex flex-col justify-between gap-3.5 select-none shrink-0">
      {/* 1. INCIDENT OVERVIEW CARD */}
      <div className="flex-1 flex flex-col bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-cyan-500/40 rounded-xl p-4 backdrop-blur-sm">
        <div className="flex items-center justify-between border-b border-cyan-500/30 pb-2.5 mb-3">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-300 font-bold">
            Incident Overview
          </span>
          <span title="Incident detection telemetry parameters">
            <InfoIcon className="w-4 h-4 text-cyan-400 cursor-pointer" />
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-around py-0.5 space-y-2.5">
          {/* Detected */}
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Detected
            </span>
            <span className="text-sm text-slate-100 font-medium">
              {overview.detection_time || "18 Jul 2025, 10:30 AM"}
            </span>
          </div>

          {/* Location */}
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Location
            </span>
            <span className="text-sm text-slate-100 font-semibold">
              {overview.location || "Arabian Sea"}
            </span>
          </div>

          {/* Spill Area */}
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Area
            </span>
            <span className="text-lg text-cyan-300 font-bold">
              {overview.spill_area_km2 || "12.4"} km²
            </span>
          </div>

          {/* Confidence */}
          <div className="flex flex-col gap-1.5 pt-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Confidence
              </span>
              <span className="font-mono text-sm text-cyan-300 font-bold">
                {confidencePct}%
              </span>
            </div>
            {/* Progress bar */}
            <div className="w-full h-2 rounded-full bg-slate-700 overflow-hidden border border-cyan-500/30">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-cyan-300"
                style={{ width: `${confidencePct}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. SPILL STATUS / DETECTED CARD */}
      <div className="flex-1 flex flex-col bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-cyan-500/40 rounded-xl p-4 backdrop-blur-sm items-center text-center">
        <div className="w-full flex items-center justify-between border-b border-cyan-500/30 pb-2.5 mb-3">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-300 font-bold">
            Spill Status
          </span>
          <div className="w-5 h-5 rounded-full bg-cyan-500/30 border border-cyan-400/60 flex items-center justify-center animate-pulse">
            <RadarIcon className="w-3 h-3 text-cyan-300" />
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center my-auto">
          {/* Droplet Icon */}
          <div className="w-12 h-12 rounded-lg bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300">
            <DropletIcon className="w-6 h-6" />
          </div>

          <h3 className="text-lg font-heading font-bold text-white mt-2">
            {overview.status || "DETECTED"}
          </h3>
          <p className="text-xs text-slate-300 max-w-[220px] mt-1">
            {overview.status_detail || "Oil spill detected by satellite"}
          </p>
        </div>

        <div className="w-full pt-2.5 border-t border-cyan-500/30 mt-2.5">
          <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 font-semibold uppercase inline-block">
            Satellite Verified
          </span>
        </div>
      </div>

      {/* 3. RISK LEVEL GAUGE CARD */}
      <div 
        onClick={onOpenEnvironmental}
        className="flex-1 flex flex-col bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-cyan-500/40 rounded-xl p-4 backdrop-blur-sm items-center text-center hover:border-cyan-400/60 cursor-pointer transition-all group"
      >
        <div className="w-full flex items-center justify-between border-b border-cyan-500/30 pb-2.5 mb-3">
          <span className="text-xs font-mono uppercase tracking-widest text-slate-300 font-bold">
            Risk Level
          </span>
          <span className="text-xs font-mono text-cyan-400 group-hover:text-cyan-300">
            Details →
          </span>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center my-auto">
          <span className={`text-2xl font-heading font-black tracking-wider ${
            riskLevel === "HIGH" ? "text-red-400" : "text-amber-400"
          }`}>
            {riskLevel}
          </span>

          {/* Gauge */}
          <div className="relative w-32 h-16 my-1.5 flex items-end justify-center">
            <svg viewBox="0 0 100 50" className="w-full h-full">
              <defs>
                <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="50%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>
              </defs>
              <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" strokeLinecap="round" />
              <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="url(#gaugeGrad)" strokeWidth="8" strokeLinecap="round" />
              <circle cx="50" cy="48" r="4" fill="#00e5ff" />
              <line x1="50" y1="48" x2="50" y2="14" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" style={{ transformOrigin: "50px 48px", transform: `rotate(${needleRotation}deg)`, transition: "transform 0.8s ease" }} />
            </svg>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-xs text-slate-300 group-hover:text-cyan-300">
              Environmental Risk
            </span>
            <span className="text-xs font-mono font-bold text-cyan-300">
              {riskScore} / 100
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
