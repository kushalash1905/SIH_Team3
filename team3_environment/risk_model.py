def calculate_risk_score(features):
    """
    Calculates a simple, transparent environmental risk score based on spatial features.
    
    Returns:
        dict: {
            "risk_score": int (0-100),
            "overall_risk": str (LOW, MEDIUM, HIGH),
            "affected_features": dict
        }
    """
    score = 0.0
    affected_features = {}
    
    # Coral Reef logic
    coral_pct = features.get('coral_reef_overlap_percentage', 0.0)
    coral_dist = features.get('coral_reef_distance_km', float('inf'))
    if coral_pct > 0:
        exposure_factor = min(coral_pct / 50.0, 1.0)
        score += 40 * exposure_factor
        affected_features['coral_reef'] = "HIGH"
    elif coral_dist < 20:
        proximity_factor = max(0.0, 1.0 - coral_dist / 20.0)
        score += 20 * proximity_factor
        if proximity_factor > 0:
            affected_features['coral_reef'] = "MEDIUM"
            
    # Mangrove logic
    mangrove_pct = features.get('mangrove_overlap_percentage', 0.0)
    mangrove_dist = features.get('mangrove_distance_km', float('inf'))
    if mangrove_pct > 0:
        exposure_factor = min(mangrove_pct / 50.0, 1.0)
        score += 35 * exposure_factor
        affected_features['mangrove'] = "HIGH"
    elif mangrove_dist < 20:
        proximity_factor = max(0.0, 1.0 - mangrove_dist / 20.0)
        score += 15 * proximity_factor
        if proximity_factor > 0:
            affected_features['mangrove'] = "MEDIUM"
            
    # Protected Area logic
    pa_pct = features.get('protected_area_overlap_percentage', 0.0)
    if pa_pct > 0:
        exposure_factor = min(pa_pct / 50.0, 1.0)
        score += 25 * exposure_factor
        affected_features['protected_area'] = "HIGH"
    
    # Cap score at 100
    risk_score = min(int(round(score)), 100)
    
    if risk_score >= 70:
        overall_risk = "HIGH"
    elif risk_score >= 35:
        overall_risk = "MEDIUM"
    else:
        overall_risk = "LOW"
        
    return {
        "risk_score": risk_score,
        "overall_risk": overall_risk,
        "affected_features": affected_features
    }
