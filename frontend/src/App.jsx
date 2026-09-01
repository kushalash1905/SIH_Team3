import React, { useState } from "react";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";

function App() {
  const [view, setView] = useState("dashboard"); // 'landing' | 'dashboard'
  const [selectedIncidentId, setSelectedIncidentId] = useState("INC-2025-001");

  const handleStartInvestigation = () => {
    setSelectedIncidentId("INC-2025-001");
    setView("dashboard");
  };

  const handleViewDemo = () => {
    setSelectedIncidentId("INC-2025-001");
    setView("dashboard");
  };

  const handleNavigateHome = () => {
    setView("landing");
  };

  if (view === "landing") {
    return (
      <LandingPage
        onStartInvestigation={handleStartInvestigation}
        onViewDemo={handleViewDemo}
      />
    );
  }

  return (
    <Dashboard
      initialIncidentId={selectedIncidentId}
      onNavigateHome={handleNavigateHome}
    />
  );
}

export default App;
