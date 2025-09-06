import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaLanguage, FaSearch } from 'react-icons/fa';
import ResultsDisplay from '../components/ResultsDisplay';
import FileUploader from '../components/FileUploader';
import apiService from '../services/api';
import config from '../config';
import './AnalyzePage.css';

const AnalyzePage = () => {
  const [file, setFile] = useState(null);
  const [language, setLanguage] = useState('en');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [languages, setLanguages] = useState([
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'zh', name: 'Chinese' }
  ]);
  
  // Fetch supported languages on component mount
  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        const supportedLanguages = await apiService.getSupportedLanguages();
        if (supportedLanguages && supportedLanguages.length > 0) {
          setLanguages(supportedLanguages);
        }
      } catch (err) {
        console.error('Error fetching languages:', err);
        // Keep using default languages if API fails
      }
    };
    
    fetchLanguages();
  }, []);

  const handleFileSelect = (selectedFile) => {
    setFile(selectedFile);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a file to analyze');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      // Call API service to analyze the file
      const analysisResult = await apiService.analyzeFile(file, language);
      setResult(analysisResult);
    } catch (err) {
      console.error('Error analyzing file:', err);
      setError(err.message || 'An error occurred during analysis');
      
      // If API is not available, use mock data for demonstration
      if (!process.env.REACT_APP_USE_REAL_API) {
        // Mock result data for demonstration
        const mockResult = {
          file_kind: 'Lab Report',
          doctor_view: 'Patient shows elevated white blood cell count (12.5 K/uL) indicating possible infection. Glucose levels slightly elevated at 110 mg/dL. Consider follow-up testing and potential antibiotic treatment based on clinical presentation.',
          patient_view: 'Your lab results show your white blood cell count is higher than normal, which might mean your body is fighting an infection. Your blood sugar is also slightly higher than the normal range. Your doctor may recommend additional tests or treatment.',
          translations: language !== 'en' ? {
            doctor_view: 'Translated doctor view would appear here',
            patient_view: 'Translated patient view would appear here'
          } : null,
          analysis: {
            labs: [
              { name: 'WBC', value: '12.5', unit: 'K/uL', status: 'high', explanation: 'Normal range (4.5-11.0 K/uL)' },
              { name: 'RBC', value: '4.8', unit: 'M/uL', status: 'normal', explanation: 'Normal range (4.5-5.5 M/uL)' },
              { name: 'Hemoglobin', value: '14.2', unit: 'g/dL', status: 'normal', explanation: 'Normal range (13.5-17.5 g/dL)' },
              { name: 'Glucose', value: '110', unit: 'mg/dL', status: 'high', explanation: 'Normal range (70-99 mg/dL)' },
              { name: 'Sodium', value: '138', unit: 'mmol/L', status: 'normal', explanation: 'Normal range (135-145 mmol/L)' },
              { name: 'Potassium', value: '3.4', unit: 'mmol/L', status: 'low', explanation: 'Normal range (3.5-5.0 mmol/L)' },
            ]
          }
        };
        
        setResult(mockResult);
        setError(null); // Clear error when using mock data
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="analyze-page">
      <div className="container">
        <motion.div
          className="page-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1>Analyze Medical Reports</h1>
          <p>Upload your medical reports for AI-powered analysis and interpretation</p>
        </motion.div>

        <div className="analyze-content">
          <motion.div
            className="upload-section"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="card upload-card">
              <h2>Upload File</h2>
              <FileUploader 
                onFileSelect={handleFileSelect} 
                selectedFile={file} 
                error={error} 
              />

              <div className="language-selector">
                <label htmlFor="language">
                  <FaLanguage />
                  Select Language
                </label>
                <select 
                  id="language" 
                  value={language} 
                  onChange={(e) => setLanguage(e.target.value)}
                  className="language-select"
                >
                  {languages.map(lang => (
                    <option key={lang.code} value={lang.code}>
                      {lang.name}
                    </option>
                  ))}
                </select>
              </div>

              <button 
                onClick={handleSubmit} 
                disabled={loading || !file} 
                className="btn btn-primary analyze-btn"
              >
                {loading ? (
                  <>
                    <FaSpinner className="spinner" />
                    Analyzing...
                  </>
                ) : 'Analyze Report'}
              </button>

              {/* Error is now handled by the FileUploader component */}
            </div>
          </motion.div>

          {result && (
            <motion.div
              className="results-section"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ResultsDisplay result={result} language={language} />
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnalyzePage;