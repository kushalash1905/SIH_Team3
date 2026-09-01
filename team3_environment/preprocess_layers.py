import os
import sys
import geopandas as gpd
from shapely.geometry import box
import warnings

# Suppress warnings for cleaner output
warnings.filterwarnings("ignore")

def main():
    # Define paths
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    coral_path = os.path.join(base_dir, "downloads", "coral", "14_001_WCMC008_CoralReefs2018_v4_1", "01_Data", "WCMC008_CoralReef2018_Py_v4_1.shp")
    mangrove_path = os.path.join(base_dir, "downloads", "mangrove", "gmw_v3_2020_vec.shp")
    pa_path = os.path.join(base_dir, "downloads", "raw", "protected_conserved_areas_WDPCA_polygons.geojson")
    
    out_coral = os.path.join(base_dir, "data", "coral_reef.geojson")
    out_mangrove = os.path.join(base_dir, "data", "mangrove.geojson")
    out_pa = os.path.join(base_dir, "data", "protected_area.geojson")
    
    # Define BBox
    min_lon, min_lat, max_lon, max_lat = 74.0, 12.5, 75.0, 14.5
    study_bbox = box(min_lon, min_lat, max_lon, max_lat)
    
    print("Starting Preprocessing...")
    
    # 1. CORAL
    coral_in_count = 0
    coral_out_count = 0
    coral_crs = ""
    coral_size = 0
    try:
        if not os.path.exists(coral_path):
            raise FileNotFoundError(f"Coral file not found: {coral_path}")
        
        coral_gdf = gpd.read_file(coral_path)
        coral_in_count = len(coral_gdf)
        
        if coral_gdf.crs != "EPSG:4326":
            coral_gdf = coral_gdf.to_crs(epsg=4326)
            
        # Clip to study area
        coral_gdf_clipped = gpd.clip(coral_gdf, study_bbox)
        
        # Remove empty geometries
        coral_gdf_clipped = coral_gdf_clipped[~coral_gdf_clipped.is_empty]
        coral_out_count = len(coral_gdf_clipped)
        
        coral_gdf_clipped.to_file(out_coral, driver="GeoJSON")
        coral_crs = str(coral_gdf_clipped.crs)
        coral_size = os.path.getsize(out_coral) / 1024.0 # KB
        print("Coral preprocessing complete.")
    except Exception as e:
        print(f"Error processing coral: {e}")

    # 2. MANGROVE
    mangrove_read_strategy = "bbox via gpd.read_file"
    mangrove_out_count = 0
    mangrove_crs = ""
    mangrove_size = 0
    try:
        if not os.path.exists(mangrove_path):
            raise FileNotFoundError(f"Mangrove file not found: {mangrove_path}")
        
        # Read with bbox to save memory
        mangrove_gdf = gpd.read_file(mangrove_path, bbox=(min_lon, min_lat, max_lon, max_lat))
        
        if mangrove_gdf.crs != "EPSG:4326":
            mangrove_gdf = mangrove_gdf.to_crs(epsg=4326)
            
        # Optional: strictly clip to bbox (bbox read sometimes gives full overlapping geometries)
        mangrove_gdf_clipped = gpd.clip(mangrove_gdf, study_bbox)
        
        # Keep only PXLVAL to save space
        if "PXLVAL" in mangrove_gdf_clipped.columns:
            mangrove_gdf_clipped = mangrove_gdf_clipped[["PXLVAL", "geometry"]]
        else:
            mangrove_gdf_clipped = mangrove_gdf_clipped[["geometry"]]
            
        mangrove_gdf_clipped = mangrove_gdf_clipped[~mangrove_gdf_clipped.is_empty]
        mangrove_out_count = len(mangrove_gdf_clipped)
        
        mangrove_gdf_clipped.to_file(out_mangrove, driver="GeoJSON")
        mangrove_crs = str(mangrove_gdf_clipped.crs)
        mangrove_size = os.path.getsize(out_mangrove) / 1024.0 # KB
        print("Mangrove preprocessing complete.")
    except Exception as e:
        print(f"Error processing mangrove: {e}")

    # 3. PROTECTED AREAS
    pa_in_count = 0
    pa_out_count = 0
    pa_crs = ""
    pa_size = 0
    try:
        if not os.path.exists(pa_path):
            raise FileNotFoundError(f"Protected area file not found: {pa_path}")
        
        pa_gdf = gpd.read_file(pa_path)
        pa_in_count = len(pa_gdf)
        
        # Reproject BEFORE clipping
        if pa_gdf.crs != "EPSG:4326":
            pa_gdf = pa_gdf.to_crs(epsg=4326)
            
        # Clip
        pa_gdf_clipped = gpd.clip(pa_gdf, study_bbox)
        
        # Filter attributes
        keep_cols = ["name_eng", "desig_eng", "iucn_cat", "status", "gis_area", "geometry"]
        actual_cols = [c for c in keep_cols if c in pa_gdf_clipped.columns]
        
        # Ensure geometry is in the list
        if "geometry" not in actual_cols:
            actual_cols.append("geometry")
            
        pa_gdf_clipped = pa_gdf_clipped[actual_cols]
        pa_gdf_clipped = pa_gdf_clipped[~pa_gdf_clipped.is_empty]
        
        pa_out_count = len(pa_gdf_clipped)
        
        pa_gdf_clipped.to_file(out_pa, driver="GeoJSON")
        pa_crs = str(pa_gdf_clipped.crs)
        pa_size = os.path.getsize(out_pa) / 1024.0 # KB
        print("Protected area preprocessing complete.")
    except Exception as e:
        print(f"Error processing protected areas: {e}")

    # Output Summary
    print("\n=== PREPROCESSING COMPLETE ===")
    print("\nCORAL:")
    print(f"  input feature count: {coral_in_count}")
    print(f"  output feature count: {coral_out_count}")
    print(f"  output CRS: {coral_crs}")
    print(f"  output file: data/coral_reef.geojson")
    print(f"  output file size: {coral_size:.2f} KB")

    print("\nMANGROVE:")
    print(f"  input/read strategy: {mangrove_read_strategy}")
    print(f"  output feature count: {mangrove_out_count}")
    print(f"  output CRS: {mangrove_crs}")
    print(f"  output file: data/mangrove.geojson")
    print(f"  output file size: {mangrove_size:.2f} KB")

    print("\nPROTECTED AREA:")
    print(f"  input feature count: {pa_in_count}")
    print(f"  output feature count: {pa_out_count}")
    print(f"  output CRS: {pa_crs}")
    print(f"  output file: data/protected_area.geojson")
    print(f"  output file size: {pa_size:.2f} KB")

    print("\nSTUDY BBOX:")
    print(f"  [{min_lon}, {min_lat}, {max_lon}, {max_lat}]")

if __name__ == "__main__":
    main()
