import React from "react";
import { ShieldRadarIcon, ChevronRightIcon, DropletIcon, TrajectoryIcon, VesselIcon, EnvironmentIcon, ReportIcon } from "../components/Icons";

export default function LandingPage({
  onStartInvestigation,
  onViewDemo
}) {
  const pipelineSteps = [
    {
      num: "01",
      title: "Satellite SAR",
      desc: "Sentinel-1 dual-pol C-Band acquisition",
      icon: ShieldRadarIcon
    },
    {
      num: "02",
      title: "Spill Detection",
      desc: "U-Net++ SAR oil emulsion segmentation",
      icon: DropletIcon
    },
    {
      num: "03",
      title: "Hindcast Drift",
      desc: "OpenDrift reverse backtracking with ERA5",
      icon: TrajectoryIcon
    },
    {
      num: "04",
      title: "AIS Correlation",
      desc: "Spatio-temporal candidate attribution",
      icon: VesselIcon
    },
    {
      num: "05",
      title: "Ecosystem Exposure",
      desc: "Spatial overlay of reefs, mangroves & reserves",
      icon: EnvironmentIcon
    },
    {
      num: "06",
      title: "Forensic Report",
      desc: "Decision-support investigation dossier",
      icon: ReportIcon
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-cyan-500 selection:text-black relative overflow-hidden">
      {/* Background Ambience / Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-cyan-500/10 via-blue-600/5 to-transparent blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-gradient-to-t from-blue-900/10 to-transparent blur-3xl pointer-events-none"></div>

      {/* Top Navbar */}
      <header className="px-6 py-5 flex items-center justify-between border-b border-cyan-500/15 backdrop-blur-md sticky top-0 z-20 bg-slate-950/70">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(0,229,255,0.2)]">
            <ShieldRadarIcon className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-heading text-lg font-bold tracking-wider text-white">
              OCEAN SENTINEL
            </h1>
            <p className="text-[11px] text-slate-400">
              Satellite Oil Spill Forensics & Environmental Intelligence
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300">
            SIH TEAM 3 PLATFORM
          </span>
          <button
            onClick={onStartInvestigation}
            className="btn-primary text-xs py-2 px-4 flex items-center gap-1.5"
          >
            <span>Launch Command Center</span>
            <ChevronRightIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-12 flex flex-col items-center text-center z-10 space-y-8 my-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 shadow-inner">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-300 font-semibold">
            Operational Maritime Forensic Console
          </span>
        </div>

        {/* Hero Title & Tagline */}
        <div className="space-y-4 max-w-3xl">
          <h2 className="text-4xl sm:text-6xl font-heading font-black tracking-tight text-white leading-none">
            OCEAN SENTINEL
          </h2>
          <p className="text-xl sm:text-2xl font-heading font-semibold text-cyan-300 tracking-wide">
            "Detect. Trace. Correlate. Assess."
          </p>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Autonomous decision-support architecture linking Sentinel-1 SAR satellite imagery, reverse drift hydrodynamic hindcasting, AIS vessel attribution, and sensitive habitat vulnerability modeling.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={onStartInvestigation}
            className="btn-primary text-sm py-3 px-8 shadow-xl shadow-cyan-500/20 text-slate-950 font-bold tracking-wide"
          >
            START INVESTIGATION
          </button>
          <button
            onClick={onViewDemo}
            className="btn-secondary text-sm py-3 px-8 border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/10"
          >
            VIEW DEMO DATASET
          </button>
        </div>

        {/* Pipeline Diagram */}
        <div className="w-full pt-10">
          <div className="flex items-center justify-between border-b border-cyan-500/20 pb-2 mb-6">
            <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
              End-to-End Forensic Investigation Pipeline
            </span>
            <span className="text-xs font-mono text-cyan-400">
              Automated Sentinel Workflow
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-left">
            {pipelineSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  className="glass-panel p-3.5 flex flex-col justify-between gap-3 border-cyan-500/20 hover:border-cyan-400/50 hover:scale-105 transition-all group cursor-default"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-cyan-400">
                      {step.num}
                    </span>
                    <Icon className="w-4 h-4 text-slate-400 group-hover:text-cyan-300 transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-white text-xs">
                      {step.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 leading-snug mt-1">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-4 border-t border-slate-900 bg-slate-950/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-slate-400">
        <div>
          &copy; 2025 Ocean Sentinel &bull; Satellite Oil Spill & Vessel Attribution
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <span>Decision Support System</span>
          <span>&bull;</span>
          <span className="text-cyan-400 font-semibold">SIH Team 3 Integration</span>
        </div>
      </footer>
    </div>
  );
}
