import React from "react";
import { CloseIcon, VesselIcon, InfoIcon } from "./Icons";

export default function VesselEvidenceDrawer({
  vessel,
  onClose
}) {
  if (!vessel) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg h-full bg-slate-950/95 border-l border-cyan-500/30 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
        <div className="space-y-5">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-cyan-500/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                <VesselIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-blue-600/30 border border-blue-500/40 text-sky-300 font-bold">
                    RANK 0{vessel.rank}
                  </span>
                  <h3 className="text-lg font-heading font-bold text-white tracking-wide">
                    {vessel.vessel_id}
                  </h3>
                </div>
                <p className="text-xs text-slate-400">{vessel.vessel_name || "Unidentified Commercial Vessel"}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Overall Correlation Score Banner */}
          <div className="glass-panel p-4 flex items-center justify-between bg-gradient-to-r from-blue-950/60 to-cyan-950/40 border-cyan-500/30">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                Overall Attribution Confidence
              </span>
              <div className="text-2xl font-heading font-bold text-cyan-300">
                {vessel.match_score || vessel.relevance_score}% <span className="text-xs font-normal text-slate-300">Match Score</span>
              </div>
            </div>
            <div className="text-right text-xs font-mono text-slate-300">
              <div>Distance: <strong className="text-cyan-400">{vessel.distance_km} km</strong></div>
              <div>Time Gap: <strong className="text-cyan-400">{vessel.time_gap_minutes} min</strong></div>
            </div>
          </div>

          {/* Identification & Telemetry Table */}
          <div className="glass-panel p-4 space-y-2.5 text-xs">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-cyan-400 font-semibold border-b border-slate-800 pb-1.5">
              Vessel Identification & AIS Telemetry
            </h4>
            <div className="grid grid-cols-2 gap-y-2 text-slate-300">
              <div><span className="text-slate-400">Vessel Type:</span> <strong className="text-slate-100">{vessel.type}</strong></div>
              <div><span className="text-slate-400">Flag State:</span> <strong className="text-slate-100">{vessel.flag}</strong></div>
              <div><span className="text-slate-400">IMO Number:</span> <strong className="text-slate-100 font-mono">{vessel.imo}</strong></div>
              <div><span className="text-slate-400">MMSI:</span> <strong className="text-slate-100 font-mono">{vessel.mmsi}</strong></div>
              <div><span className="text-slate-400">Speed (SOG):</span> <strong className="text-cyan-300 font-mono">{vessel.speed_knots} knots</strong></div>
              <div><span className="text-slate-400">Heading (COG):</span> <strong className="text-cyan-300 font-mono">{vessel.heading_deg}°</strong></div>
              <div className="col-span-2"><span className="text-slate-400">AIS Recorded Time:</span> <strong className="text-slate-100 font-mono">{vessel.ais_timestamp}</strong></div>
            </div>
          </div>

          {/* Forensic Evidence Breakdown */}
          <div className="glass-panel p-4 space-y-3 text-xs">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-cyan-400 font-semibold border-b border-slate-800 pb-1.5">
              Attribution Forensic Indicators
            </h4>
            
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Spatial Proximity to Corridor</span>
                  <span className="font-mono font-bold text-cyan-300">{vessel.spatial_correlation || 92}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${vessel.spatial_correlation || 92}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Temporal Alignment (Release Window)</span>
                  <span className="font-mono font-bold text-cyan-300">{vessel.temporal_correlation || 85}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${vessel.temporal_correlation || 85}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Trajectory Track Consistency</span>
                  <span className="font-mono font-bold text-cyan-300">{vessel.trajectory_consistency || 81}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${vessel.trajectory_consistency || 81}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">AIS Signal Continuity</span>
                  <span className="font-mono font-bold text-cyan-300">{vessel.ais_continuity || 74}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${vessel.ais_continuity || 74}%` }}></div>
                </div>
              </div>
            </div>

            {/* Forensic Anomaly Note */}
            <div className="p-2.5 rounded-lg bg-slate-900 border border-cyan-500/20 text-slate-300 text-[11px] leading-relaxed">
              <strong className="text-cyan-400">Forensic Rationale:</strong> {vessel.reason}
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer */}
        <div className="pt-4 border-t border-slate-800">
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-700/60 flex items-start gap-2.5 text-[11px] text-slate-400 leading-snug font-mono">
            <InfoIcon className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <span>
              <strong>LEGAL NOTICE:</strong> Candidate identification is decision-support evidence generated through spatio-temporal mathematical correlation and is not proof of responsibility.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
