import os
import sys
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Dict, Any

# Add the directories to sys.path so we can import from team3_environment
base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.append(os.path.join(base_dir, 'team3_environment'))
sys.path.append(base_dir)

from impact import process_impact

app = FastAPI(title="Oil Spill Environmental Impact API")

class ImpactRequest(BaseModel):
    incident_id: str
    spill_geojson: Dict[str, Any]
    # We allow other fields from the pipeline (like centroid, trajectory) 
    # but don't strictly require them for our current processing MVP.

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.post("/impact")
def calculate_impact(request: ImpactRequest):
    data_dir = os.path.join(base_dir, 'data')
    try:
        response, _ = process_impact(request.incident_id, request.spill_geojson, data_dir)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
