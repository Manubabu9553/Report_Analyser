# AI-powered Disease Prediction & Report Interpretation Module

## Overview
This module provides a comprehensive solution for medical document analysis with a FastAPI backend and a modern React frontend. It supports file upload (PDF/images/DICOM), performs OCR, basic lab parsing, imaging analysis, and generates both technical (doctor) and simplified (patient) summaries with optional language translation.

## Quick Start

### Backend Setup
- Python 3.10+
- Install Tesseract OCR (for Windows: https://github.com/UB-Mannheim/tesseract/wiki)
- Install dependencies: `pip install -r ai_health_module/requirements.txt`
- Run the server: `uvicorn ai_health_module.backend.app:app --reload --port 8000`

**Optional translation:**
- Set `USE_MARIANMT=1` to enable MarianMT models (downloads on first run)

### Frontend Setup

#### Option 1: Standalone Frontend
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Create a `.env` file with configuration:
   ```
   REACT_APP_API_URL=http://localhost:8000/api
   REACT_APP_USE_MOCK_DATA=false
   ```
4. Start the development server: `npm start`
5. Open your browser and navigate to `http://localhost:3000`

#### Option 2: Import as Component
Import the component into your existing React app and set apiBase if needed:

```jsx
import AIHealthModule from './ai_health_module/frontend/AIHealthModule';

function Page() {
  return <AIHealthModule apiBase={process.env.REACT_APP_API_BASE || 'http://localhost:8000'} />;
}
```

## API Endpoints

- `GET /api/health` - Check system status
- `GET /api/languages` - Get supported languages
- `POST /api/analyze` - Analyze medical documents
  - **Form fields:**
    - `file`: PDF/Image/DICOM file
    - `target_language`: Language code (e.g., 'en', 'te', 'es')
  - **Returns:** JSON with analysis results including:
    - Lab results with values, ranges, and status
    - Doctor and patient summaries
    - Translated content when requested

## Features

- **Multiple File Format Support**: Process PDFs, images, scanned documents, and DICOM files
- **Intelligent Analysis**: Extract and analyze medical data with AI
- **Dual Summaries**: Generate both technical (doctor) and simplified (patient) views
- **Language Support**: Translate results into multiple languages
- **Modern UI**: Responsive design with intuitive file upload and result display

## Project Structure

```
ai_health_module/
├── backend/               # FastAPI backend
│   ├── app.py            # Main application entry point
│   ├── services/         # Backend services (OCR, analysis, etc.)
│   └── utils/            # Utility functions
├── frontend/             # React frontend
│   ├── components/       # Reusable UI components
│   │   ├── FileUploader.js  # Drag-and-drop file upload component
│   │   └── ResultsDisplay.js # Lab results visualization component
│   ├── pages/            # Page components
│   │   ├── AnalyzePage.js   # Main analysis page
│   │   ├── HomePage.js      # Landing page
│   │   └── AboutPage.js     # Information page
│   ├── services/         # API and data services
│   │   ├── api.js          # API service with axios
│   │   └── mockData.js     # Mock data for testing
│   ├── config.js         # Application configuration
│   ├── App.js            # Main application component
│   └── index.js          # Entry point
└── requirements.txt      # Python dependencies
```

## Development Notes

- **Mock Data Mode**: Set `REACT_APP_USE_MOCK_DATA=true` for frontend testing without backend
- **Imaging Analysis**: Currently uses a simplified implementation; integrate CheXNet/MONAI as needed
- **Lab Parsing**: Uses regex with example ranges; extend `NORMAL_RANGES` in backend code as needed
- **OCR Dependency**: If Tesseract is not installed, OCR returns None and outputs will be limited
- **Translation**: MarianMT models are used for translation and downloaded on first use





