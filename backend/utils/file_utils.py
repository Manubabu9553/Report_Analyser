import os
import uuid
import shutil
from typing import Optional


def save_temp_file(upload_file) -> str:
    suffix = upload_file.filename.split(".")[-1].lower() if upload_file.filename else "bin"
    tmp_dir = os.path.join(os.getcwd(), "_tmp_uploads")
    os.makedirs(tmp_dir, exist_ok=True)
    temp_path = os.path.join(tmp_dir, f"{uuid.uuid4().hex}.{suffix}")
    with open(temp_path, "wb") as f:
        shutil.copyfileobj(upload_file.file, f)
    return temp_path


def remove_file_safely(path: Optional[str]) -> None:
    if not path:
        return
    try:
        if os.path.exists(path):
            os.remove(path)
    except Exception:
        pass


def detect_file_kind(path: str, filename: Optional[str] = None) -> str:
    name = filename or os.path.basename(path)
    ext = os.path.splitext(name)[1].lower()
    if ext in {".pdf"}:
        return "pdf"
    if ext in {".jpg", ".jpeg", ".png", ".bmp", ".tif", ".tiff"}:
        return "image"
    if ext in {".dcm"}:
        return "dicom"
    # Default to image OCR fallback
    return "image"






