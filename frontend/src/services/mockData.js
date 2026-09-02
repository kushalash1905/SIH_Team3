// Mock data and fallback datasets for Ocean Sentinel incidents

export const INCIDENTS = [
  {
    id: "INC-2025-001",
    label: "INC-2025-001 (Arabian Sea)",
    date: "18 Jul 2025, 10:30 AM",
    location: "Arabian Sea, West Coast",
    area: 12.4,
    confidence: 87,
    status: "Detected",
    riskLevel: "HIGH",
    riskScore: 82,
    consistentCandidate: "VESSEL-77",
    matchScore: 78,
    center: [12.51, 74.81],
    zoom: 11
  },
  {
    id: "INC-2025-002",
    label: "INC-2025-002 (Bay of Bengal)",
    date: "15 Aug 2025, 06:15 AM",
    location: "Bay of Bengal, Chennai Shelf",
    area: 8.2,
    confidence: 91,
    status: "Detected",
    riskLevel: "MEDIUM",
    riskScore: 58,
    consistentCandidate: "VESSEL-45",
    matchScore: 68,
    center: [13.15, 80.35],
    zoom: 11
  },
  {
    id: "INC-2025-003",
    label: "INC-2025-003 (Gulf of Kachchh)",
    date: "02 Sep 2025, 02:45 PM",
    location: "Gulf of Kachchh, Gujarat Marine Zone",
    area: 16.8,
    confidence: 94,
    status: "Detected",
    riskLevel: "HIGH",
    riskScore: 92,
    consistentCandidate: "VESSEL-10",
    matchScore: 84,
    center: [22.45, 69.30],
    zoom: 11
  }
];

export const MOCK_INCIDENT_DETAILS = {
  "INC-2025-001": {
    overview: {
      incident_id: "INC-2025-001",
      detection_time: "18 Jul 2025, 10:30 AM",
      satellite: "Sentinel-1A SAR (C-Band, VV/VH)",
      location: "Arabian Sea",
      coordinates: "12.5100° N, 74.8100° E",
      spill_area_km2: 12.4,
      confidence: 0.87,
      status: "Detected",
      status_detail: "Oil spill detected by satellite",
      risk_level: "HIGH",
      risk_score: 82,
      centroid: [74.81, 12.51],
      consistent_candidate: {
        id: "VESSEL-77",
        match_score: 78
      }
    },
    spill_layers: {
      detected: {
        type: "Feature",
        properties: {
          name: "Detected Spill Area",
          area_km2: 12.4,
          thickness: "Heavy Emulsion / Thick Sheen",
          confidence: 0.87
        },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [74.795, 12.525],
              [74.825, 12.545],
              [74.845, 12.520],
              [74.838, 12.495],
              [74.805, 12.485],
              [74.785, 12.505],
              [74.795, 12.525]
            ]
          ]
        }
      },
      potential: {
        type: "Feature",
        properties: {
          name: "Potential Oil Spill Diffusion",
          area_km2: 24.8,
          status: "Dispersed Sheen"
        },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [74.760, 12.510],
              [74.790, 12.540],
              [74.820, 12.515],
              [74.805, 12.470],
              [74.765, 12.465],
              [74.745, 12.485],
              [74.760, 12.510]
            ]
          ]
        }
      }
    },
    hindcast: {
      incident_id: "INC-2025-001",
      probable_origin: [74.705, 12.435],
      probable_origin_time: "17 Jul 2025, 06:30 PM UTC (-16h)",
      likely_release_window: "17 Jul 2025, 14:00 – 19:30 UTC",
      drift_direction: "235° SW (South-West)",
      current_velocity: "1.35 knots (0.7 m/s)",
      wind_forcing: "14.2 knots @ 290° WNW",
      trajectory_confidence: 88,
      source_corridor_km2: 46.2,
      trajectory: {
        type: "Feature",
        properties: { name: "Reverse Drift Hindcast Trajectory" },
        geometry: {
          type: "LineString",
          coordinates: [
            [74.825, 12.518],
            [74.810, 12.505],
            [74.790, 12.490],
            [74.765, 12.472],
            [74.740, 12.455],
            [74.718, 12.442],
            [74.705, 12.435]
          ]
        }
      },
      source_corridor: {
        type: "Feature",
        properties: { name: "Probable Source Corridor Buffer" },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [74.835, 12.530],
              [74.820, 12.515],
              [74.780, 12.485],
              [74.745, 12.460],
              [74.710, 12.440],
              [74.695, 12.430],
              [74.705, 12.420],
              [74.730, 12.440],
              [74.760, 12.460],
              [74.800, 12.485],
              [74.830, 12.505],
              [74.845, 12.520],
              [74.835, 12.530]
            ]
          ]
        }
      },
      waypoints: [
        { name: "Current Drift", coordinates: [74.825, 12.518], time: "18 Jul 10:30 AM (Detection)", color: "#00e5ff" },
        { name: "Hindcast T-4h", coordinates: [74.790, 12.490], time: "18 Jul 06:30 AM", color: "#f59e0b" },
        { name: "Hindcast T-10h", coordinates: [74.740, 12.455], time: "18 Jul 12:30 AM", color: "#f97316" },
        { name: "Probable Origin", coordinates: [74.705, 12.435], time: "17 Jul 06:30 PM (Release Window)", color: "#eab308", isOrigin: true }
      ]
    },
    candidates: [
      {
        rank: 1,
        vessel_id: "VESSEL-77",
        vessel_name: "MT PACIFIC SENTINEL",
        type: "Crude Oil Tanker",
        flag: "Panama (PA)",
        imo: "IMO 9421074",
        mmsi: "354892000",
        call_sign: "3FEQ8",
        length_m: 274,
        beam_m: 48,
        match_score: 78,
        relevance_score: 78,
        distance_km: 2.3,
        time_gap_minutes: 18,
        position: [74.715, 12.442],
        speed_knots: 14.2,
        heading_deg: 245,
        ais_timestamp: "17 Jul 2025, 06:48 PM",
        spatial_correlation: 92,
        temporal_correlation: 85,
        trajectory_consistency: 81,
        ais_continuity: 74,
        speed_anomaly: "Deceleration from 15.6 to 11.2 kts in corridor zone",
        reason: "Close spatial (2.3 km) and temporal (18 min) match to estimated release corridor with observed speed change.",
        waveform: [20, 35, 45, 60, 52, 78, 65, 82, 70, 78],
        badgeColor: "blue"
      },
      {
        rank: 2,
        vessel_id: "VESSEL-45",
        vessel_name: "STAR VOYAGER",
        type: "Bulk Carrier / Capesize",
        flag: "Liberia (LR)",
        imo: "IMO 9310458",
        mmsi: "636018240",
        call_sign: "A8LX2",
        length_m: 225,
        beam_m: 32,
        match_score: 62,
        relevance_score: 62,
        distance_km: 5.7,
        time_gap_minutes: 42,
        position: [74.745, 12.468],
        speed_knots: 11.8,
        heading_deg: 230,
        ais_timestamp: "17 Jul 2025, 07:12 PM",
        spatial_correlation: 68,
        temporal_correlation: 64,
        trajectory_consistency: 59,
        ais_continuity: 88,
        speed_anomaly: "Constant cruising velocity",
        reason: "Navigated in parallel along outer corridor boundary within 42 minutes of release window.",
        waveform: [15, 28, 30, 42, 50, 48, 62, 55, 60, 62],
        badgeColor: "green"
      },
      {
        rank: 3,
        vessel_id: "VESSEL-10",
        vessel_name: "GLORY SEAS",
        type: "Container Ship (8500 TEU)",
        flag: "Singapore (SG)",
        imo: "IMO 9684122",
        mmsi: "563098110",
        call_sign: "9V3482",
        length_m: 334,
        beam_m: 43,
        match_score: 41,
        relevance_score: 41,
        distance_km: 9.4,
        time_gap_minutes: 95,
        position: [74.790, 12.502],
        speed_knots: 18.5,
        heading_deg: 210,
        ais_timestamp: "17 Jul 2025, 08:05 PM",
        spatial_correlation: 45,
        temporal_correlation: 38,
        trajectory_consistency: 42,
        ais_continuity: 95,
        speed_anomaly: "High transit velocity maintained throughout corridor",
        reason: "High transit velocity corridor crossing with low spatial overlap.",
        waveform: [10, 15, 22, 25, 30, 41, 35, 40, 38, 41],
        badgeColor: "purple"
      }
    ],
    impact: {
      incident_id: "INC-2025-001",
      risk_score: 82,
      overall_risk: "HIGH",
      affected_features: {
        coral_reef: "HIGH",
        mangrove: "MEDIUM",
        protected_area: "HIGH"
      },
      habitats: [
        {
          name: "Coral Reefs",
          habitat: "coral_reef",
          risk: "HIGH",
          overlap_km2: 1.20,
          distance_km: 0.0,
          status: "Direct Exposure Zone",
          description: "Direct spatial overlap with Mangaluru Coastal Coral Reef ecosystem. High biological vulnerability."
        },
        {
          name: "Marine Sanctuary",
          habitat: "protected_area",
          risk: "HIGH",
          overlap_km2: 0.30,
          distance_km: 0.0,
          status: "Direct Exposure Zone",
          description: "Direct intersection with Marine Sanctuary buffer perimeter."
        },
        {
          name: "Coastal Mangroves",
          habitat: "mangrove",
          risk: "MEDIUM",
          overlap_km2: 0.0,
          distance_km: 4.2,
          status: "Adjacent Exposure Risk",
          description: "Hydrodynamic drift model indicates secondary shoreline exposure potential within 36 hours."
        }
      ],
      environmental_layers: {
        coral_reef: {
          type: "Feature",
          properties: { name: "Mangaluru Coastal Coral Reef", habitat: "coral_reef", risk: "HIGH" },
          geometry: {
            type: "Polygon",
            coordinates: [
              [
                [74.800, 12.500],
                [74.820, 12.500],
                [74.820, 12.520],
                [74.800, 12.520],
                [74.800, 12.500]
              ]
            ]
          }
        },
        protected_area: {
          type: "Feature",
          properties: { name: "Marine Sanctuary Reserve", habitat: "protected_area", risk: "HIGH" },
          geometry: {
            type: "Polygon",
            coordinates: [
              [
                [74.780, 12.480],
                [74.810, 12.480],
                [74.810, 12.510],
                [74.780, 12.510],
                [74.780, 12.480]
              ]
            ]
          }
        },
        mangrove: {
          type: "Feature",
          properties: { name: "Netravati Estuarine Mangroves", habitat: "mangrove", risk: "MEDIUM" },
          geometry: {
            type: "Polygon",
            coordinates: [
              [
                [74.830, 12.830],
                [74.850, 12.830],
                [74.850, 12.850],
                [74.830, 12.850],
                [74.830, 12.830]
              ]
            ]
          }
        }
      }
    },
    timeline: [
      { step: "Satellite Acquisition", timestamp: "18 Jul 2025, 10:28 AM", agent: "Sentinel-1A SAR (Team 1)", status: "Completed", note: "Dual-pol C-band acquisition processed with U-Net++ segmentation" },
      { step: "Spill Detection & Masking", timestamp: "18 Jul 2025, 10:30 AM", agent: "AI Detection Engine (Team 1)", status: "Completed", note: "Spill polygon (12.4 km²) & centroid verified with 87% confidence" },
      { step: "Reverse Drift Hindcast", timestamp: "18 Jul 2025, 10:34 AM", agent: "Forensics Engine (Team 2)", status: "Completed", note: "OpenDrift backward trajectory modeled 24h with ERA5 marine currents" },
      { step: "AIS Spatio-Temporal Correlation", timestamp: "18 Jul 2025, 10:38 AM", agent: "AIS Attribution (Team 2)", status: "Completed", note: "18 vessels filtered; 3 candidate vessels correlated with source corridor" },
      { step: "Environmental Exposure Analysis", timestamp: "18 Jul 2025, 10:41 AM", agent: "Impact Model (Team 3)", status: "Completed", note: "Spatial overlap computed: Coral Reef (1.2 km²), Sanctuary (0.3 km²)" },
      { step: "Forensic Intelligence Report", timestamp: "18 Jul 2025, 10:42 AM", agent: "Decision Support System", status: "Generated", note: "Comprehensive decision-support report generated" }
    ]
  },
  "INC-2025-002": {
    overview: {
      incident_id: "INC-2025-002",
      detection_time: "15 Aug 2025, 06:15 AM",
      satellite: "Sentinel-1B SAR",
      location: "Bay of Bengal",
      coordinates: "13.1500° N, 80.3500° E",
      spill_area_km2: 8.2,
      confidence: 0.91,
      status: "Detected",
      status_detail: "Oil spill detected by satellite",
      risk_level: "MEDIUM",
      risk_score: 58,
      centroid: [80.35, 13.15],
      consistent_candidate: {
        id: "VESSEL-45",
        match_score: 68
      }
    },
    spill_layers: {
      detected: {
        type: "Feature",
        properties: { name: "Detected Spill Area", area_km2: 8.2, confidence: 0.91 },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [80.335, 13.165],
              [80.365, 13.175],
              [80.375, 13.145],
              [80.345, 13.135],
              [80.335, 13.165]
            ]
          ]
        }
      },
      potential: {
        type: "Feature",
        properties: { name: "Potential Oil Spill Diffusion", area_km2: 15.6 },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [80.315, 13.180],
              [80.385, 13.190],
              [80.395, 13.120],
              [80.325, 13.115],
              [80.315, 13.180]
            ]
          ]
        }
      }
    },
    hindcast: {
      incident_id: "INC-2025-002",
      probable_origin: [80.250, 13.080],
      probable_origin_time: "14 Aug 2025, 08:00 PM UTC",
      likely_release_window: "14 Aug 2025, 18:00 – 22:00 UTC",
      drift_direction: "045° NE",
      current_velocity: "0.95 knots",
      wind_forcing: "11.0 knots @ 210° SSW",
      trajectory_confidence: 84,
      source_corridor_km2: 32.5,
      trajectory: {
        type: "Feature",
        properties: { name: "Reverse Drift Hindcast Trajectory" },
        geometry: {
          type: "LineString",
          coordinates: [
            [80.355, 13.155],
            [80.325, 13.135],
            [80.290, 13.110],
            [80.250, 13.080]
          ]
        }
      },
      source_corridor: {
        type: "Feature",
        properties: { name: "Probable Source Corridor Buffer" },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [80.365, 13.165],
              [80.335, 13.145],
              [80.300, 13.120],
              [80.240, 13.070],
              [80.255, 13.060],
              [80.310, 13.095],
              [80.345, 13.125],
              [80.375, 13.145],
              [80.365, 13.165]
            ]
          ]
        }
      },
      waypoints: [
        { name: "Current Drift", coordinates: [80.355, 13.155], time: "15 Aug 06:15 AM (Detection)", color: "#00e5ff" },
        { name: "Hindcast T-6h", coordinates: [80.325, 13.135], time: "15 Aug 12:15 AM", color: "#f59e0b" },
        { name: "Probable Origin", coordinates: [80.250, 13.080], time: "14 Aug 08:00 PM (Release Window)", color: "#eab308", isOrigin: true }
      ]
    },
    candidates: [
      {
        rank: 1,
        vessel_id: "VESSEL-45",
        vessel_name: "STAR VOYAGER",
        type: "Product Tanker",
        flag: "Marshall Islands (MH)",
        imo: "IMO 9523140",
        mmsi: "538004210",
        match_score: 68,
        relevance_score: 68,
        distance_km: 3.1,
        time_gap_minutes: 25,
        position: [80.260, 13.090],
        speed_knots: 12.4,
        heading_deg: 40,
        ais_timestamp: "14 Aug 2025, 08:25 PM",
        spatial_correlation: 82,
        temporal_correlation: 76,
        trajectory_consistency: 70,
        ais_continuity: 90,
        reason: "Direct corridor traversal with 25 min temporal proximity to estimated discharge window.",
        waveform: [25, 30, 45, 55, 62, 58, 68, 64, 68, 68],
        badgeColor: "blue"
      },
      {
        rank: 2,
        vessel_id: "VESSEL-77",
        vessel_name: "PACIFIC TRADER",
        type: "Chemical Tanker",
        flag: "Singapore (SG)",
        imo: "IMO 9400215",
        mmsi: "564019230",
        match_score: 54,
        relevance_score: 54,
        distance_km: 6.8,
        time_gap_minutes: 55,
        position: [80.290, 13.120],
        speed_knots: 13.8,
        heading_deg: 35,
        ais_timestamp: "14 Aug 2025, 08:55 PM",
        spatial_correlation: 60,
        temporal_correlation: 52,
        trajectory_consistency: 55,
        ais_continuity: 85,
        reason: "Traversed outer buffer zone with nominal navigation track.",
        waveform: [15, 22, 35, 40, 48, 54, 50, 52, 54, 54],
        badgeColor: "green"
      },
      {
        rank: 3,
        vessel_id: "VESSEL-10",
        vessel_name: "COROMANDEL EXPRESS",
        type: "Cargo Carrier",
        flag: "India (IN)",
        imo: "IMO 9210087",
        mmsi: "419001230",
        match_score: 35,
        relevance_score: 35,
        distance_km: 12.2,
        time_gap_minutes: 110,
        position: [80.340, 13.160],
        speed_knots: 15.0,
        heading_deg: 20,
        ais_timestamp: "14 Aug 2025, 09:50 PM",
        spatial_correlation: 40,
        temporal_correlation: 30,
        trajectory_consistency: 35,
        ais_continuity: 92,
        reason: "Distant transit line with low temporal agreement.",
        waveform: [10, 18, 20, 28, 32, 35, 30, 32, 35, 35],
        badgeColor: "purple"
      }
    ],
    impact: {
      incident_id: "INC-2025-002",
      risk_score: 58,
      overall_risk: "MEDIUM",
      affected_features: {
        coral_reef: "LOW",
        mangrove: "MEDIUM",
        protected_area: "MEDIUM"
      },
      habitats: [
        {
          name: "Coastal Mangroves",
          habitat: "mangrove",
          risk: "MEDIUM",
          overlap_km2: 0.45,
          distance_km: 1.8,
          status: "Nearby Buffer Exposure",
          description: "Estuarine inlet situated 1.8 km down-current from spill perimeter."
        },
        {
          name: "Protected Fish Sanctuary",
          habitat: "protected_area",
          risk: "MEDIUM",
          overlap_km2: 0.15,
          distance_km: 2.4,
          status: "Low Overlap",
          description: "Perimeter contact with breeding habitat buffer."
        }
      ],
      environmental_layers: {}
    },
    timeline: [
      { step: "Satellite Acquisition", timestamp: "15 Aug 2025, 06:12 AM", agent: "Sentinel-1B SAR", status: "Completed", note: "Acquisition verified" },
      { step: "Spill Detection", timestamp: "15 Aug 2025, 06:15 AM", agent: "AI Detection Engine", status: "Completed", note: "8.2 km² detected polygon" },
      { step: "Forensic Hindcast", timestamp: "15 Aug 2025, 06:20 AM", agent: "Forensics Engine", status: "Completed", note: "18h drift trajectory calculated" },
      { step: "AIS Attribution", timestamp: "15 Aug 2025, 06:24 AM", agent: "Attribution Engine", status: "Completed", note: "Candidate vessels scored" },
      { step: "Impact Assessment", timestamp: "15 Aug 2025, 06:28 AM", agent: "Risk Engine", status: "Completed", note: "Medium risk calculated" }
    ]
  },
  "INC-2025-003": {
    overview: {
      incident_id: "INC-2025-003",
      detection_time: "02 Sep 2025, 02:45 PM",
      satellite: "Sentinel-1A SAR",
      location: "Gulf of Kachchh",
      coordinates: "22.4500° N, 69.3000° E",
      spill_area_km2: 16.8,
      confidence: 0.94,
      status: "Detected",
      status_detail: "Oil spill detected by satellite",
      risk_level: "HIGH",
      risk_score: 92,
      centroid: [69.30, 22.45],
      consistent_candidate: {
        id: "VESSEL-10",
        match_score: 84
      }
    },
    spill_layers: {
      detected: {
        type: "Feature",
        properties: { name: "Detected Spill Area", area_km2: 16.8, confidence: 0.94 },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [69.270, 22.460],
              [69.320, 22.480],
              [69.340, 22.440],
              [69.290, 22.420],
              [69.270, 22.460]
            ]
          ]
        }
      },
      potential: {
        type: "Feature",
        properties: { name: "Potential Oil Spill Diffusion", area_km2: 35.2 },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [69.240, 22.480],
              [69.350, 22.510],
              [69.370, 22.410],
              [69.260, 22.390],
              [69.240, 22.480]
            ]
          ]
        }
      }
    },
    hindcast: {
      incident_id: "INC-2025-003",
      probable_origin: [69.180, 22.380],
      probable_origin_time: "01 Sep 2025, 08:30 PM UTC",
      likely_release_window: "01 Sep 2025, 17:00 – 23:00 UTC",
      drift_direction: "060° ENE",
      current_velocity: "2.1 knots (Tidal Channel)",
      wind_forcing: "16.5 knots @ 240° WSW",
      trajectory_confidence: 91,
      source_corridor_km2: 52.0,
      trajectory: {
        type: "Feature",
        properties: { name: "Reverse Drift Hindcast Trajectory" },
        geometry: {
          type: "LineString",
          coordinates: [
            [69.300, 22.450],
            [69.260, 22.425],
            [69.220, 22.400],
            [69.180, 22.380]
          ]
        }
      },
      source_corridor: {
        type: "Feature",
        properties: { name: "Probable Source Corridor Buffer" },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [69.310, 22.465],
              [69.270, 22.440],
              [69.225, 22.415],
              [69.170, 22.370],
              [69.185, 22.360],
              [69.240, 22.390],
              [69.280, 22.415],
              [69.325, 22.440],
              [69.310, 22.465]
            ]
          ]
        }
      },
      waypoints: [
        { name: "Current Drift", coordinates: [69.300, 22.450], time: "02 Sep 02:45 PM (Detection)", color: "#00e5ff" },
        { name: "Hindcast T-8h", coordinates: [69.240, 22.410], time: "02 Sep 06:45 AM", color: "#f59e0b" },
        { name: "Probable Origin", coordinates: [69.180, 22.380], time: "01 Sep 08:30 PM (Release Window)", color: "#eab308", isOrigin: true }
      ]
    },
    candidates: [
      {
        rank: 1,
        vessel_id: "VESSEL-10",
        vessel_name: "GULF PROGRESS",
        type: "VLCC Crude Carrier",
        flag: "Panama (PA)",
        imo: "IMO 9781200",
        mmsi: "352001920",
        match_score: 84,
        relevance_score: 84,
        distance_km: 1.8,
        time_gap_minutes: 12,
        position: [69.190, 22.385],
        speed_knots: 13.1,
        heading_deg: 55,
        ais_timestamp: "01 Sep 2025, 08:42 PM",
        spatial_correlation: 95,
        temporal_correlation: 91,
        trajectory_consistency: 86,
        ais_continuity: 78,
        reason: "Direct transit within 1.8 km of calculated source corridor center with speed reduction.",
        waveform: [30, 45, 60, 72, 68, 84, 75, 88, 80, 84],
        badgeColor: "blue"
      },
      {
        rank: 2,
        vessel_id: "VESSEL-77",
        vessel_name: "AL-BARAKA",
        type: "Oil/Chemical Tanker",
        flag: "Kuwait (KW)",
        imo: "IMO 9345098",
        mmsi: "447001450",
        match_score: 59,
        relevance_score: 59,
        distance_km: 7.2,
        time_gap_minutes: 48,
        position: [69.220, 22.410],
        speed_knots: 11.5,
        heading_deg: 65,
        ais_timestamp: "01 Sep 2025, 09:18 PM",
        spatial_correlation: 65,
        temporal_correlation: 58,
        trajectory_consistency: 60,
        ais_continuity: 90,
        reason: "In-bound channel transit along outer buffer corridor.",
        waveform: [18, 25, 38, 45, 52, 59, 55, 58, 59, 59],
        badgeColor: "green"
      },
      {
        rank: 3,
        vessel_id: "VESSEL-45",
        vessel_name: "KANDLA BREEZE",
        type: "General Cargo",
        flag: "India (IN)",
        imo: "IMO 9124500",
        mmsi: "419003840",
        match_score: 38,
        relevance_score: 38,
        distance_km: 11.0,
        time_gap_minutes: 85,
        position: [69.250, 22.430],
        speed_knots: 14.0,
        heading_deg: 70,
        ais_timestamp: "01 Sep 2025, 09:55 PM",
        spatial_correlation: 42,
        temporal_correlation: 35,
        trajectory_consistency: 40,
        ais_continuity: 94,
        reason: "Parallel channel crossing outside critical corridor area.",
        waveform: [10, 15, 25, 30, 35, 38, 32, 36, 38, 38],
        badgeColor: "purple"
      }
    ],
    impact: {
      incident_id: "INC-2025-003",
      risk_score: 92,
      overall_risk: "HIGH",
      affected_features: {
        coral_reef: "HIGH",
        mangrove: "HIGH",
        protected_area: "HIGH"
      },
      habitats: [
        {
          name: "Marine National Park & Sanctuary",
          habitat: "protected_area",
          risk: "HIGH",
          overlap_km2: 2.80,
          distance_km: 0.0,
          status: "Direct High Exposure",
          description: "High spatial overlap with Marine Protected Area boundary in Gulf of Kachchh."
        },
        {
          name: "Intertidal Mangroves",
          habitat: "mangrove",
          risk: "HIGH",
          overlap_km2: 1.45,
          distance_km: 0.0,
          status: "Direct High Exposure",
          description: "Direct shoreline contact along northern creek mangrove system."
        },
        {
          name: "Fringing Coral Reefs",
          habitat: "coral_reef",
          risk: "HIGH",
          overlap_km2: 0.85,
          distance_km: 0.0,
          status: "Direct High Exposure",
          description: "Sensitive reef ecosystem vulnerable to heavy emulsion settlement."
        }
      ],
      environmental_layers: {}
    },
    timeline: [
      { step: "Satellite Acquisition", timestamp: "02 Sep 2025, 02:40 PM", agent: "Sentinel-1A SAR", status: "Completed", note: "Acquisition verified" },
      { step: "Spill Detection", timestamp: "02 Sep 2025, 02:45 PM", agent: "AI Detection Engine", status: "Completed", note: "16.8 km² detected" },
      { step: "Forensic Hindcast", timestamp: "02 Sep 2025, 02:50 PM", agent: "Forensics Engine", status: "Completed", note: "Tidal channel back-drift computed" },
      { step: "AIS Attribution", timestamp: "02 Sep 2025, 02:55 PM", agent: "Attribution Engine", status: "Completed", note: "Attributed top candidate" },
      { step: "Impact Assessment", timestamp: "02 Sep 2025, 02:58 PM", agent: "Risk Engine", status: "Completed", note: "Critical ecological risk" }
    ]
  }
};
