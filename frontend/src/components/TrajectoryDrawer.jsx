import React from "react";
import { CloseIcon, TrajectoryIcon, InfoIcon } from "./Icons";

export default function TrajectoryDrawer({
  hindcast,
  onClose,
  onCenterMap
}) {
  if (!hindcast) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg h-full bg-slate-950/95 border-l border-cyan-500/30 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
        <div className="space-y-5">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-cyan-500/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                <TrajectoryIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-600/30 border border-cyan-500/40 text-cyan-300 font-bold">
                    MODULE 01
                  </span>
                  <h3 className="text-lg font-heading font-bold text-white tracking-wide">
                    HINDCAST TRAJECTORY
                  </h3>
                </div>
                <p className="text-xs text-slate-400">Reverse Drift Prediction & Source Corridor</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Probable Origin Highlight Banner */}
          <div className="glass-panel p-4 flex items-center justify-between bg-gradient-to-r from-sky-950/60 to-cyan-950/40 border-cyan-500/30">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                Probable Release Location
              </span>
              <div className="text-xl font-heading font-bold text-yellow-400">
                {hindcast.probable_origin ? `${hindcast.probable_origin[1].toFixed(4)}° N, ${hindcast.probable_origin[0].toFixed(4)}° E` : "12.4350° N, 74.7050° E"}
              </div>
              <p className="text-[11px] text-slate-300 font-mono mt-0.5">
                {hindcast.probable_origin_time || "17 Jul 2025, 06:30 PM UTC (-16h)"}
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-yellow-500/20 border border-yellow-400/50 flex items-center justify-center text-yellow-400 animate-pulse">
              <span className="w-4 h-4 rounded-full bg-yellow-400 shadow-[0_0_10px_#eab308]"></span>
            </div>
          </div>

          {/* Drift Simulation Parameters */}
          <div className="glass-panel p-4 space-y-2.5 text-xs">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-cyan-400 font-semibold border-b border-slate-800 pb-1.5">
              Ocean Drift & Hydrodynamic Telemetry
            </h4>
            <div className="grid grid-cols-2 gap-y-2 text-slate-300">
              <div><span className="text-slate-400">Release Window:</span> <strong className="text-slate-100 font-mono block">{hindcast.likely_release_window || "-16h to -24h"}</strong></div>
              <div><span className="text-slate-400">Drift Direction:</span> <strong className="text-cyan-300 font-mono block">{hindcast.drift_direction || "235° SW"}</strong></div>
              <div><span className="text-slate-400">Current Velocity:</span> <strong className="text-cyan-300 font-mono block">{hindcast.current_velocity || "1.35 knots"}</strong></div>
              <div><span className="text-slate-400">Wind Forcing:</span> <strong className="text-slate-100 font-mono block">{hindcast.wind_forcing || "14.2 kts @ WNW"}</strong></div>
              <div><span className="text-slate-400">Model Confidence:</span> <strong className="text-cyan-400 font-mono block">{hindcast.trajectory_confidence || 88}%</strong></div>
              <div><span className="text-slate-400">Corridor Area:</span> <strong className="text-cyan-400 font-mono block">{hindcast.source_corridor_km2 || 46.2} km²</strong></div>
            </div>
          </div>

          {/* Reverse Drift Step-by-Step Waypoints */}
          <div className="glass-panel p-4 space-y-3 text-xs">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-cyan-400 font-semibold border-b border-slate-800 pb-1.5">
              Temporal Backtracking Progression
            </h4>
            <div className="space-y-2">
              {(hindcast.waypoints || []).map((wp, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-slate-900/70 border border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: wp.color || "#00e5ff" }}></span>
                    <span className="font-medium text-slate-200">{wp.name}</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">{wp.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4 border-t border-slate-800">
          <button
            onClick={() => {
              onClose();
              if (onCenterMap) onCenterMap();
            }}
            className="w-full btn-primary justify-center text-sm py-2.5"
          >
            View & Center Trajectory on Map
          </button>
        </div>
      </div>
    </div>
  );
}
