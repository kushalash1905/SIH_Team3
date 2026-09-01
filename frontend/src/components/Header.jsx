import React from "react";
import { ShieldRadarIcon, SunMoonIcon, ReportIcon, UserAvatarIcon } from "./Icons";

export default function Header({
  incidents = [],
  selectedIncidentId = "INC-2025-001",
  onSelectIncident,
  onOpenReport,
  isDemoMode = false,
  onNavigateHome
}) {
  return (
    <header className="h-20 px-6 bg-gradient-to-r from-[#1a9cbd] to-[#18b4d0] flex items-center justify-between sticky top-0 z-30 select-none shadow-lg">
      {/* Left: Brand / Logo */}
      <div 
        onClick={onNavigateHome}
        className="flex items-center gap-3 cursor-pointer group"
      >
        <div className="w-10 h-10 rounded-lg bg-white/20 border border-white/30 flex items-center justify-center">
          <ShieldRadarIcon className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="font-heading text-xl font-bold tracking-wider text-white leading-none">
            OCEAN SENTINEL
          </h1>
          <p className="text-xs text-white/90 font-medium mt-0.5">
            Satellite Oil Spill & Vessel Attribution
          </p>
        </div>
      </div>

      {/* Right Controls matching reference */}
      <div className="flex items-center gap-4">
        {/* System Status Pill */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          <div className="flex flex-col">
            <span className="text-[8px] uppercase tracking-wider text-white/80 font-mono leading-none">System Status</span>
            <span className="text-xs font-semibold text-white leading-tight">
              All Systems Operational
            </span>
          </div>
        </div>

        {/* Incident ID Dropdown Selector */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-white/20">
          <div className="flex flex-col text-left">
            <label htmlFor="incident-select" className="text-[8px] uppercase tracking-wider text-white/80 font-mono font-medium leading-none">
              Incident ID
            </label>
            <select
              id="incident-select"
              value={selectedIncidentId}
              onChange={(e) => onSelectIncident && onSelectIncident(e.target.value)}
              className="bg-transparent text-xs font-semibold text-white font-mono focus:outline-none cursor-pointer leading-tight"
            >
              {incidents.map((inc) => (
                <option key={inc.id} value={inc.id} className="bg-[#1a6478] text-white font-mono">
                  {inc.id}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Report Dossier Icon Button */}
        <button 
          onClick={onOpenReport}
          title="Open Investigation Dossier"
          className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-all cursor-pointer"
        >
          <ReportIcon className="w-5 h-5" />
        </button>

        {/* Theme Settings Icon Button */}
        <button 
          title="Theme & Display Settings"
          className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-all cursor-pointer"
        >
          <SunMoonIcon className="w-5 h-5" />
        </button>

        {/* User Profile Avatar Icon Button */}
        <button 
          title="Investigator Profile"
          className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-all cursor-pointer"
        >
          <UserAvatarIcon className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
