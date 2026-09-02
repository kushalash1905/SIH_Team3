import React from "react";
import { InfoIcon, VesselIcon } from "./Icons";

export default function CandidateVessels({
  candidates = [],
  selectedVesselId,
  onSelectVessel
}) {
  const renderWaveform = (waveform = [], strokeColor = "#00e5ff") => {
    if (!waveform || waveform.length === 0) return null;
    const points = waveform
      .map((val, idx) => {
        const x = (idx / (waveform.length - 1)) * 240;
        const y = 26 - (val / 100) * 20;
        return `${x},${y}`;
      })
      .join(" ");

    return (
      <svg viewBox="0 0 240 30" className="w-full h-7 overflow-visible opacity-80">
        <polyline
          fill="none"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
          className="waveform-glow"
        />
      </svg>
    );
  };

  const getRankBadgeStyles = (rank) => {
    switch (rank) {
      case 1:
        return {
          bg: "bg-cyan-500 text-slate-950 shadow-[0_0_12px_rgba(0,229,255,0.7)] font-black",
          border: "border-cyan-400/50",
          stroke: "#00e5ff",
          cardBorder: "border-cyan-400/40"
        };
      case 2:
        return {
          bg: "bg-emerald-600/90 text-white shadow-[0_0_10px_rgba(16,185,129,0.5)] font-bold",
          border: "border-emerald-500/40",
          stroke: "#34d399",
          cardBorder: "border-slate-800"
        };
      case 3:
      default:
        return {
          bg: "bg-purple-600/90 text-white shadow-[0_0_10px_rgba(168,85,247,0.5)] font-bold",
          border: "border-purple-500/40",
          stroke: "#c084fc",
          cardBorder: "border-slate-800"
        };
    }
  };

  return (
    <div className="w-full h-full grid grid-rows-[auto_minmax(0,1fr)_auto] gap-2 min-h-0 select-none">
      {/* Header */}
      <div className="flex items-center justify-between px-0.5 flex-shrink-0">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-300 font-bold">
          Candidate Vessels (Top 3)
        </span>
        <span title="AIS-correlated candidate vessels based on hindcast source corridor">
          <InfoIcon className="w-4 h-4 text-cyan-400" />
        </span>
      </div>

      {/* 3 Candidate Cards — equal-height grid rows */}
      <div className="min-h-0 grid grid-rows-[repeat(3,minmax(0,1fr))] gap-3 overflow-hidden">
        {candidates.slice(0, 3).map((vessel, index) => {
          const rank = vessel.rank || index + 1;
          const isSelected = selectedVesselId === vessel.vessel_id;
          const styles = getRankBadgeStyles(rank);

          return (
            <div
              key={vessel.vessel_id}
              onClick={() => onSelectVessel(vessel)}
              className={`min-h-0 flex flex-col justify-between p-3 relative overflow-hidden cursor-pointer transition-all rounded-lg border backdrop-blur-sm ${
                isSelected
                  ? "border-cyan-400/60 bg-slate-800/70 shadow-[0_0_20px_rgba(6,182,219,0.4)]"
                  : "border-cyan-500/30 bg-slate-800/60 hover:border-cyan-400/50 hover:bg-slate-800/80"
              }`}
            >
              {/* Top Row: Rank Badge & Vessel Icon */}
              <div className="flex items-center justify-between mb-1 flex-shrink-0">
                <span
                  className={`w-7 h-7 rounded-md flex items-center justify-center text-sm font-bold leading-none ${styles.bg}`}
                >
                  {rank}
                </span>
                <div className="text-slate-300 flex items-center gap-1">
                  <VesselIcon className="w-4.5 h-4.5 text-slate-300" />
                </div>
              </div>

              {/* Vessel Identification & Score */}
              <div className="flex flex-col items-center text-center flex-1 min-h-0 justify-center">
                <h3 className="text-sm font-bold text-white tracking-tight leading-tight">
                  {vessel.vessel_id}
                </h3>
                <div className="mt-0.5">
                  <span className="text-lg font-mono font-bold text-cyan-300 block">
                    {vessel.match_score || vessel.relevance_score}%
                  </span>
                </div>
                <span className="text-xs text-slate-300 font-medium mt-0.5">
                  Match Score
                </span>
                {vessel.vessel_name && (
                  <span className="text-[10px] text-slate-400 truncate max-w-[180px] mt-1">
                    {vessel.vessel_name}
                  </span>
                )}
              </div>

              {/* Distance and Time gap */}
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-300 px-1 py-1 border-t border-slate-700/80 mt-1 flex-shrink-0">
                <span>{vessel.distance_km} km</span>
                <span>{vessel.time_gap_minutes} min ago</span>
              </div>

              {/* Waveform Signal */}
              <div className="mt-1 -mx-1 flex-shrink-0">
                {renderWaveform(vessel.waveform, styles.stroke)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Decision Support Disclaimer */}
      <p className="text-[8px] text-slate-400 leading-tight px-0.5 font-mono italic flex-shrink-0">
        * Candidate identification is decision-support evidence and is not proof of responsibility.
      </p>
    </div>
  );
}
