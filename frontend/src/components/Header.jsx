import React from "react";
import { ReportIcon, UserAvatarIcon } from "./Icons";

export default function Header({
  incidents = [],
  selectedIncidentId = "INC-2025-001",
  onSelectIncident,
  onOpenReport,
  isDemoMode = false,
  onNavigateHome,
  spillDetected = true
}) {
  return (
    <header className="h-[56px] px-6 bg-gradient-to-r from-[#071A24] to-[#0B3440] border-b border-[#17404B] flex items-center justify-between z-30 select-none flex-shrink-0">
      {/* Left: Brand / Logo */}
      <div 
        onClick={onNavigateHome}
        className="flex items-center gap-3 cursor-pointer group"
      >
        <div className="flex flex-col">
          <h1 className="font-heading text-[22px] font-[800] tracking-[0.5px] text-[#E8F4F5] leading-none">
            OCEAN SENTINEL
          </h1>
          <p className="text-[12px] text-[#8FAEB5] font-medium mt-1">
            Satellite Oil Spill & Vessel Attribution
          </p>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Compact spill status indicator */}
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wide border flex-shrink-0 ${
            spillDetected
              ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-400"
              : "bg-rose-500/15 border-rose-500/40 text-rose-400"
          }`}
          title={spillDetected ? "Oil spill detected by satellite" : "No spill detected"}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
              spillDetected ? "bg-emerald-400" : "bg-rose-400"
            }`}
          />
          {spillDetected ? "Spill Detected" : "No Spill Detected"}
        </span>

        {/* Report Dossier Icon Button */}
        <button 
          onClick={onOpenReport}
          title="Open Investigation Dossier"
          className="w-10 h-10 flex items-center justify-center rounded-lg text-[#8FAEB5] hover:text-[#18B8C8] hover:bg-[#0B3440]/50 transition-colors cursor-pointer"
        >
          <ReportIcon className="w-[22px] h-[22px]" />
        </button>

        {/* User Profile Avatar Icon Button */}
        <button 
          title="Investigator Profile"
          className="w-10 h-10 flex items-center justify-center rounded-lg text-[#8FAEB5] hover:text-[#18B8C8] hover:bg-[#0B3440]/50 transition-colors cursor-pointer"
        >
          <UserAvatarIcon className="w-[22px] h-[22px]" />
        </button>
      </div>
    </header>
  );
}
