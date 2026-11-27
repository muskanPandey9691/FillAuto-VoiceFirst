from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from typing import Literal
import json, os

ROOT = Path(__file__).resolve().parent
DATA_DIR = Path(os.getenv("DATA_DIR", ROOT.parent / "data"))
DATA_DIR.mkdir(parents=True, exist_ok=True)
STORE = DATA_DIR / "demo_applications.json"

app = FastAPI(
    title="FillAuto",
    description="Bilingual voice-first form-filling prototype",
    version="2.0.0"
)

class DemoApplication(BaseModel):
    language: Literal["hi-IN", "en-IN"]
    full_name: str = Field(min_length=2, max_length=120)
    date_of_birth: str = Field(min_length=3, max_length=40)
    mobile: str = Field(min_length=10, max_length=16)
    state: str = Field(min_length=2, max_length=80)
    district: str = Field(min_length=2, max_length=80)
    annual_income: str = Field(min_length=1, max_length=40)
    institution: str = Field(min_length=2, max_length=160)
    course: str = Field(min_length=2, max_length=120)
    confirmed: bool = False

@app.get("/api/health")
def health():
    return {"status": "ok", "app": "FillAuto", "version": "2.0.0"}

@app.post("/api/applications")
def create_application(payload: DemoApplication):
    if not payload.confirmed:
        raise HTTPException(status_code=400, detail="Please review and confirm the details first.")
    try:
        records = json.loads(STORE.read_text(encoding="utf-8")) if STORE.exists() else []
    except (json.JSONDecodeError, OSError):
        records = []
    record = payload.model_dump()
    record["status"] = "DEMO ONLY — not submitted to a government portal"
    records.append(record)
    STORE.write_text(json.dumps(records, ensure_ascii=False, indent=2), encoding="utf-8")
    return {"success": True, "message": "Demo application created.", "application": record}

app.mount("/static", StaticFiles(directory=ROOT/"static"), name="static")

@app.get("/")
def home():
    return FileResponse(ROOT/"static"/"index.html")
