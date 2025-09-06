from typing import Dict, Any, Tuple, List


def generate_doctor_and_patient_views(analysis: Dict[str, Any]) -> Tuple[str, str]:
    labs: List[Dict[str, Any]] = analysis.get("labs", [])
    conditions: List[str] = analysis.get("possible_conditions", [])
    imaging = analysis.get("imaging")

    # Doctor view
    doctor_lines: List[str] = []
    if labs:
        doctor_lines.append("Laboratory Findings:")
        for lab in labs:
            doctor_lines.append(
                f"- {lab['name']}: {lab['value']} {lab.get('unit', '')} — {lab['status']} ({lab['explanation']})"
            )
    if imaging:
        doctor_lines.append("Imaging Findings:")
        doctor_lines.append(f"- Model: {imaging.get('model')}")
        if imaging.get("metadata"):
            doctor_lines.append(f"- Metadata: {imaging['metadata']}")
        if imaging.get("findings"):
            for f in imaging["findings"]:
                doctor_lines.append(f"- {f}")
    if conditions:
        doctor_lines.append("Differentials/Considerations: " + ", ".join(conditions))

    doctor_view = "\n".join(doctor_lines) if doctor_lines else "No significant findings parsed."

    # Patient view
    patient_lines: List[str] = []
    if labs:
        for lab in labs:
            if lab["status"] == "low":
                patient_lines.append(
                    f"Your {lab['name']} is low ({lab['value']} {lab.get('unit','')})."
                )
            elif lab["status"] == "high":
                patient_lines.append(
                    f"Your {lab['name']} is high ({lab['value']} {lab.get('unit','')})."
                )
            elif lab["status"] == "normal":
                patient_lines.append(
                    f"Your {lab['name']} is within the normal range."
                )
    if conditions:
        patient_lines.append(
            "These findings may suggest: " + ", ".join(conditions) + "."
        )
        patient_lines.append(
            "Consider consulting a doctor for guidance on next steps."
        )

    patient_view = (
        " ".join(patient_lines)
        if patient_lines
        else "No major issues detected from the provided report."
    )

    return doctor_view, patient_view






