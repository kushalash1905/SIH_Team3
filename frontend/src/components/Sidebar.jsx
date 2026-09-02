import React from "react";
import {
  DashboardIcon,
  LayersIcon,
  VesselIcon,
  ChartAnalyticsIcon,
  ReportIcon,
  EnvironmentIcon,
  SettingsIcon,
  ExitIcon
} from "./Icons";

export default function Sidebar({
  activeTab = "dashboard",
  onSelectTab,
  onOpenTrajectory,
  onOpenEnvironmental,
  onOpenReports,
  onOpenSettings,
  onExit
}) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: DashboardIcon, onClick: () => onSelectTab("dashboard") },
    { id: "layers", label: "Map Layers", icon: LayersIcon, onClick: onOpenTrajectory },
    { id: "vessels", label: "Candidate Vessels", icon: VesselIcon, onClick: () => onSelectTab("dashboard") },
    { id: "analytics", label: "Forensic Analytics", icon: ChartAnalyticsIcon, onClick: onOpenTrajectory },
    { id: "reports", label: "Investigation Reports", icon: ReportIcon, onClick: onOpenReports },
    { id: "environmental", label: "Environmental Exposure", icon: EnvironmentIcon, onClick: onOpenEnvironmental }
  ];

  return (
    <aside className="w-16 border-r border-cyan-400/30 bg-gradient-to-b from-slate-800 to-slate-900 backdrop-blur-sm flex flex-col items-center justify-between py-4 z-20 select-none">
      {/* Top Navigation Items */}
      <div className="flex flex-col items-center gap-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              title={item.label}
              onClick={item.onClick}
              className={`relative w-12 h-12 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                isActive
                  ? "bg-cyan-500 text-white shadow-[0_0_20px_rgba(6,182,219,0.6)]"
                  : "text-slate-300 hover:text-cyan-400 hover:bg-slate-700/60"
              }`}
            >
              <Icon className="w-6 h-6" />
            </button>
          );
        })}
      </div>

      {/* Bottom Settings & Exit Items */}
      <div className="flex flex-col items-center gap-3">
        <button
          title="System Settings"
          onClick={onOpenSettings}
          className="w-12 h-12 rounded-lg flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:bg-slate-700/60 transition-all cursor-pointer"
        >
          <SettingsIcon className="w-6 h-6" />
        </button>
        <button
          title="Exit Command Center"
          onClick={onExit}
          className="w-12 h-12 rounded-lg flex items-center justify-center text-slate-300 hover:text-red-400 hover:bg-red-950/30 transition-all cursor-pointer"
        >
          <ExitIcon className="w-6 h-6" />
        </button>
      </div>
    </aside>
  );
}
