import os
import math
import shutil
from datetime import datetime, timedelta
from typing import Optional, List
from pathlib import Path

from fastapi import FastAPI, Depends, HTTPException, UploadFile, File, Form, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy import func, cast, Date
from dotenv import load_dotenv

from .database import engine, get_db, Base
from .models import AccidentReport, AIAnalysis, EmergencyService
from .gemini_service import analyze_accident, generate_road_safety_insights

load_dotenv()

# Create tables
Base.metadata.create_all(bind=engine)

# Upload directory
UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

app = FastAPI(
    title="RoadSoS AI API",
    description="Golden 5-Minute Emergency Copilot Backend",
    version="1.0.0",
)

# CORS
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS + ["https://*.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve uploaded images
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")


# ── Pydantic Schemas ──────────────────────────────────────────────────────────

class QuickAnalysisRequest(BaseModel):
    description: str
    location: Optional[dict] = None


class AnalysisResponse(BaseModel):
    id: Optional[int] = None
    report_id: Optional[int] = None
    severity: str
    confidence: Optional[int] = None
    risks: List[str] = []
    do_now: List[str] = []
    avoid: List[str] = []
    recommended_facility: Optional[str] = None
    additional_notes: Optional[str] = None
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# ── Health ────────────────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {"status": "ok", "service": "RoadSoS AI API", "version": "1.0.0"}


@app.get("/health")
def health():
    return {"status": "healthy", "timestamp": datetime.utcnow().isoformat()}


# ── Reports ───────────────────────────────────────────────────────────────────

@app.post("/api/reports")
async def create_report(
    description: str = Form(...),
    accident_type: Optional[str] = Form(None),
    location_address: Optional[str] = Form(None),
    latitude: Optional[float] = Form(None),
    longitude: Optional[float] = Form(None),
    image: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db),
):
    image_path = None
    if image and image.filename:
        ext = Path(image.filename).suffix
        filename = f"{datetime.utcnow().timestamp()}{ext}"
        file_path = UPLOAD_DIR / filename
        with open(file_path, "wb") as f:
            shutil.copyfileobj(image.file, f)
        image_path = str(file_path)

    report = AccidentReport(
        description=description,
        accident_type=accident_type,
        location_address=location_address,
        latitude=latitude,
        longitude=longitude,
        image_path=image_path,
        status="pending",
    )
    db.add(report)
    db.commit()
    db.refresh(report)

    # Auto-trigger AI analysis
    try:
        result = analyze_accident(description, accident_type)
        analysis = AIAnalysis(
            report_id=report.id,
            severity=result.get("severity", "Moderate"),
            confidence=result.get("confidence"),
            risks=result.get("risks", []),
            do_now=result.get("do_now", []),
            avoid=result.get("avoid", []),
            recommended_facility=result.get("recommended_facility"),
            additional_notes=result.get("additional_notes"),
            raw_response=str(result),
        )
        db.add(analysis)
        report.status = "analyzed"
        db.commit()
    except Exception as e:
        print(f"Auto-analysis error: {e}")

    return {"id": report.id, "status": report.status, "message": "Report submitted successfully"}


@app.get("/api/reports")
def get_reports(
    skip: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db),
):
    reports = db.query(AccidentReport).order_by(AccidentReport.created_at.desc()).offset(skip).limit(limit).all()
    return [
        {
            "id": r.id,
            "description": r.description[:100] + "..." if len(r.description) > 100 else r.description,
            "accident_type": r.accident_type,
            "location_address": r.location_address,
            "latitude": r.latitude,
            "longitude": r.longitude,
            "status": r.status,
            "created_at": r.created_at,
        }
        for r in reports
    ]


@app.get("/api/reports/{report_id}")
def get_report(report_id: int, db: Session = Depends(get_db)):
    report = db.query(AccidentReport).filter(AccidentReport.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    return report


# ── AI Analysis ───────────────────────────────────────────────────────────────

@app.post("/api/analysis/{report_id}", response_model=AnalysisResponse)
def trigger_analysis(report_id: int, db: Session = Depends(get_db)):
    report = db.query(AccidentReport).filter(AccidentReport.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")

    result = analyze_accident(report.description, report.accident_type)

    analysis = AIAnalysis(
        report_id=report_id,
        severity=result.get("severity", "Moderate"),
        confidence=result.get("confidence"),
        risks=result.get("risks", []),
        do_now=result.get("do_now", []),
        avoid=result.get("avoid", []),
        recommended_facility=result.get("recommended_facility"),
        additional_notes=result.get("additional_notes"),
        raw_response=str(result),
    )
    db.add(analysis)
    report.status = "analyzed"
    db.commit()
    db.refresh(analysis)
    return analysis


@app.get("/api/analysis/{report_id}", response_model=AnalysisResponse)
def get_analysis(report_id: int, db: Session = Depends(get_db)):
    analysis = (
        db.query(AIAnalysis)
        .filter(AIAnalysis.report_id == report_id)
        .order_by(AIAnalysis.created_at.desc())
        .first()
    )
    if not analysis:
        raise HTTPException(status_code=404, detail="Analysis not found")
    return analysis


@app.post("/api/analysis/quick", response_model=AnalysisResponse)
def quick_analysis(request: QuickAnalysisRequest, db: Session = Depends(get_db)):
    result = analyze_accident(request.description)

    # Store as anonymous report
    report = AccidentReport(
        description=request.description,
        latitude=request.location.get("lat") if request.location else None,
        longitude=request.location.get("lng") if request.location else None,
        status="analyzed",
    )
    db.add(report)
    db.flush()

    analysis = AIAnalysis(
        report_id=report.id,
        severity=result.get("severity", "Moderate"),
        confidence=result.get("confidence"),
        risks=result.get("risks", []),
        do_now=result.get("do_now", []),
        avoid=result.get("avoid", []),
        recommended_facility=result.get("recommended_facility"),
        additional_notes=result.get("additional_notes"),
        raw_response=str(result),
    )
    db.add(analysis)
    db.commit()
    db.refresh(analysis)
    return analysis


# ── Emergency Services ────────────────────────────────────────────────────────

def _haversine(lat1, lng1, lat2, lng2):
    R = 6371
    dlat = math.radians(lat2 - lat1)
    dlng = math.radians(lng2 - lng1)
    a = math.sin(dlat / 2) ** 2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlng / 2) ** 2
    return R * 2 * math.asin(math.sqrt(a))


@app.get("/api/services/nearby")
def get_nearby_services(
    lat: float = Query(...),
    lng: float = Query(...),
    radius: float = Query(10),
    db: Session = Depends(get_db),
):
    services = db.query(EmergencyService).filter(EmergencyService.is_active == True).all()
    nearby = []
    for s in services:
        dist = _haversine(lat, lng, s.latitude, s.longitude)
        if dist <= radius:
            nearby.append({
                "id": s.id,
                "name": s.name,
                "type": s.service_type,
                "address": s.address,
                "phone": s.phone,
                "lat": s.latitude,
                "lng": s.longitude,
                "distance": round(dist, 2),
            })
    nearby.sort(key=lambda x: x["distance"])
    return nearby


# ── Analytics ─────────────────────────────────────────────────────────────────

@app.get("/api/analytics/dashboard")
def dashboard_stats(db: Session = Depends(get_db)):
    total = db.query(AccidentReport).count()
    today = db.query(AccidentReport).filter(
        cast(AccidentReport.created_at, Date) == datetime.utcnow().date()
    ).count()

    severity_counts = {"critical": 0, "high": 0, "moderate": 0, "low": 0}
    analyses = db.query(AIAnalysis.severity, func.count(AIAnalysis.id)).group_by(AIAnalysis.severity).all()
    for sev, count in analyses:
        key = sev.lower() if sev else "moderate"
        if key in severity_counts:
            severity_counts[key] = count

    return {"total": total, "today": today, **severity_counts}


@app.get("/api/analytics/severity")
def severity_distribution(db: Session = Depends(get_db)):
    COLORS = {"Critical": "#DC2626", "High": "#EA580C", "Moderate": "#D97706", "Low": "#16A34A"}
    rows = db.query(AIAnalysis.severity, func.count(AIAnalysis.id)).group_by(AIAnalysis.severity).all()
    return [{"name": sev, "value": count, "color": COLORS.get(sev, "#64748B")} for sev, count in rows]


@app.get("/api/analytics/trends/daily")
def daily_trends(days: int = Query(14), db: Session = Depends(get_db)):
    result = []
    for i in range(days - 1, -1, -1):
        day = datetime.utcnow().date() - timedelta(days=i)
        count = db.query(AccidentReport).filter(cast(AccidentReport.created_at, Date) == day).count()
        critical = (
            db.query(AIAnalysis)
            .join(AccidentReport, AIAnalysis.report_id == AccidentReport.id)
            .filter(cast(AccidentReport.created_at, Date) == day, AIAnalysis.severity == "Critical")
            .count()
        )
        result.append({
            "date": day.strftime("%d %b"),
            "accidents": count,
            "critical": critical,
        })
    return result


@app.get("/api/analytics/trends/monthly")
def monthly_trends(months: int = Query(6), db: Session = Depends(get_db)):
    result = []
    for i in range(months - 1, -1, -1):
        month_start = (datetime.utcnow().replace(day=1) - timedelta(days=i * 30)).replace(day=1)
        month_end = (month_start + timedelta(days=32)).replace(day=1)
        count = db.query(AccidentReport).filter(
            AccidentReport.created_at >= month_start,
            AccidentReport.created_at < month_end,
        ).count()
        result.append({"month": month_start.strftime("%b"), "accidents": count})
    return result


@app.get("/api/analytics/hotspots")
def accident_hotspots(db: Session = Depends(get_db)):
    reports = (
        db.query(AccidentReport)
        .filter(AccidentReport.latitude.isnot(None), AccidentReport.longitude.isnot(None))
        .all()
    )
    return [
        {
            "lat": r.latitude,
            "lng": r.longitude,
            "name": r.location_address or "Accident Location",
            "count": 1,
            "type": "accident",
        }
        for r in reports
    ]


@app.get("/api/analytics/insights")
def ai_insights(db: Session = Depends(get_db)):
    total = db.query(AccidentReport).count()
    today = db.query(AccidentReport).filter(
        cast(AccidentReport.created_at, Date) == datetime.utcnow().date()
    ).count()
    severity_counts = {"critical": 0, "high": 0, "moderate": 0, "low": 0}
    analyses = db.query(AIAnalysis.severity, func.count(AIAnalysis.id)).group_by(AIAnalysis.severity).all()
    for sev, count in analyses:
        key = sev.lower() if sev else "moderate"
        if key in severity_counts:
            severity_counts[key] = count

    stats = {"total": total, "today": today, **severity_counts}
    insights = generate_road_safety_insights(stats)
    return {"insights": insights}
