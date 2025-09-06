from typing import Optional
from PIL import Image
import io
import subprocess

try:
    import pytesseract  # type: ignore
except Exception:
    pytesseract = None  # type: ignore

try:
    from pdf2image import convert_from_path  # type: ignore
except Exception:
    convert_from_path = None  # type: ignore


def _tesseract_available() -> bool:
    if pytesseract is None:
        return False
    try:
        subprocess.run(["tesseract", "--version"], capture_output=True, check=True)
        return True
    except Exception:
        return False


def extract_text_from_file(path: str, file_kind: str) -> Optional[str]:
    if not _tesseract_available():
        return None

    if file_kind == "image":
        image = Image.open(path)
        return pytesseract.image_to_string(image)  # type: ignore

    if file_kind in {"pdf", "scanned_pdf"}:
        if convert_from_path is None:
            return None
        images = convert_from_path(path)
        text_chunks = []
        for img in images:
            text_chunks.append(pytesseract.image_to_string(img))  # type: ignore
        return "\n".join(text_chunks)

    # Fallback: attempt to read as binary -> image
    try:
        with open(path, "rb") as f:
            data = f.read()
        image = Image.open(io.BytesIO(data))
        return pytesseract.image_to_string(image)  # type: ignore
    except Exception:
        return None






