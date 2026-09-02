import React from "react";
import { CloseIcon, ReportIcon, ShieldRadarIcon } from "./Icons";

export default function TimelineDrawer({
  timeline = [],
  onClose,
  onOpenReport
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/65 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg h-full bg-slate-950/95 border-l border-purple-400/30 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
        <div className="space-y-5">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-purple-400/20 pb-4">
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
                    INVESTIGATION TIMELINE
                  </h3>
                </div>
                <p className="text-xs text-slate-300">Sequential Forensic Analysis Pipeline</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Timeline Milestones */}
          <div className="space-y-3">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-purple-300 font-semibold px-1">
              End-to-End Pipeline Progression
            </h4>

            <div className="relative pl-6 space-y-4 before:content-[''] before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-cyan-400 before:via-purple-500 before:to-emerald-400">
              {timeline.map((item, idx) => (
                <div
                  key={idx}
                  className="relative glass-panel p-3.5 space-y-1.5 text-xs border-cyan-500/20 bg-slate-900/80 hover:border-cyan-400/40 transition-all"
                >
                  {/* Timeline Dot */}
                  <span className="absolute -left-[27px] top-4 w-3.5 h-3.5 rounded-full bg-slate-950 border-2 border-cyan-400 shadow-[0_0_8px_#00e5ff] flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-300"></span>
                  </span>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[10px] text-cyan-400 font-bold">
                        0{idx + 1}
                      </span>
                      <h5 className="font-heading font-bold text-white text-sm">
                        {item.step}
                      </h5>
                    </div>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                      {item.status || "Completed"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-slate-400 text-[11px] font-mono">
                    <span className="text-slate-300 font-medium">{item.agent}</span>
                    <span className="text-cyan-300">{item.timestamp}</span>
                  </div>

                  {item.note && (
                    <p className="text-[11px] text-slate-300 leading-relaxed pt-1 border-t border-slate-800">
                      {item.note}
                    </p>
                  )}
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
              if (onOpenReport) onOpenReport();
            }}
            className="w-full btn-primary justify-center text-sm py-2.5"
          >
            Open Full Investigation Dossier
          </button>
        </div>
      </div>
    </div>
  );
}
