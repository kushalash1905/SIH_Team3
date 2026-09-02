import React from "react";
import { CloseIcon, ShieldRadarIcon, PrinterIcon, DownloadIcon } from "./Icons";

export default function ReportModal({
  incidentData,
  onClose,
  onExportGeoJSON
}) {
  if (!incidentData) return null;

  const overview = incidentData.overview || {};
  const hindcast = incidentData.hindcast || {};
  const candidates = incidentData.candidates || [];
  const impact = incidentData.impact || {};
  const timeline = incidentData.timeline || [];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md overflow-y-auto animate-fadeIn select-text">
      <div className="w-full max-w-4xl bg-slate-950 border border-cyan-500/30 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden my-auto">
        {/* Top Action Bar */}
        <div className="p-4 px-6 border-b border-cyan-500/20 bg-slate-900/90 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
              <ShieldRadarIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading text-base font-bold text-white tracking-wider">
                INVESTIGATION REPORT DOSSIER
              </h2>
              <span className="text-[10px] font-mono text-cyan-400">
                REF: OS-REP-{overview.incident_id || "INC-2025-001"} &bull; CLASSIFICATION: DECISION SUPPORT
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1.5"
            >
              <PrinterIcon className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Report Printable Body */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto font-sans text-slate-200 text-xs leading-relaxed printable-report">
          {/* Header Banner */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400">
                Ocean Sentinel Forensic Intelligence Dossier
              </span>
              <h1 className="text-xl font-heading font-bold text-white mt-0.5">
                Satellite Oil Spill & Vessel Attribution Report
              </h1>
              <p className="text-slate-400 text-xs mt-1">
                Incident: <strong className="text-white font-mono">{overview.incident_id}</strong> | Region: <strong className="text-white">{overview.location}</strong>
              </p>
            </div>
            <div className="sm:text-right font-mono text-[11px] text-slate-400 space-y-0.5">
              <div>Date Generated: <strong className="text-slate-200">{new Date().toLocaleDateString()}</strong></div>
              <div>System: <strong className="text-cyan-400">Ocean Sentinel v1.0</strong></div>
              <div>Environmental Risk: <strong className="text-rose-400">{overview.risk_level || "HIGH"} ({overview.risk_score || 82}/100)</strong></div>
            </div>
          </div>

          {/* 1. INCIDENT OVERVIEW */}
          <section className="space-y-2">
            <h3 className="font-heading text-sm font-bold text-cyan-300 uppercase tracking-wider border-b border-cyan-500/20 pb-1 flex items-center gap-2">
              <span className="text-cyan-500 font-mono">01.</span> Incident Overview & Satellite Telemetry
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800 font-mono">
              <div>
                <span className="text-[10px] text-slate-400 block uppercase">Incident ID</span>
                <strong className="text-white text-xs">{overview.incident_id}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block uppercase">Detection Time</span>
                <strong className="text-white text-xs">{overview.detection_time}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block uppercase">Sensor / Orbit</span>
                <strong className="text-white text-xs">{overview.satellite || "Sentinel-1A SAR"}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block uppercase">Spill Centroid</span>
                <strong className="text-cyan-300 text-xs">{overview.coordinates || "12.5100° N, 74.8100° E"}</strong>
              </div>
            </div>
          </section>

          {/* 2. SPILL DETECTION DETAILS */}
          <section className="space-y-2">
            <h3 className="font-heading text-sm font-bold text-cyan-300 uppercase tracking-wider border-b border-cyan-500/20 pb-1 flex items-center gap-2">
              <span className="text-cyan-500 font-mono">02.</span> AI Spill Detection & Geometric Analysis
            </h3>
            <p className="text-slate-300">
              Automated SAR segmentation utilizing dual-polarization (VV/VH) backscatter damping identified an active surface anomaly with a geometric surface footprint of <strong className="text-cyan-300 font-mono">{overview.spill_area_km2} km²</strong> at a detection confidence of <strong className="text-cyan-300 font-mono">{Math.round((overview.confidence || 0.87) * 100)}%</strong>.
            </p>
          </section>

          {/* 3. SOURCE ANALYSIS & DRIFT HINDCAST */}
          <section className="space-y-2">
            <h3 className="font-heading text-sm font-bold text-cyan-300 uppercase tracking-wider border-b border-cyan-500/20 pb-1 flex items-center gap-2">
              <span className="text-cyan-500 font-mono">03.</span> Hydrodynamic Hindcast & Source Corridor
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-mono">Estimated Release Window</span>
                <strong className="text-white font-mono text-xs">{hindcast.likely_release_window || "17 Jul 2025, 14:00 – 19:30 UTC"}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-mono">Probable Origin Point</span>
                <strong className="text-yellow-400 font-mono text-xs">
                  {hindcast.probable_origin ? `${hindcast.probable_origin[1].toFixed(4)}° N, ${hindcast.probable_origin[0].toFixed(4)}° E` : "12.4350° N, 74.7050° E"}
                </strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-mono">Net Drift Vector</span>
                <strong className="text-cyan-300 font-mono text-xs">{hindcast.drift_direction || "235° SW"} @ {hindcast.current_velocity || "1.35 kts"}</strong>
              </div>
            </div>
          </section>

          {/* 4. CANDIDATE VESSELS ATTRIBUTION */}
          <section className="space-y-2">
            <h3 className="font-heading text-sm font-bold text-cyan-300 uppercase tracking-wider border-b border-cyan-500/20 pb-1 flex items-center gap-2">
              <span className="text-cyan-500 font-mono">04.</span> Candidate Vessels Attribution Summary
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-[11px] border border-slate-800 rounded-lg overflow-hidden">
                <thead className="bg-slate-900 text-slate-400">
                  <tr>
                    <th className="p-2.5">Rank</th>
                    <th className="p-2.5">Vessel Identifier</th>
                    <th className="p-2.5">Type & Flag</th>
                    <th className="p-2.5">Distance</th>
                    <th className="p-2.5">Time Gap</th>
                    <th className="p-2.5">Match Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 bg-slate-950/70 text-slate-200">
                  {candidates.map((c, i) => (
                    <tr key={c.vessel_id} className="hover:bg-slate-900/50">
                      <td className="p-2.5 font-bold text-cyan-400">0{c.rank || i + 1}</td>
                      <td className="p-2.5 font-bold text-white">{c.vessel_id} <span className="text-slate-400 font-normal">({c.vessel_name})</span></td>
                      <td className="p-2.5">{c.type} &bull; {c.flag}</td>
                      <td className="p-2.5">{c.distance_km} km</td>
                      <td className="p-2.5">{c.time_gap_minutes} min</td>
                      <td className="p-2.5 font-bold text-cyan-300">{c.match_score || c.relevance_score}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 5. FORENSIC EVIDENCE BREAKDOWN */}
          <section className="space-y-2">
            <h3 className="font-heading text-sm font-bold text-cyan-300 uppercase tracking-wider border-b border-cyan-500/20 pb-1 flex items-center gap-2">
              <span className="text-cyan-500 font-mono">05.</span> Forensic Correlation Details (Most Consistent Candidate)
            </h3>
            {candidates[0] && (
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2 text-xs">
                <div className="flex items-center justify-between text-slate-300">
                  <span>Candidate: <strong className="text-white">{candidates[0].vessel_id}</strong> ({candidates[0].vessel_name})</span>
                  <span className="font-mono text-cyan-300 font-bold">Overall Match: {candidates[0].match_score}%</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[11px] text-slate-300 pt-1">
                  <div>Spatial Match: <strong className="text-cyan-400">{candidates[0].spatial_correlation || 92}%</strong></div>
                  <div>Temporal Match: <strong className="text-cyan-400">{candidates[0].temporal_correlation || 85}%</strong></div>
                  <div>Trajectory Match: <strong className="text-cyan-400">{candidates[0].trajectory_consistency || 81}%</strong></div>
                  <div>AIS Continuity: <strong className="text-cyan-400">{candidates[0].ais_continuity || 74}%</strong></div>
                </div>
                <p className="text-slate-400 text-[11px] pt-1">
                  <strong>Investigative Rationale:</strong> {candidates[0].reason}
                </p>
              </div>
            )}
          </section>

          {/* 6. POTENTIAL ENVIRONMENTAL EXPOSURE */}
          <section className="space-y-2">
            <h3 className="font-heading text-sm font-bold text-cyan-300 uppercase tracking-wider border-b border-cyan-500/20 pb-1 flex items-center gap-2">
              <span className="text-cyan-500 font-mono">06.</span> Potential Environmental Exposure Assessment
            </h3>
            <div className="space-y-2">
              {(impact.habitats || []).map((hab, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                  <div>
                    <strong className="text-white">{hab.name}</strong>
                    <span className="text-slate-400 text-[11px] ml-2 font-mono">Overlap: {hab.overlap_km2} km² | Distance: {hab.distance_km} km</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                    hab.risk === "HIGH" ? "bg-rose-950 text-rose-300 border border-rose-500/40" : "bg-amber-950 text-amber-300 border border-amber-500/40"
                  }`}>
                    {hab.risk} RISK
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* 7. INVESTIGATION TIMELINE */}
          <section className="space-y-2">
            <h3 className="font-heading text-sm font-bold text-cyan-300 uppercase tracking-wider border-b border-cyan-500/20 pb-1 flex items-center gap-2">
              <span className="text-cyan-500 font-mono">07.</span> Investigation Pipeline Execution Timeline
            </h3>
            <div className="space-y-1.5 font-mono text-[11px]">
              {timeline.map((item, idx) => (
                <div key={idx} className="flex items-start justify-between p-2 rounded bg-slate-900/40 border border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    <strong className="text-slate-200">{item.step}</strong>
                    <span className="text-slate-400">({item.agent})</span>
                  </div>
                  <span className="text-slate-400">{item.timestamp}</span>
                </div>
              ))}
            </div>
          </section>

          {/* 8. LIMITATIONS & FORENSIC DISCLAIMER */}
          <section className="p-4 rounded-xl bg-slate-900/90 border border-slate-700/60 space-y-2 font-mono text-[11px] text-slate-400">
            <h4 className="font-bold text-cyan-400 uppercase tracking-wider text-xs">
              08. Limitations & Legal Disclaimer
            </h4>
            <p>
              1. <strong>Decision-Support Only:</strong> Candidate vessel attribution is an algorithmic correlation based on historical AIS telemetry and hydrodynamic drift backtracking. It does NOT constitute definitive judicial proof of discharge liability.
            </p>
            <p>
              2. <strong>Environmental Exposure:</strong> Environmental vulnerability indices indicate potential spatial overlap and proximity hazard to coastal marine sanctuaries and reefs. They do not constitute verified biological mortality measurements.
            </p>
          </section>
        </div>

        {/* Bottom Footer Actions */}
        <div className="p-4 px-6 border-t border-cyan-500/20 bg-slate-900/90 flex items-center justify-between">
          <button
            onClick={onExportGeoJSON}
            className="btn-secondary text-xs py-2 px-4 flex items-center gap-2"
          >
            <DownloadIcon className="w-4 h-4" />
            <span>Export Full Incident GeoJSON</span>
          </button>

          <button
            onClick={onClose}
            className="btn-primary text-xs py-2 px-6"
          >
            Close Dossier
          </button>
        </div>
      </div>
    </div>
  );
}
