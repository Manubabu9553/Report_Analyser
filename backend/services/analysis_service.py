import re
from typing import Dict, Any, List, Tuple


LAB_PATTERN = re.compile(r"(?P<name>[A-Za-z ]+):\s*(?P<value>[0-9.]+)\s*(?P<unit>[^\s]+)?", re.IGNORECASE)


NORMAL_RANGES = {
    "Hemoglobin": (12.0, 16.0, "g/dl"),
    "WBC": (4000, 11000, "/uL"),
    "Platelets": (150, 450, "x10^3/uL"),
}


def parse_labs(text: str) -> List[Dict[str, Any]]:
    labs: List[Dict[str, Any]] = []
    for match in LAB_PATTERN.finditer(text):
        name = match.group("name").strip().title()
        value = float(match.group("value"))
        unit = (match.group("unit") or "").strip()
        labs.append({"name": name, "value": value, "unit": unit})
    return labs


def interpret_lab(name: str, value: float) -> Tuple[str, str]:
    if name in NORMAL_RANGES:
        low, high, unit = NORMAL_RANGES[name]
        if value < low:
            return "low", f"below normal ({low}-{high} {unit})"
        if value > high:
            return "high", f"above normal ({low}-{high} {unit})"
        return "normal", f"within normal range ({low}-{high} {unit})"
    return "unknown", "no reference range available"


def analyze_text_report(text: str) -> Dict[str, Any]:
    labs = parse_labs(text)
    lab_interpretations = []
    possible_conditions: List[str] = []

    for lab in labs:
        status, explanation = interpret_lab(lab["name"], lab["value"])
        lab_interpretations.append({
            "name": lab["name"],
            "value": lab["value"],
            "unit": lab["unit"],
            "status": status,
            "explanation": explanation,
        })
        if lab["name"] == "Hemoglobin" and status == "low":
            possible_conditions.append("Iron deficiency anemia")

    return {
        "labs": lab_interpretations,
        "possible_conditions": list(sorted(set(possible_conditions))),
    }






