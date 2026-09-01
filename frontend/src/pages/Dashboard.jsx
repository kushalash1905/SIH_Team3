import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import IncidentOverview from "../components/IncidentOverview";
import CandidateVessels from "../components/CandidateVessels";
import BottomActionCards from "../components/BottomActionCards";
import MapView from "../map/MapView";
import VesselEvidenceDrawer from "../components/VesselEvidenceDrawer";
import TrajectoryDrawer from "../components/TrajectoryDrawer";
import EnvironmentalDrawer from "../components/EnvironmentalDrawer";
import TimelineDrawer from "../components/TimelineDrawer";
import ReportModal from "../components/ReportModal";
import { fetchIncidents, fetchIncidentData, exportGeoJSON } from "../services/api";

export default function Dashboard({
  onNavigateHome,
  initialIncidentId = "INC-2025-001"
}) {
  const [incidents, setIncidents] = useState([]);
  const [selectedIncidentId, setSelectedIncidentId] = useState(initialIncidentId);
  const [incidentData, setIncidentData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);

  // Selected candidate vessel for evidence inspection and map focus
  const [selectedVessel, setSelectedVessel] = useState(null);

  // Active drawers & modals
  const [activeDrawer, setActiveDrawer] = useState(null); // 'evidence', 'trajectory', 'environmental', 'timeline', 'report'
  const [activeNavTab, setActiveNavTab] = useState("dashboard");

  // Load incident list
  useEffect(() => {
    fetchIncidents().then((list) => {
      setIncidents(list);
    });
  }, []);

  // Load incident data
  useEffect(() => {
    setIsLoading(true);
    fetchIncidentData(selectedIncidentId)
      .then((res) => {
        setIncidentData(res.data);
        setIsDemoMode(res.isDemoMode);
        if (res.data?.candidates?.length > 0) {
          setSelectedVessel(res.data.candidates[0]);
        }
      })
      .catch((err) => {
        console.error("Error loading incident bundle:", err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [selectedIncidentId]);

  const handleSelectVessel = (vessel) => {
    setSelectedVessel(vessel);
    setActiveDrawer("evidence");
  };

  const handleExportGeoJSON = () => {
    if (incidentData) {
      exportGeoJSON(incidentData, selectedIncidentId);
    }
  };

  if (isLoading || !incidentData) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin"></div>
        <div className="font-mono text-xs text-cyan-300 tracking-widest uppercase font-semibold">
          Synthesizing Satellite & Marine Telemetry...
        </div>
      </div>
    );
  }

  const overview = incidentData.overview;
  const spillLayers = incidentData.spill_layers;
  const hindcast = incidentData.hindcast;
  const candidates = incidentData.candidates;
  const impact = incidentData.impact;
  const timeline = incidentData.timeline;
  const environmentalLayers = impact?.environmental_layers;

  return (
    <div className="min-h-screen bg-[#041420] text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-black">
      {/* 1. TOP HEADER */}
      <Header
        incidents={incidents}
        selectedIncidentId={selectedIncidentId}
        onSelectIncident={(id) => setSelectedIncidentId(id)}
        onOpenReport={() => setActiveDrawer("report")}
        isDemoMode={isDemoMode}
        onNavigateHome={onNavigateHome}
      />

      {/* 2. MAIN WORKSPACE */}
      <div className="flex-1 flex flex-row overflow-hidden relative">
        {/* SLIM LEFT SIDEBAR */}
        <Sidebar
          activeTab={activeNavTab}
          onSelectTab={(tab) => {
            setActiveNavTab(tab);
            if (tab === "dashboard") setActiveDrawer(null);
          }}
          onOpenTrajectory={() => setActiveDrawer("trajectory")}
          onOpenEnvironmental={() => setActiveDrawer("environmental")}
          onOpenReports={() => setActiveDrawer("report")}
          onOpenSettings={() => setActiveDrawer("timeline")}
          onExit={onNavigateHome}
        />

        {/* DASHBOARD CONTENT AREA */}
        <div className="flex-1 flex flex-col p-3 gap-3 overflow-y-auto max-w-[1920px] mx-auto w-full">
          {/* PRIMARY WORKSPACE: LEFT OVERVIEW + CENTRAL DOMINANT MAP + RIGHT CANDIDATES */}
          <div className="flex flex-col lg:flex-row gap-3.5 flex-1 min-h-[540px] items-stretch">
            {/* LEFT INFORMATION AREA (3 Balanced Cards filling full height) */}
            <div className="order-2 lg:order-1 flex flex-col h-full shrink-0">
              <IncidentOverview
                overview={overview}
                onOpenEnvironmental={() => setActiveDrawer("environmental")}
              />
            </div>

            {/* CENTRAL MAP (DOMINATES THE DASHBOARD, WITH QUICK ACTIONS IN TOP-RIGHT) */}
            <div className="order-1 lg:order-2 flex-1 flex flex-col min-w-0 h-full">
              <MapView
                spillLayers={spillLayers}
                hindcast={hindcast}
                candidates={candidates}
                environmentalLayers={environmentalLayers}
                selectedVesselId={selectedVessel?.vessel_id}
                onSelectVessel={handleSelectVessel}
                onOpenReport={() => setActiveDrawer("report")}
                onOpenTrajectory={() => setActiveDrawer("trajectory")}
                onExportGeoJSON={handleExportGeoJSON}
                incidentCenter={overview?.centroid ? [overview.centroid[1], overview.centroid[0]] : [12.51, 74.81]}
                incidentZoom={11}
              />
            </div>

            {/* RIGHT CANDIDATE VESSELS PANEL (Top 3 filling full height) */}
            <div className="order-3 flex flex-col h-full shrink-0">
              <CandidateVessels
                candidates={candidates}
                selectedVesselId={selectedVessel?.vessel_id}
                onSelectVessel={handleSelectVessel}
              />
            </div>
          </div>

          {/* 3. BOTTOM THREE EXPANDABLE MODULES */}
          <BottomActionCards
            onOpenTrajectory={() => setActiveDrawer("trajectory")}
            onOpenEnvironmental={() => setActiveDrawer("environmental")}
            onOpenTimeline={() => setActiveDrawer("timeline")}
          />

          {/* FOOTER */}
          <footer className="py-1 flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-cyan-400/15 px-1">
            <span>&copy; 2025 Ocean Sentinel &bull; All Rights Reserved</span>
            <div className="flex items-center gap-3">
              <span className="text-slate-400">
                Data: {isDemoMode ? "Simulated / Demo Mode" : "Live Sensor Ingestion"}
              </span>
            </div>
          </footer>
        </div>
      </div>

      {/* DRAWERS & MODALS */}
      {/* Evidence Drawer */}
      {activeDrawer === "evidence" && selectedVessel && (
        <VesselEvidenceDrawer
          vessel={selectedVessel}
          onClose={() => setActiveDrawer(null)}
        />
      )}

      {/* Trajectory Drawer */}
      {activeDrawer === "trajectory" && (
        <TrajectoryDrawer
          hindcast={hindcast}
          onClose={() => setActiveDrawer(null)}
          onCenterMap={() => setActiveDrawer(null)}
        />
      )}

      {/* Environmental Drawer */}
      {activeDrawer === "environmental" && (
        <EnvironmentalDrawer
          impact={impact}
          onClose={() => setActiveDrawer(null)}
        />
      )}

      {/* Investigation Timeline Drawer (Module 03) */}
      {activeDrawer === "timeline" && (
        <TimelineDrawer
          timeline={timeline}
          onClose={() => setActiveDrawer(null)}
          onOpenReport={() => setActiveDrawer("report")}
        />
      )}

      {/* Full Investigation Report Modal */}
      {activeDrawer === "report" && (
        <ReportModal
          incidentData={incidentData}
          onClose={() => setActiveDrawer(null)}
          onExportGeoJSON={handleExportGeoJSON}
        />
      )}
    </div>
  );
}
