import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import { PrinterIcon, DownloadIcon, LayersIcon, ExpandIcon, CloseIcon } from "../components/Icons";

export default function MapView({
  spillLayers,
  hindcast,
  candidates = [],
  environmentalLayers,
  selectedVesselId,
  onSelectVessel,
  onOpenReport,
  onOpenTrajectory,
  onExportGeoJSON,
  incidentCenter = [12.51, 74.81],
  incidentZoom = 11
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const layersGroupRef = useRef({});
  const [activeLayers, setActiveLayers] = useState({
    spill: true,
    potentialSpill: true,
    trajectory: true,
    corridor: true,
    vessels: true,
    environment: true
  });
  const [cursorCoords, setCursorCoords] = useState("12.3456° N, 68.1234° E");
  const [showLayerMenu, setShowLayerMenu] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [isMapExpanded, setIsMapExpanded] = useState(false);

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
    }

    const map = L.map(mapContainerRef.current, {
      center: incidentCenter,
      zoom: incidentZoom,
      zoomControl: false,
      attributionControl: true
    });
    mapInstanceRef.current = map;

    // Basemap: Dark Matter CartoDB
    const darkTileLayer = L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a> | Ocean Sentinel',
        maxZoom: 18,
        subdomains: "abcd"
      }
    );
    darkTileLayer.addTo(map);

    // Track mouse coordinates
    map.on("mousemove", (e) => {
      const lat = e.latlng.lat.toFixed(4);
      const lng = e.latlng.lng.toFixed(4);
      const latDir = lat >= 0 ? "N" : "S";
      const lngDir = lng >= 0 ? "E" : "W";
      setCursorCoords(`${Math.abs(lat)}° ${latDir}, ${Math.abs(lng)}° ${lngDir}`);
    });

    layersGroupRef.current = {
      spillGroup: L.layerGroup().addTo(map),
      potentialGroup: L.layerGroup().addTo(map),
      corridorGroup: L.layerGroup().addTo(map),
      trajectoryGroup: L.layerGroup().addTo(map),
      vesselGroup: L.layerGroup().addTo(map),
      environmentGroup: L.layerGroup().addTo(map)
    };

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [incidentCenter[0], incidentCenter[1], incidentZoom]);

  // Update vectors with clean non-cluttered styling and directional flow arrows
  useEffect(() => {
    const map = mapInstanceRef.current;
    const groups = layersGroupRef.current;
    if (!map || !groups.spillGroup) return;

    Object.values(groups).forEach((grp) => grp.clearLayers());

    // 1. POTENTIAL OIL SPILL LAYER (Diffused Footprint)
    if (activeLayers.potentialSpill && spillLayers?.potential) {
      const potentialLayer = L.geoJSON(spillLayers.potential, {
        style: {
          color: "#f43f5e",
          weight: 1.5,
          opacity: 0.8,
          fillColor: "#e11d48",
          fillOpacity: 0.18,
          dashArray: "6, 6"
        },
        onEachFeature: (feature, layer) => {
          layer.bindTooltip("Potential Oil Spill", {
            permanent: true,
            direction: "center",
            className: "bg-transparent text-slate-300 font-sans font-medium text-[11px] border-none shadow-none"
          });
        }
      });
      groups.potentialGroup.addLayer(potentialLayer);
    }

    // 2. DETECTED SPILL AREA (High Confidence Polygon)
    if (activeLayers.spill && spillLayers?.detected) {
      const detectedLayer = L.geoJSON(spillLayers.detected, {
        style: {
          color: "#f43f5e",
          weight: 2.2,
          opacity: 0.95,
          fillColor: "#ef4444",
          fillOpacity: 0.45
        },
        onEachFeature: (feature, layer) => {
          layer.bindTooltip("Detected Spill", {
            permanent: true,
            direction: "center",
            className: "bg-slate-950/80 text-white font-sans font-bold text-xs px-2.5 py-1 rounded-md border border-rose-400/60 shadow-lg"
          });
        }
      });
      groups.spillGroup.addLayer(detectedLayer);
    }

    // 3. SOURCE CORRIDOR BUFFER & CURRENT VECTORS
    if (activeLayers.corridor && hindcast?.source_corridor) {
      const corridorLayer = L.geoJSON(hindcast.source_corridor, {
        style: {
          color: "#0284c7",
          weight: 1.2,
          opacity: 0.6,
          fillColor: "#00e5ff",
          fillOpacity: 0.08,
          dashArray: "5, 5"
        },
        onEachFeature: (feature, layer) => {
          layer.bindTooltip("Source Corridor", {
            permanent: true,
            direction: "right",
            className: "bg-slate-950/80 text-cyan-300 font-mono text-[10px] px-2 py-0.5 rounded border border-cyan-400/40"
          });
        }
      });
      groups.corridorGroup.addLayer(corridorLayer);
    }

    // 4. ANIMATED HINDCAST TRAJECTORY WITH DIRECTIONAL ARROWS
    if (activeLayers.trajectory && hindcast) {
      if (hindcast.trajectory) {
        const lineLayer = L.geoJSON(hindcast.trajectory, {
          style: {
            color: "#00e5ff",
            weight: 3.5,
            opacity: 0.95,
            className: "animated-trajectory-line"
          }
        });
        groups.trajectoryGroup.addLayer(lineLayer);
      }

      // Add directional flow arrows and Probable Origin
      if (hindcast.waypoints) {
        hindcast.waypoints.forEach((wp) => {
          const isOrigin = wp.isOrigin;
          const [lon, lat] = wp.coordinates;

          if (isOrigin) {
            const originHtml = `
              <div class="relative flex items-center justify-center">
                <span class="animate-ping absolute inline-flex h-7 w-7 rounded-full bg-yellow-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-4 w-4 bg-yellow-400 border-2 border-slate-950 shadow-[0_0_15px_#eab308]"></span>
              </div>
            `;
            const customIcon = L.divIcon({
              html: originHtml,
              className: "custom-origin-icon",
              iconSize: [22, 22],
              iconAnchor: [11, 11]
            });
            const marker = L.marker([lat, lon], { icon: customIcon });
            marker.bindTooltip(
              `<span class="font-sans font-semibold text-xs text-yellow-300">Probable Origin</span>`,
              {
                permanent: true,
                direction: "bottom",
                offset: [0, 8],
                className: "bg-slate-950/90 text-yellow-300 border border-yellow-400/50 rounded-md px-2 py-0.5 text-xs shadow-lg"
              }
            );
            groups.trajectoryGroup.addLayer(marker);
          } else {
            // Directional cyan arrow node
            const arrowHtml = `
              <div class="w-3 h-3 flex items-center justify-center text-cyan-300 text-[10px] font-bold transform -rotate-45 drop-shadow-[0_0_6px_#00e5ff]">
                ▲
              </div>
            `;
            const customIcon = L.divIcon({
              html: arrowHtml,
              className: "custom-arrow-icon",
              iconSize: [12, 12],
              iconAnchor: [6, 6]
            });
            const marker = L.marker([lat, lon], { icon: customIcon });
            groups.trajectoryGroup.addLayer(marker);
          }
        });
      }
    }

    // 5. CANDIDATE VESSELS (TOP 3)
    if (activeLayers.vessels && candidates) {
      candidates.slice(0, 3).forEach((vessel, idx) => {
        const rank = vessel.rank || idx + 1;
        const [lon, lat] = vessel.position;
        const isSelected = selectedVesselId === vessel.vessel_id;

        const rankColors = {
          1: { bg: "#0284c7", glow: "#00e5ff", border: "#38bdf8" },
          2: { bg: "#059669", glow: "#34d399", border: "#6ee7b7" },
          3: { bg: "#7c3aed", glow: "#c084fc", border: "#a78bfa" }
        };
        const color = rankColors[rank] || rankColors[3];

        const vesselMarkerHtml = `
          <div class="relative flex items-center justify-center cursor-pointer group">
            ${isSelected ? `<span class="animate-ping absolute inline-flex h-9 w-9 rounded-full opacity-75" style="background-color: ${color.glow}"></span>` : ""}
            <div class="relative flex items-center justify-center w-7 h-7 rounded-lg border-2 shadow-xl transition-all ${isSelected ? 'scale-125 ring-2 ring-cyan-400 shadow-[0_0_16px_rgba(0,229,255,0.8)]' : 'hover:scale-115'}" 
                 style="background-color: ${color.bg}; border-color: ${color.border};">
              <span class="text-[11px] font-heading font-black text-white">${rank}</span>
            </div>
          </div>
        `;

        const icon = L.divIcon({
          html: vesselMarkerHtml,
          className: "custom-vessel-icon",
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        });

        const marker = L.marker([lat, lon], { icon });
        marker.on("click", () => onSelectVessel(vessel));

        marker.bindPopup(
          `<div class="p-1 space-y-1 font-mono text-xs">
            <div class="font-heading font-bold text-white flex items-center justify-between border-b border-slate-700 pb-1">
              <span>${vessel.vessel_id}</span>
              <span class="text-cyan-400 text-[10px]">Rank 0${rank}</span>
            </div>
            <div class="text-[11px] text-slate-300"><strong>Match Score:</strong> <span class="text-cyan-300 font-bold">${vessel.match_score || vessel.relevance_score}%</span></div>
            <div class="text-[11px] text-slate-300"><strong>Distance:</strong> ${vessel.distance_km} km</div>
            <div class="text-[11px] text-slate-300"><strong>Time Gap:</strong> ${vessel.time_gap_minutes} min</div>
            <div class="text-[11px] text-slate-300"><strong>Speed:</strong> ${vessel.speed_knots} kts</div>
          </div>`
        );

        groups.vesselGroup.addLayer(marker);
      });
    }

    // 6. ENVIRONMENTAL HABITATS (Coral Reef, Mangroves, Sanctuary)
    if (activeLayers.environment && environmentalLayers) {
      Object.entries(environmentalLayers).forEach(([key, layer]) => {
        if (!layer) return;
        const color = key === "coral_reef" ? "#06b6d4" : key === "mangrove" ? "#10b981" : "#a855f7";
        const envLayer = L.geoJSON(layer, {
          style: {
            color: color,
            weight: 1.5,
            opacity: 0.8,
            fillColor: color,
            fillOpacity: 0.16
          },
          onEachFeature: (feat, l) => {
            l.bindTooltip(`${feat.properties?.name || key}`, {
              sticky: true,
              className: "bg-slate-900/90 text-slate-100 border border-cyan-400/40 font-mono text-[10px]"
            });
          }
        });
        groups.environmentGroup.addLayer(envLayer);
      });
    }
  }, [spillLayers, hindcast, candidates, environmentalLayers, selectedVesselId, activeLayers]);

  // Recalculate Leaflet dimensions when entering/leaving expanded mode
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const resizeMap = () => map.invalidateSize();

    const rafId = requestAnimationFrame(() => {
      resizeMap();
      setTimeout(resizeMap, 100);
      setTimeout(resizeMap, 300);
    });

    return () => cancelAnimationFrame(rafId);
  }, [isMapExpanded]);

  // Prevent page scroll while map is expanded
  useEffect(() => {
    if (!isMapExpanded) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMapExpanded(false);
        setShowQuickActions(false);
        setShowLayerMenu(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMapExpanded]);

  // Zoom controls
  const handleZoomIn = () => mapInstanceRef.current?.zoomIn();
  const handleZoomOut = () => mapInstanceRef.current?.zoomOut();
  const handleResetView = () => mapInstanceRef.current?.setView(incidentCenter, incidentZoom);

  return (
    <div
      className={
        isMapExpanded
          ? "fixed top-[56px] left-16 right-0 bottom-0 z-40 overflow-hidden border border-cyan-400/30 shadow-2xl bg-slate-950"
          : "relative h-full min-h-0 rounded-2xl overflow-hidden border border-cyan-400/30 shadow-2xl bg-slate-950"
      }
    >
      {/* Leaflet DOM container */}
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* FLOATING MAP LEGEND (Top Left - Exactly matching reference design) */}
      <div className="absolute top-3.5 left-3.5 z-10 glass-panel p-2.5 flex flex-col gap-1.5 pointer-events-auto shadow-xl bg-slate-950/90 border-cyan-400/30">
        <div className="flex items-center gap-2 text-xs text-slate-200">
          <span className="w-3.5 h-2.5 rounded-sm bg-rose-500/80 border border-rose-400 inline-block"></span>
          <span className="font-medium text-slate-300 text-[11px]">Detected Oil Spill</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-200">
          <span className="w-3.5 h-2.5 rounded-sm bg-rose-600/30 border border-dashed border-rose-400/70 inline-block"></span>
          <span className="font-medium text-slate-300 text-[11px]">Potential Oil Spill</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-200">
          <span className="w-3.5 h-0.5 border-b-2 border-dashed border-cyan-400 inline-block"></span>
          <span className="font-medium text-slate-300 text-[11px]">Trajectory (Hindcast)</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-200">
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block shadow-[0_0_6px_#eab308]"></span>
          <span className="font-medium text-slate-300 text-[11px]">Probable Origin</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-200">
          <span className="w-3.5 h-2 rounded-full bg-cyan-500/30 border border-cyan-400/60 inline-block"></span>
          <span className="font-medium text-slate-300 text-[11px]">Source Corridor</span>
        </div>
      </div>

      {/* TOP RIGHT: EXPAND/CLOSE, QUICK ACTIONS & MAP CONTROLS */}
      <div className="absolute top-3.5 right-3.5 z-10 flex flex-col items-end gap-2 pointer-events-auto">
        {isMapExpanded ? (
          <button
            type="button"
            onClick={() => setIsMapExpanded(false)}
            title="Close expanded map"
            aria-label="Close expanded map"
            className="px-3 py-1.5 rounded-xl glass-panel bg-slate-950/90 border-cyan-400/40 hover:border-cyan-300 text-cyan-200 hover:text-white text-xs font-heading font-bold flex items-center gap-1.5 shadow-lg backdrop-blur-md transition-all cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-2"
          >
            <CloseIcon className="w-3.5 h-3.5" />
            <span>Close</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIsMapExpanded(true)}
            title="Expand map for detailed analysis"
            aria-label="Expand map for detailed analysis"
            className="w-7 h-7 rounded-lg glass-panel bg-slate-950/90 border-cyan-400/30 hover:border-cyan-300 text-cyan-300 hover:text-white flex items-center justify-center shadow-lg backdrop-blur-md transition-all cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-2"
          >
            <ExpandIcon className="w-3.5 h-3.5" />
          </button>
        )}

        {/* COMPACT QUICK ACTIONS DROPDOWN BUTTON */}
        <div className="relative">
          <button
            onClick={() => setShowQuickActions(!showQuickActions)}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500/30 to-blue-600/40 border border-cyan-400/50 hover:border-cyan-300 text-cyan-200 hover:text-white text-xs font-heading font-bold flex items-center gap-1.5 shadow-lg backdrop-blur-md transition-all cursor-pointer shadow-cyan-950/40"
          >
            <span>⚡ Quick Actions</span>
            <span className="text-[10px] opacity-75">▼</span>
          </button>

          {showQuickActions && (
            <div className="absolute right-0 top-10 w-56 glass-panel p-2 flex flex-col gap-1 rounded-xl shadow-2xl bg-slate-950/95 border-cyan-400/40 z-30 text-xs animate-fadeIn">
              <button
                onClick={() => {
                  setShowQuickActions(false);
                  if (onOpenReport) onOpenReport();
                }}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-cyan-500/20 text-slate-100 hover:text-cyan-300 flex items-center gap-2 transition-colors cursor-pointer"
              >
                <PrinterIcon className="w-4 h-4 text-cyan-400" />
                <span className="font-medium">Generate Dossier</span>
              </button>

              <button
                onClick={() => {
                  setShowQuickActions(false);
                  if (onOpenTrajectory) onOpenTrajectory();
                }}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-cyan-500/20 text-slate-100 hover:text-cyan-300 flex items-center gap-2 transition-colors cursor-pointer"
              >
                <LayersIcon className="w-4 h-4 text-sky-400" />
                <span className="font-medium">View Hindcast Drifts</span>
              </button>

              <button
                onClick={() => {
                  setShowQuickActions(false);
                  if (onExportGeoJSON) onExportGeoJSON();
                }}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-cyan-500/20 text-slate-100 hover:text-cyan-300 flex items-center gap-2 transition-colors cursor-pointer border-t border-slate-800/80 mt-0.5 pt-1.5"
              >
                <DownloadIcon className="w-4 h-4 text-emerald-400" />
                <span className="font-medium">Export GeoJSON</span>
              </button>
            </div>
          )}
        </div>

        {/* Zoom Controls & Layer Toggle */}
        <div className="glass-panel p-1 flex flex-col items-center gap-1 rounded-xl bg-slate-950/90 border-cyan-400/30">
          <button
            onClick={handleZoomIn}
            title="Zoom In"
            className="w-7 h-7 rounded-lg flex items-center justify-center text-cyan-300 hover:bg-cyan-500/20 hover:text-white font-bold text-sm transition-colors cursor-pointer"
          >
            +
          </button>
          <button
            onClick={handleZoomOut}
            title="Zoom Out"
            className="w-7 h-7 rounded-lg flex items-center justify-center text-cyan-300 hover:bg-cyan-500/20 hover:text-white font-bold text-sm transition-colors cursor-pointer"
          >
            –
          </button>
          <button
            onClick={() => setShowLayerMenu(!showLayerMenu)}
            title="Toggle Layers"
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
              showLayerMenu ? "bg-cyan-400 text-slate-950 font-bold" : "text-cyan-300 hover:bg-cyan-500/20 hover:text-white"
            }`}
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
          </button>
        </div>

        {/* Layer Dropdown */}
        {showLayerMenu && (
          <div className="glass-panel p-2.5 flex flex-col gap-1.5 rounded-xl shadow-2xl bg-slate-950/95 border-cyan-400/40 z-30 text-xs animate-fadeIn w-44">
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-1">
              Visible Layers
            </span>
            <label className="flex items-center gap-2 cursor-pointer text-slate-200">
              <input
                type="checkbox"
                checked={activeLayers.spill}
                onChange={(e) => setActiveLayers({ ...activeLayers, spill: e.target.checked })}
                className="rounded text-cyan-500 focus:ring-0"
              />
              <span>Detected Spill</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-slate-200">
              <input
                type="checkbox"
                checked={activeLayers.potentialSpill}
                onChange={(e) => setActiveLayers({ ...activeLayers, potentialSpill: e.target.checked })}
                className="rounded text-cyan-500 focus:ring-0"
              />
              <span>Potential Spill</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-slate-200">
              <input
                type="checkbox"
                checked={activeLayers.trajectory}
                onChange={(e) => setActiveLayers({ ...activeLayers, trajectory: e.target.checked })}
                className="rounded text-cyan-500 focus:ring-0"
              />
              <span>Trajectory Path</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-slate-200">
              <input
                type="checkbox"
                checked={activeLayers.vessels}
                onChange={(e) => setActiveLayers({ ...activeLayers, vessels: e.target.checked })}
                className="rounded text-cyan-500 focus:ring-0"
              />
              <span>Candidate Vessels</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-slate-200">
              <input
                type="checkbox"
                checked={activeLayers.environment}
                onChange={(e) => setActiveLayers({ ...activeLayers, environment: e.target.checked })}
                className="rounded text-cyan-500 focus:ring-0"
              />
              <span>Marine Habitats</span>
            </label>
          </div>
        )}
      </div>

      {/* BOTTOM LEFT SCALE BAR */}
      <div className="absolute bottom-3 left-3.5 z-10 glass-panel px-2.5 py-1 flex items-center gap-2 rounded-lg bg-slate-950/85 border-cyan-400/30 text-[11px] font-mono text-slate-300">
        <span className="w-10 h-1 bg-cyan-400 inline-block rounded shadow-[0_0_6px_#00e5ff]"></span>
        <span>20 km</span>
      </div>

      {/* BOTTOM RIGHT LIVE COORDINATES */}
      <div className="absolute bottom-3 right-3.5 z-10 glass-panel px-2.5 py-1 rounded-lg bg-slate-950/85 border-cyan-400/30 text-[11px] font-mono text-cyan-300 font-medium">
        {cursorCoords}
      </div>
    </div>
  );
}
