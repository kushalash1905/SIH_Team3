import React from "react";
import { CloseIcon, ReportIcon, DownloadIcon, PrinterIcon, LayersIcon } from "./Icons";

export default function QuickActionsDrawer({
  onClose,
  onOpenReport,
  onExportGeoJSON,
  onOpenTrajectory,
  onOpenEnvironmental
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md h-full bg-slate-950/95 border-l border-purple-500/30 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
        <div className="space-y-5">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-purple-500/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-purple-300">
                <ReportIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-600/30 border border-purple-500/40 text-purple-300 font-bold">
                    MODULE 03
                  </span>
                  <h3 className="text-lg font-heading font-bold text-white tracking-wide">
                    QUICK ACTIONS
                  </h3>
                </div>
                <p className="text-xs text-slate-400">Investigation Outputs & Operational Tools</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Actions List */}
          <div className="space-y-3">
            {/* Primary: Generate Report */}
            <div
              onClick={() => {
                onClose();
                onOpenReport();
              }}
              className="glass-panel p-4 flex items-center justify-between bg-gradient-to-r from-purple-950/70 to-slate-900 border-purple-500/40 hover:border-purple-400 cursor-pointer group transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center text-purple-300 group-hover:scale-105 transition-transform">
                  <PrinterIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-heading font-bold text-white group-hover:text-purple-300 transition-colors">
                    Generate Investigation Report
                  </h4>
                  <p className="text-xs text-slate-400">
                    Comprehensive 8-section attribution & impact dossier
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-purple-400">Open &rarr;</span>
            </div>

            {/* Export GeoJSON */}
            <div
              onClick={onExportGeoJSON}
              className="glass-panel p-4 flex items-center justify-between hover:border-cyan-400/40 cursor-pointer group transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300 group-hover:scale-105 transition-transform">
                  <DownloadIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-heading font-bold text-white group-hover:text-cyan-300 transition-colors">
                    Export Incident GeoJSON Bundle
                  </h4>
                  <p className="text-xs text-slate-400">
                    Spill, trajectory, corridor & vessel point features
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-cyan-400">Save &darr;</span>
            </div>

            {/* View Drift Model */}
            <div
              onClick={() => {
                onClose();
                onOpenTrajectory();
              }}
              className="glass-panel p-4 flex items-center justify-between hover:border-sky-400/40 cursor-pointer group transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-300 group-hover:scale-105 transition-transform">
                  <LayersIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-heading font-bold text-white group-hover:text-sky-300 transition-colors">
                    Inspect Hindcast Drifts
                  </h4>
                  <p className="text-xs text-slate-400">
                    Review ERA5 ocean currents and temporal corridor
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-sky-400">View &rarr;</span>
            </div>

            {/* View Environmental Exposure */}
            <div
              onClick={() => {
                onClose();
                onOpenEnvironmental();
              }}
              className="glass-panel p-4 flex items-center justify-between hover:border-emerald-400/40 cursor-pointer group transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300 group-hover:scale-105 transition-transform">
                  <ReportIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-heading font-bold text-white group-hover:text-emerald-300 transition-colors">
                    Environmental Risk Breakdown
                  </h4>
                  <p className="text-xs text-slate-400">
                    Check coral reef and marine protected area overlaps
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400">View &rarr;</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-800 text-center">
          <p className="text-[11px] text-slate-400 font-mono">
            Ocean Sentinel Command &bull; SIH Team 3 Integration Engine
          </p>
        </div>
      </div>
    </div>
  );
}
