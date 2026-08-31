import json
import os
from impact import process_impact

def main():
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    outputs_dir = os.path.join(base_dir, 'outputs')
    data_dir = os.path.join(base_dir, 'data')
    
    spill_file = os.path.join(outputs_dir, 'sample_spill.json')
    
    with open(spill_file, 'r') as f:
        spill_data = json.load(f)
        
    incident_id = spill_data.get('incident_id', 'INC001')
    spill_geojson = spill_data.get('spill_geojson')
    
    print("Running environmental impact analysis...")
    response, impact_geojson = process_impact(incident_id, spill_geojson, data_dir)
    
    # Save the FeatureCollection to sample_environment.geojson
    env_geojson_file = os.path.join(outputs_dir, 'sample_environment.geojson')
    with open(env_geojson_file, 'w') as f:
        json.dump(impact_geojson, f, indent=2)
        
    # Save the full response separately
    response_file = os.path.join(outputs_dir, 'sample_impact_response.json')
    with open(response_file, 'w') as f:
        json.dump(response, f, indent=2)
        
    print("\n--- /impact Response ---")
    print(json.dumps(response, indent=2))
    print("\nSuccess! Artifacts saved to outputs/")

if __name__ == "__main__":
    main()
