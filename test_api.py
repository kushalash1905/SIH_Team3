import requests
import json
import os

base_dir = os.path.dirname(os.path.abspath(__file__))
spill_file = os.path.join(base_dir, 'outputs', 'sample_spill.json')

with open(spill_file, 'r') as f:
    payload = json.load(f)

print("Sending POST /impact...")
try:
    response = requests.post("http://127.0.0.1:8000/impact", json=payload)
    print(f"Status Code: {response.status_code}")
    print("Response JSON:")
    print(json.dumps(response.json(), indent=2))
except Exception as e:
    print(f"Error: {e}")
