import React from "react";
import { CloseIcon, EnvironmentIcon, InfoIcon } from "./Icons";

export default function EnvironmentalDrawer({
  impact,
  onClose
}) {
  if (!impact) return null;

  const riskScore = impact.risk_score || 82;
  const overallRisk = impact.overall_risk || "HIGH";
  const habitats = impact.habitats || [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg h-full bg-slate-950/95 border-l border-emerald-500/30 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
        <div className="space-y-5">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-emerald-500/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                <EnvironmentIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-bold">
                    MODULE 02
                  </span>
                  <h3 className="text-lg font-heading font-bold text-white tracking-wide">
                    ENVIRONMENTAL EXPOSURE
                  </h3>
                </div>
                <p className="text-xs text-slate-400">Potential Habitat Vulnerability Assessment</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Environmental Risk Score Banner */}
          <div className="glass-panel p-4 flex items-center justify-between bg-gradient-to-r from-emerald-950/60 to-teal-950/40 border-emerald-500/30">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                Potential Exposure Vulnerability
              </span>
              <div className="text-2xl font-heading font-bold text-emerald-400 flex items-center gap-2">
                {riskScore} <span className="text-sm font-normal text-slate-300">/ 100</span>
                <span className={`text-xs font-mono px-2 py-0.5 rounded ${
                  overallRisk === "HIGH" ? "bg-rose-500/20 text-rose-400 border border-rose-500/30" : "bg-amber-500/20 text-amber-300"
                }`}>
                  {overallRisk} RISK
                </span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <EnvironmentIcon className="w-7 h-7" />
            </div>
          </div>

          {/* Habitat Breakdown Cards */}
          <div className="space-y-3">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-emerald-400 font-semibold px-1">
              Sensitive Marine Habitats & Proximity
            </h4>

            {habitats.map((hab, idx) => (
              <div key={idx} className="glass-panel p-3.5 space-y-2 text-xs border-emerald-500/20">
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-white text-sm">
                    {hab.name}
                  </span>
                  <span className={`font-mono text-[10px] px-2 py-0.5 rounded font-bold ${
                    hab.risk === "HIGH"
                      ? "bg-rose-900/60 text-rose-300 border border-rose-500/40"
                      : "bg-amber-900/60 text-amber-300 border border-amber-500/40"
                  }`}>
                    {hab.risk} RISK
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-slate-300 font-mono text-[11px]">
                  <div>Overlap: <strong className="text-cyan-300">{hab.overlap_km2} km²</strong></div>
                  <div>Distance: <strong className="text-cyan-300">{hab.distance_km} km</strong></div>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed pt-1 border-t border-slate-800">
                  {hab.description}
                </p>
              </div>
            ))}
          </div>

          {/* Decision Support Guidance */}
          <div className="glass-panel p-3.5 space-y-2 text-xs border-cyan-500/20 bg-slate-900/70">
            <h5 className="font-mono text-[10px] uppercase text-cyan-400 font-bold">
              Response Containment Priority
            </h5>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Prioritize deployment of offshore deflection booms along the southern coral reef buffer perimeter. Secondary boom assets should monitor tidal influx into the estuarine mangrove channel.
            </p>
          </div>
        </div>

        {/* Bottom Legal Notice */}
        <div className="pt-4 border-t border-slate-800">
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-700/60 flex items-start gap-2.5 text-[11px] text-slate-400 leading-snug font-mono">
            <InfoIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              <strong>CLASSIFICATION:</strong> Potential Environmental Exposure is a decision-support vulnerability metric based on GIS overlays. It is not a confirmed biological damage or mortality claim.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
