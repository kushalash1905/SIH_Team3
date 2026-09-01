import { INCIDENTS, MOCK_INCIDENT_DETAILS } from "./mockData";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

/**
 * Check if the backend is reachable
 */
export async function checkBackendHealth() {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1500);
    const res = await fetch(`${API_BASE_URL}/health`, { signal: controller.signal });
    clearTimeout(timeoutId);
    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Fetch list of incidents
 */
export async function fetchIncidents() {
  return INCIDENTS;
}

/**
 * Fetch complete incident intelligence bundle (Detection, Hindcast, Candidates, Impact)
 * with robust offline/demo fallback.
 */
export async function fetchIncidentData(incidentId = "INC-2025-001") {
  const fallback = MOCK_INCIDENT_DETAILS[incidentId] || MOCK_INCIDENT_DETAILS["INC-2025-001"];
  
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);

    // Attempt live API calls in parallel if backend is up
    const [detectRes, hindcastRes, attributeRes, impactRes] = await Promise.allSettled([
      fetch(`${API_BASE_URL}/detect?incident_id=${incidentId}`, { signal: controller.signal }),
      fetch(`${API_BASE_URL}/hindcast`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ incident_id: incidentId, hours_back: 24 }),
        signal: controller.signal
      }),
      fetch(`${API_BASE_URL}/attribute?incident_id=${incidentId}`, { signal: controller.signal }),
      fetch(`${API_BASE_URL}/impact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ incident_id: incidentId }),
        signal: controller.signal
      })
    ]);
    clearTimeout(timeoutId);

    const isLive = 
      detectRes.status === "fulfilled" && detectRes.value.ok &&
      hindcastRes.status === "fulfilled" && hindcastRes.value.ok;

    if (isLive) {
      const detectData = await detectRes.value.json();
      const hindcastData = await hindcastRes.value.json();
      const attributeData = attributeRes.status === "fulfilled" && attributeRes.value.ok ? await attributeRes.value.json() : null;
      const impactData = impactRes.status === "fulfilled" && impactRes.value.ok ? await impactRes.value.json() : null;

      // Merge live response with fallback properties for missing fields
      return {
        isDemoMode: false,
        data: {
          overview: {
            ...fallback.overview,
            incident_id: detectData.incident_id || incidentId,
            spill_area_km2: detectData.spill_area_km2 || fallback.overview.spill_area_km2,
            confidence: detectData.confidence || fallback.overview.confidence,
            centroid: detectData.centroid || fallback.overview.centroid
          },
          spill_layers: {
            detected: detectData.spill_geojson || fallback.spill_layers.detected,
            potential: fallback.spill_layers.potential
          },
          hindcast: {
            ...fallback.hindcast,
            trajectory: hindcastData.trajectory || fallback.hindcast.trajectory,
            source_corridor: hindcastData.source_corridor || fallback.hindcast.source_corridor
          },
          candidates: attributeData?.candidate_vessels?.length ? attributeData.candidate_vessels : fallback.candidates,
          impact: impactData || fallback.impact,
          timeline: fallback.timeline
        }
      };
    }
  } catch (err) {
    console.warn("Backend unavailable, using simulated offline data:", err);
  }

  // Graceful fallback to rich simulated incident dataset
  return {
    isDemoMode: true,
    data: fallback
  };
}

/**
 * Generate full investigation report JSON bundle
 */
export async function generateReport(incidentId, incidentData) {
  try {
    const res = await fetch(`${API_BASE_URL}/report`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ incident_id: incidentId })
    });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Return structured frontend report
  }

  return {
    report_id: `REP-${incidentId}-${Date.now().toString().slice(-4)}`,
    generated_at: new Date().toISOString(),
    incident_id: incidentId,
    title: "OCEAN SENTINEL INVESTIGATION & ATTRIBUTION DOSSIER",
    classification: "DECISION SUPPORT / MARITIME INTELLIGENCE",
    summary: incidentData
  };
}

/**
 * Export incident GeoJSON bundle to a downloadable file
 */
export function exportGeoJSON(incidentData, incidentId = "INC-2025-001") {
  const bundle = {
    type: "FeatureCollection",
    properties: {
      incident_id: incidentId,
      exported_at: new Date().toISOString(),
      system: "Ocean Sentinel - Satellite Oil Spill Forensics & Environmental Intelligence"
    },
    features: [
      incidentData.spill_layers?.detected,
      incidentData.spill_layers?.potential,
      incidentData.hindcast?.trajectory,
      incidentData.hindcast?.source_corridor,
      ...(incidentData.candidates || []).map((c, i) => ({
        type: "Feature",
        properties: {
          rank: i + 1,
          vessel_id: c.vessel_id,
          vessel_name: c.vessel_name,
          match_score: c.match_score,
          speed_knots: c.speed_knots,
          heading_deg: c.heading_deg
        },
        geometry: {
          type: "Point",
          coordinates: c.position
        }
      }))
    ].filter(Boolean)
  };

  const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: "application/geo+json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `OceanSentinel_${incidentId}_layers.geojson`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
