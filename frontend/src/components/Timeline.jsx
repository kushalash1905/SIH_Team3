import React from "react";

export default function Timeline({ timeline = [] }) {
  if (!timeline || timeline.length === 0) return null;

  return (
    <div className="glass-panel p-4 space-y-3">
      <div className="flex items-center justify-between border-b border-cyan-500/15 pb-2">
        <span className="text-[11px] font-mono uppercase tracking-widest text-slate-300 font-semibold">
          Investigation Progression Timeline
        </span>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
          Complete Workflow
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-2 text-xs">
        {timeline.map((item, index) => (
          <div
            key={index}
            className="p-2.5 rounded-xl bg-slate-900/80 border border-cyan-500/15 flex flex-col justify-between gap-1 hover:border-cyan-400/40 transition-all"
          >
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_6px_#00e5ff]"></span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
                0{index + 1}
              </span>
            </div>
            <h5 className="font-heading font-bold text-white text-xs leading-tight">
              {item.step}
            </h5>
            <span className="text-[10px] font-mono text-slate-400">
              {item.timestamp}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
