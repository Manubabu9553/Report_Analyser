from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from typing import Optional, Dict, Any
import uvicorn
import os

from .services.ocr_service import extract_text_from_file
from .services.imaging_service import analyze_medical_image
from .services.analysis_service import analyze_text_report
from .services.summarization_service import generate_doctor_and_patient_views
from .services.translation_service import translate_text
from .utils.file_utils import detect_file_kind, save_temp_file, remove_file_safely


def create_app() -> FastAPI:
    app = FastAPI(title="AI-powered Disease Prediction & Report Interpretation",
                  version="0.1.0")

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.get("/api/health")
    async def health() -> Dict[str, Any]:
        return {"status": "ok", "module": "ai_health_module", "version": "0.1.0"}

    @app.post("/api/analyze")
    async def analyze(
        file: UploadFile = File(...),
        target_language: Optional[str] = Form("en"),
    ) -> JSONResponse:
        temp_path = await save_temp_file(file)
        try:
            file_kind = detect_file_kind(temp_path, filename=file.filename)

            extracted_text: Optional[str] = None
            imaging_findings: Optional[Dict[str, Any]] = None

            if file_kind in {"pdf", "image", "scanned_pdf"}:
                extracted_text = extract_text_from_file(temp_path, file_kind=file_kind)
            elif file_kind in {"dicom", "medical_image"}:
                imaging_findings = analyze_medical_image(temp_path)
            else:
                extracted_text = extract_text_from_file(temp_path, file_kind=file_kind)

            analysis: Dict[str, Any] = {}
            if extracted_text:
                analysis = analyze_text_report(extracted_text)
            if imaging_findings:
                # Merge imaging outputs under a dedicated key
                analysis["imaging"] = imaging_findings

            doctor_view, patient_view = generate_doctor_and_patient_views(analysis)

            # Translation (optional)
            translations: Dict[str, str] = {}
            target_language = (target_language or "en").lower()
            if target_language != "en":
                translations["doctor_view"] = translate_text(doctor_view, source_lang="en", target_lang=target_language)
                translations["patient_view"] = translate_text(patient_view, source_lang="en", target_lang=target_language)

            response = {
                "file_kind": file_kind,
                "analysis": analysis,
                "doctor_view": doctor_view,
                "patient_view": patient_view,
                "translations": translations,
            }
            return JSONResponse(content=response)
        finally:
            remove_file_safely(temp_path)

    return app


app = create_app()


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8000"))
    uvicorn.run("ai_health_module.backend.app:app", host="0.0.0.0", port=port, reload=True)





