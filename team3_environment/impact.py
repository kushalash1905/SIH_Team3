import json
import os
import geopandas as gpd
from shapely.geometry import shape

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
    
    features_dict = {}
    impact_features = []
    
    # 2. Process each environmental layer
    layer_files = {
        'coral_reef': 'coral_reef.geojson',
        'mangrove': 'mangrove.geojson',
        'protected_area': 'protected_area.geojson'
    }
    
    for layer_name, filename in layer_files.items():
        filepath = os.path.join(env_layers_dir, filename)
        layer_gdf = load_geojson_layer(filepath)
        
        if layer_gdf is not None and not layer_gdf.empty:
            layer_gdf_proj = layer_gdf.to_crs("EPSG:6933")
            
            # Distance in km
            dist_m = spill_gdf_proj.geometry.iloc[0].distance(layer_gdf_proj.unary_union)
            dist_km = dist_m / 1000.0
            features_dict[f'{layer_name}_distance_km'] = dist_km
            
            # Overlap in km2
            intersection = gpd.overlay(spill_gdf_proj, layer_gdf_proj, how='intersection')
            if not intersection.empty:
                area_m2 = intersection.geometry.area.sum()
                area_km2 = area_m2 / 1_000_000.0
                features_dict[f'{layer_name}_overlap_km2'] = area_km2
                
                # Add to impact geojson feature collection (reproject back to 4326)
                intersection_4326 = intersection.to_crs("EPSG:4326")
                for _, row in intersection_4326.iterrows():
                    feat = {
                        "type": "Feature",
                        "properties": {
                            "layer": layer_name,
                            "overlap_km2": area_km2
                        },
                        "geometry": json.loads(gpd.GeoSeries([row.geometry]).to_json())['features'][0]['geometry']
                    }
                    impact_features.append(feat)
            else:
                features_dict[f'{layer_name}_overlap_km2'] = 0.0
    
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
        "impact_geojson": impact_geojson
    }
    
    return response, impact_geojson
