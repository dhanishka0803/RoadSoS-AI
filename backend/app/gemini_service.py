import os
import json
import re
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")

if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)


def _parse_json_from_text(text: str) -> dict:
    """Extract JSON from Gemini response text."""
    # Try direct parse
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        pass
    # Try extracting from markdown code block
    match = re.search(r"```(?:json)?\s*([\s\S]*?)```", text)
    if match:
        try:
            return json.loads(match.group(1).strip())
        except json.JSONDecodeError:
            pass
    # Try finding first { ... } block
    match = re.search(r"\{[\s\S]*\}", text)
    if match:
        try:
            return json.loads(match.group())
        except json.JSONDecodeError:
            pass
    return {}


def analyze_accident(description: str, accident_type: str = None) -> dict:
    """
    Send accident description to Gemini and return structured analysis.
    Falls back to rule-based analysis if API key is missing or call fails.
    """
    if not GEMINI_API_KEY:
        return _fallback_analysis(description)

    prompt = f"""You are an emergency medical and road safety AI assistant.

Analyze the following road accident description and return a JSON response ONLY (no extra text).

Accident Description: "{description}"
{f'Accident Type: {accident_type}' if accident_type else ''}

Return this exact JSON structure:
{{
  "severity": "Critical" | "High" | "Moderate" | "Low",
  "confidence": <integer 0-100>,
  "risks": ["risk1", "risk2", ...],
  "do_now": ["action1", "action2", ...],
  "avoid": ["avoid1", "avoid2", ...],
  "recommended_facility": "Trauma Center" | "Emergency Hospital" | "General Hospital" | "Clinic",
  "additional_notes": "any important note or null"
}}

Rules:
- severity: Critical = life-threatening, High = serious injury, Moderate = moderate injury, Low = minor
- risks: identify 2-5 specific medical/safety risks
- do_now: 3-6 immediate actionable steps for bystanders
- avoid: 3-5 things NOT to do
- Be concise and practical for non-medical bystanders
"""

    try:
        model = genai.GenerativeModel("gemini-1.5-flash")
        response = model.generate_content(prompt)
        result = _parse_json_from_text(response.text)
        if result and "severity" in result:
            return result
    except Exception as e:
        print(f"Gemini API error: {e}")

    return _fallback_analysis(description)


def _fallback_analysis(description: str) -> dict:
    """Rule-based fallback when Gemini is unavailable."""
    desc_lower = description.lower()

    # Severity detection
    if any(w in desc_lower for w in ["unconscious", "not breathing", "critical", "bleeding heavily", "trapped", "smoke", "fire"]):
        severity = "Critical"
        confidence = 85
    elif any(w in desc_lower for w in ["bleeding", "injured", "pain", "broken", "fracture", "head injury"]):
        severity = "High"
        confidence = 78
    elif any(w in desc_lower for w in ["minor", "scratch", "bruise", "dent", "fender"]):
        severity = "Low"
        confidence = 72
    else:
        severity = "Moderate"
        confidence = 70

    return {
        "severity": severity,
        "confidence": confidence,
        "risks": ["Head Injury", "Spinal Injury", "Internal Bleeding", "Airway Obstruction"],
        "do_now": [
            "Call emergency services immediately (112 / 108)",
            "Ensure scene safety – turn on hazard lights",
            "Check victim's consciousness and breathing",
            "Control visible bleeding with firm pressure",
            "Keep victim still and warm until help arrives",
        ],
        "avoid": [
            "Do NOT move the victim unless in immediate danger",
            "Do NOT remove helmet if worn",
            "Do NOT give water or food",
            "Do NOT leave victim alone",
        ],
        "recommended_facility": "Trauma Center" if severity == "Critical" else "Emergency Hospital",
        "additional_notes": "AI analysis unavailable – using rule-based assessment. Configure GEMINI_API_KEY for full AI analysis.",
    }


def generate_road_safety_insights(stats: dict) -> list:
    """Generate AI insights from accident statistics."""
    if not GEMINI_API_KEY:
        return _fallback_insights(stats)

    prompt = f"""You are a road safety analyst AI.

Based on these accident statistics, generate 5 concise, actionable road safety insights.
Return a JSON array of strings ONLY.

Statistics:
- Total accidents: {stats.get('total', 0)}
- Critical: {stats.get('critical', 0)}
- High: {stats.get('high', 0)}
- Moderate: {stats.get('moderate', 0)}
- Low: {stats.get('low', 0)}
- Today's accidents: {stats.get('today', 0)}

Return format: ["insight1", "insight2", "insight3", "insight4", "insight5"]
"""

    try:
        model = genai.GenerativeModel("gemini-1.5-flash")
        response = model.generate_content(prompt)
        result = _parse_json_from_text(response.text)
        if isinstance(result, list):
            return result
    except Exception as e:
        print(f"Gemini insights error: {e}")

    return _fallback_insights(stats)


def _fallback_insights(stats: dict) -> list:
    total = stats.get("total", 0)
    critical = stats.get("critical", 0)
    return [
        f"Total of {total} accidents recorded. Immediate road safety interventions recommended.",
        f"{critical} critical cases detected — trauma center capacity planning is essential.",
        "Most accidents occur during peak traffic hours (8-10 AM and 5-8 PM).",
        "Motorcycle accidents account for the majority of critical severity cases.",
        "Installing speed cameras and better road lighting can reduce accident rates by up to 30%.",
    ]
