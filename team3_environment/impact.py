import json
import os
import geopandas as gpd
from shapely.geometry import shape, mapping

from risk_model import calculate_risk_score

def load_geojson_layer(filepath):
    if os.path.exists(filepath):
        return gpd.read_file(filepath)
    return None

def process_impact(incident_id, spill_geojson, env_layers_dir):
    """
    Computes spatial overlap and distance between spill and environmental layers.
    Returns the final /impact response dict and the impact FeatureCollection.
    """
    # 1. Load spill geometry
    spill_geom = shape(spill_geojson['geometry'])
    spill_gdf = gpd.GeoDataFrame([{'geometry': spill_geom}], crs="EPSG:4326")

    # Reproject to an equal area projection for km2 calculations (e.g. EPSG:6933)
    spill_gdf_proj = spill_gdf.to_crs("EPSG:6933")

    # Calculate total spill area
    spill_area_m2 = spill_gdf_proj.geometry.area.sum()
    spill_area_km2 = spill_area_m2 / 1_000_000.0

    features_dict = {}
    features_dict['spill_area_km2'] = spill_area_km2

    environmental_metrics = {
        "spill_area_km2": round(spill_area_km2, 2)
    }

    impact_features = []

    # 2. Process each environmental layer
    layer_files = {
        'coral_reef': 'coral_reef.geojson',
        'mangrove': 'mangrove.geojson',
        'protected_area': 'protected_area.geojson'
    }

    for layer_name, filename in layer_files.items():
        layer_path = os.path.join(env_layers_dir, filename)
        layer_gdf = load_geojson_layer(layer_path)

        area_km2 = 0.0
        overlap_percentage = 0.0
        dist_km = float('inf')

        if layer_gdf is not None and not layer_gdf.empty:
            layer_gdf_proj = layer_gdf.to_crs("EPSG:6933")

            # Distance
            dist_m = spill_gdf_proj.geometry.iloc[0].distance(layer_gdf_proj.unary_union)
            dist_km = dist_m / 1000.0

            # Overlap
            intersection = gpd.overlay(spill_gdf_proj, layer_gdf_proj, how='intersection')
            if not intersection.empty:
                area_m2 = intersection.geometry.area.sum()
                area_km2 = area_m2 / 1_000_000.0
                overlap_percentage = (area_km2 / spill_area_km2) * 100 if spill_area_km2 > 0 else 0.0

                # Add to impact geojson feature collection (reproject back to 4326)
                intersection_4326 = intersection.to_crs("EPSG:4326")
                for _, row in intersection_4326.iterrows():
                    impact_features.append({
                        "type": "Feature",
                        "properties": {
                            "environmental_layer": layer_name,
                            "spatial_relationship": "OVERLAP",
                            "overlap_km2": round(area_km2, 2),
                            "overlap_percentage": round(overlap_percentage, 2),
                            "distance_km": round(dist_km, 2)
                        },
                        "geometry": mapping(row['geometry'])
                    })
            else:
                # No overlap, check if it's NEARBY
                proximity_threshold = 20.0 if layer_name in ['coral_reef', 'mangrove'] else 0.0
                if dist_km <= proximity_threshold:
                    # Find the specific features that are nearby to include in impact geojson
                    distances = layer_gdf_proj.distance(spill_gdf_proj.geometry.iloc[0])
                    nearby_gdf = layer_gdf_proj[distances <= proximity_threshold * 1000]

                    if not nearby_gdf.empty:
                        nearby_4326 = nearby_gdf.to_crs("EPSG:4326")
                        for _, row in nearby_4326.iterrows():
                            impact_features.append({
                                "type": "Feature",
                                "properties": {
                                    "environmental_layer": layer_name,
                                    "spatial_relationship": "NEARBY",
                                    "overlap_km2": 0.0,
                                    "overlap_percentage": 0.0,
                                    "distance_km": round(dist_km, 2)
                                },
                                "geometry": mapping(row['geometry'])
                            })

        # Record metrics for calculate_risk_score
        features_dict[f'{layer_name}_distance_km'] = dist_km
        features_dict[f'{layer_name}_overlap_km2'] = area_km2
        features_dict[f'{layer_name}_overlap_percentage'] = overlap_percentage

        # Record metrics for API response
        environmental_metrics[layer_name] = {
            "overlap_km2": round(area_km2, 2),
            "overlap_percentage": round(overlap_percentage, 2),
            "distance_km": round(dist_km, 2) if dist_km != float('inf') else None
        }

    # 3. Calculate Risk Score
    risk_results = calculate_risk_score(features_dict)

    impact_geojson = {
        "type": "FeatureCollection",
        "features": impact_features
    }

    # 4. Construct final response
    response = {
        "incident_id": incident_id,
        "risk_score": risk_results["risk_score"],
        "overall_risk": risk_results["overall_risk"],
        "affected_features": risk_results["affected_features"],
        "environmental_metrics": environmental_metrics,
        "impact_geojson": impact_geojson
    }

    return response, impact_geojson
