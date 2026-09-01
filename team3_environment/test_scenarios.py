import os
import json
import tempfile
import shutil
from impact import process_impact

def create_geojson(coords):
    return {
        "type": "FeatureCollection",
        "features": [
            {
                "type": "Feature",
                "properties": {},
                "geometry": {
                    "type": "Polygon",
                    "coordinates": [coords]
                }
            }
        ]
    }

def create_spill(coords):
    return {
        "type": "Feature",
        "geometry": {
            "type": "Polygon",
            "coordinates": [coords]
        },
        "properties": {}
    }

def run_test(name, spill_coords, env_layers):
    print(f"=== {name} ===")

    with tempfile.TemporaryDirectory() as tmpdir:
        # Write environmental layers
        for layer_name, coords in env_layers.items():
            if coords:
                path = os.path.join(tmpdir, f"{layer_name}.geojson")
                with open(path, "w") as f:
                    json.dump(create_geojson(coords), f)

        spill = create_spill(spill_coords)

        # Run process
        response, impact_geojson = process_impact("TEST-001", spill, tmpdir)

        print(f"Spill Geometry: {spill_coords}")
        print(f"Env Geometries: {env_layers}")

        # Print extracted features from the GeoJSON
        print("Features Extracted:")
        for feat in impact_geojson['features']:
            props = feat['properties']
            print(f"  - {props['environmental_layer']} [{props['spatial_relationship']}]: overlap = {props['overlap_km2']:.4f} km2, dist = {props['distance_km']} km")

        print(f"Risk Score: {response['risk_score']}")
        print(f"Overall Risk: {response['overall_risk']}")
        print(f"Affected Features: {response['affected_features']}")

        if 'environmental_metrics' in response:
            print("Environmental Metrics:")
            metrics = response['environmental_metrics']
            print(f"  Spill Area: {metrics.get('spill_area_km2')} km2")
            for k, v in metrics.items():
                if k != 'spill_area_km2':
                    print(f"  - {k}: overlap={v.get('overlap_km2')} km2, dist={v.get('distance_km')} km")
        print("\n")

def test_risk_logic():
    print("=== Unit Testing Risk Model ===")
    from risk_model import calculate_risk_score

    # 1. 0% overlap vs 25% overlap
    res_0 = calculate_risk_score({'coral_reef_overlap_percentage': 0.0, 'coral_reef_distance_km': 10.0})
    res_25 = calculate_risk_score({'coral_reef_overlap_percentage': 25.0, 'coral_reef_distance_km': 0.0})
    score_0 = res_0['risk_score']
    score_25 = res_25['risk_score']
    print(f"0% overlap (dist 10km) score: {score_0}, 25% overlap score: {score_25}")
    assert score_0 < score_25

    # 2. 25% overlap vs 50% overlap
    res_50 = calculate_risk_score({'coral_reef_overlap_percentage': 50.0, 'coral_reef_distance_km': 0.0})
    score_50 = res_50['risk_score']
    print(f"25% overlap score: {score_25}, 50% overlap score: {score_50}")
    assert score_25 < score_50

    # 3. 50% vs 100% overlap
    res_100 = calculate_risk_score({'coral_reef_overlap_percentage': 100.0, 'coral_reef_distance_km': 0.0})
    score_100 = res_100['risk_score']
    print(f"50% overlap score: {score_50}, 100% overlap score: {score_100}")
    assert score_50 <= score_100

    # 4. Multiple affected habitats
    res_multi = calculate_risk_score({
        'coral_reef_overlap_percentage': 25.0, 'coral_reef_distance_km': 0.0,
        'mangrove_overlap_percentage': 25.0, 'mangrove_distance_km': 0.0
    })
    score_multi = res_multi['risk_score']
    print(f"Single (25%) score: {score_25}, Multiple (25% + 25%) score: {score_multi}")
    assert score_multi > score_25

    # 5. Nearby habitat with no overlap vs >20km
    res_far = calculate_risk_score({'coral_reef_overlap_percentage': 0.0, 'coral_reef_distance_km': 25.0})
    score_far = res_far['risk_score']
    print(f"Nearby (10km) score: {score_0}, Far (25km) score: {score_far}")
    assert score_0 > 0
    assert score_far == 0

    print("All mathematical relationships verified!\n")

def main():
    test_risk_logic()

    # Base spill geometry near equator for easy reasoning
    spill = [[0, 0], [0, 0.01], [0.01, 0.01], [0.01, 0], [0, 0]]

    # 1. No overlap and large distance (LOW risk)
    # 1 degree is roughly 111 km. So [1, 1] is > 100km away.
    env_1 = {
        "coral_reef": [[1, 1], [1, 1.01], [1.01, 1.01], [1.01, 1], [1, 1]]
    }
    run_test("Test 1: No overlap, large distance", spill, env_1)

    # 2. Partial habitat overlap
    # Overlaps the top-right quadrant of the spill
    env_2 = {
        "coral_reef": [[0.005, 0.005], [0.005, 0.02], [0.02, 0.02], [0.02, 0.005], [0.005, 0.005]]
    }
    run_test("Test 2: Partial overlap", spill, env_2)

    # 3. Significant habitat overlap
    # 100% overlap
    env_3 = {
        "coral_reef": [[0, 0], [0, 0.01], [0.01, 0.01], [0.01, 0], [0, 0]]
    }
    run_test("Test 3: Significant overlap", spill, env_3)

    # 4. Multiple sensitive environmental features affected
    env_4 = {
        "coral_reef": [[0.005, 0.005], [0.005, 0.02], [0.02, 0.02], [0.02, 0.005], [0.005, 0.005]],
        "protected_area": [[0, 0], [0, 0.01], [0.01, 0.01], [0.01, 0], [0, 0]]
    }
    run_test("Test 4: Multiple features affected", spill, env_4)

    # 5. Dummy Incident
    print("=== Test 5: Synthetic Percentage Test (48% and 12%) ===")
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    data_dir = os.path.join(base_dir, 'data')

    synthetic_spill = {
        "type": "Feature",
        "geometry": {
            "type": "MultiPolygon",
            "coordinates": [
                [
                    [
                        [74.805, 12.505],
                        [74.815, 12.505],
                        [74.815, 12.515],
                        [74.805, 12.515],
                        [74.805, 12.505]
                    ]
                ],
                [
                    [
                        [74.830, 12.505],
                        [74.8408, 12.505],
                        [74.8408, 12.515],
                        [74.830, 12.515],
                        [74.830, 12.505]
                    ]
                ]
            ]
        },
        "properties": {}
    }

    response, impact_geojson = process_impact("TEST-002", synthetic_spill, data_dir)

    print("Features Extracted:")
    for feat in impact_geojson['features']:
        props = feat['properties']
        print(f"  - {props['environmental_layer']} [{props['spatial_relationship']}]: overlap = {props['overlap_km2']:.4f} km2 ({props.get('overlap_percentage', 0.0):.1f}%), dist = {props['distance_km']} km")

    print(f"Risk Score: {response['risk_score']}")
    print(f"Overall Risk: {response['overall_risk']}")
    print(f"Affected Features: {response['affected_features']}")
    if 'environmental_metrics' in response:
        print("Environmental Metrics:")
        metrics = response['environmental_metrics']
        for k, v in metrics.items():
            if k != 'spill_area_km2':
                print(f"  - {k}: overlap={v.get('overlap_km2')} km2, dist={v.get('distance_km')} km")
    print("\n")

if __name__ == "__main__":
    main()
