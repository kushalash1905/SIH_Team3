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
    score = 0
    affected_features = {}
    
    # Coral Reef logic
    coral_area = features.get('coral_reef_overlap_km2', 0)
    coral_dist = features.get('coral_reef_distance_km', float('inf'))
    if coral_area > 0:
        score += 40
        affected_features['coral_reef'] = "HIGH"
    elif coral_dist < 5:
        score += 20
        affected_features['coral_reef'] = "MEDIUM"
    elif coral_dist < 20:
        score += 10
        affected_features['coral_reef'] = "LOW"
        
    # Mangrove logic
    mangrove_area = features.get('mangrove_overlap_km2', 0)
    mangrove_dist = features.get('mangrove_distance_km', float('inf'))
    if mangrove_area > 0:
        score += 35
        affected_features['mangrove'] = "HIGH"
    elif mangrove_dist < 5:
        score += 15
        affected_features['mangrove'] = "MEDIUM"
    elif mangrove_dist < 20:
        score += 5
        affected_features['mangrove'] = "LOW"
        
    # Protected Area logic
    pa_area = features.get('protected_area_overlap_km2', 0)
    if pa_area > 0:
        score += 25
        affected_features['protected_area'] = "HIGH"
    
    # Cap score at 100
    risk_score = min(int(score), 100)
    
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
