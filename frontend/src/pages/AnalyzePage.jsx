import React, { useState, useEffect } from 'react';
import api from '../services/api';

const AnalyzePage = () => {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [backendAvailable, setBackendAvailable] = useState(false);
  
  // Check if backend is available on component mount
  useEffect(() => {
    const checkBackendStatus = async () => {
      try {
        await api.checkHealth();
        setBackendAvailable(true);
      } catch (err) {
        console.warn('Backend not available, using mock data');
        setBackendAvailable(false);
      }
    };
    
    checkBackendStatus();
  }, []);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setError(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      setFile(droppedFile);
      setError(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file) {
      setError('Please select a file to analyze');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    
    try {
      let analysisResult;
      
      if (backendAvailable) {
        // Call actual backend API
        analysisResult = await api.analyzeFile(file);
      } else {
        // Use mock data if backend is not available
        analysisResult = api.mockAnalyze(file.type);
      }
      
      // Process the API response
      const healthScore = calculateHealthScore(analysisResult);
      const recommendations = extractRecommendations(analysisResult);
      const riskFactors = extractRiskFactors(analysisResult);
      
      setResults({
        rawData: analysisResult,
        healthScore,
        recommendations,
        riskFactors,
        doctorView: analysisResult.doctor_view,
        patientView: analysisResult.patient_view
      });
    } catch (err) {
      console.error('Analysis failed:', err);
      setError('Failed to analyze the file. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };
  
  const resetAnalysis = () => {
    setFile(null);
    setResults(null);
  };

  return (
    <div className="container mx-auto px-4 py-8 fade-in">
      <h1 className="text-3xl font-bold text-center mb-8">Health Data Analysis</h1>
      
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6 mb-8">
        <form onSubmit={handleSubmit}>
          <div 
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-4"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            {file ? (
              <div className="text-green-600">
                <p className="font-medium">File selected:</p>
                <p>{file.name}</p>
              </div>
            ) : (
              <div>
                <p className="text-gray-500 mb-2">Drag and drop your health data file here, or</p>
                <label className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg cursor-pointer">
                  Browse Files
                  <input 
                    type="file" 
                    className="hidden" 
                    onChange={handleFileChange} 
                    accept=".pdf,.jpg,.jpeg,.png,.dcm,.txt"
                  />
                </label>
              </div>
            )}
          </div>
          
          {error && <p className="text-red-500 text-center mb-4">{error}</p>}
          
          <div className="text-center">
            <button 
              type="submit" 
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg disabled:opacity-50"
              disabled={isAnalyzing}
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze Data'}
            </button>
          </div>
        </form>
      </div>
      
      {isAnalyzing && (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600 mb-4"></div>
          <p className="text-xl">Analyzing your health data...</p>
        </div>
      )}
      
      {results && (
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6 slide-in">
          <h2 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent bg-clip-text">Analysis Results</h2>
          
          <div className="mb-6 text-center">
            <div className="inline-block rounded-full h-32 w-32 flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100 mb-2 shadow-lg">
              <span className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent bg-clip-text">{results.healthScore}</span>
            </div>
            <p className="text-lg font-medium">Your Health Score</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 mb-4">
            <div className="bg-gradient-to-br from-white to-indigo-50 p-4 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent bg-clip-text">Recommendations</h3>
              <ul className="list-disc list-inside space-y-2">
                {results.recommendations.map((rec, index) => (
                  <li key={index} className="text-gray-700">{rec}</li>
                ))}
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-white to-indigo-50 p-4 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent bg-clip-text">Risk Factors</h3>
              <div className="space-y-3">
                {results.riskFactors.map((risk, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">{risk.name}</span>
                    <div className="flex items-center">
                      <span className="text-gray-500 mr-2">{risk.value}</span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        risk.level === 'Low' ? 'bg-green-100 text-green-800' :
                        risk.level === 'Moderate' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {risk.level}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Medical Report Views */}
          <div className="mt-8 border-t pt-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-white to-blue-50 p-4 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">Doctor's View</h3>
                <pre className="whitespace-pre-wrap text-sm text-gray-700 bg-white p-3 rounded border">
                  {results.doctorView || 'No doctor view available'}
                </pre>
              </div>
              
              <div className="bg-gradient-to-br from-white to-purple-50 p-4 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-3 bg-gradient-to-r from-purple-600 to-pink-600 text-transparent bg-clip-text">Patient's View</h3>
                <div className="bg-white p-3 rounded border text-gray-700">
                  {results.patientView ? (
                    results.patientView.split('\n').map((line, i) => (
                      <p key={i} className="mb-2">{line}</p>
                    ))
                  ) : 'No patient view available'}
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <button 
              onClick={() => {
                setResults(null);
                setFile(null);
              }}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-2 px-6 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:-translate-y-1"
            >
              Analyze Another File
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Add some animations and transitions for visual appeal
const fadeIn = {
  animation: 'fadeIn 0.5s ease-in'
};

const slideIn = {
  animation: 'slideIn 0.7s ease-out'
};

// Add global styles for animations
const styles = `
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  
  @keyframes slideIn {
    from { transform: translateY(20px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
`;

// Helper functions to process API response
const calculateHealthScore = (data) => {
  // Default score if we can't calculate
  if (!data || !data.analysis) return 75;
  
  const labs = data.analysis.labs || [];
  const conditions = data.analysis.possible_conditions || [];
  
  // Start with a perfect score and deduct based on abnormalities
  let score = 100;
  
  // Deduct for abnormal labs
  labs.forEach(lab => {
    if (lab.status === 'high' || lab.status === 'low') {
      score -= 5; // Deduct 5 points for each abnormal lab
    }
  });
  
  // Deduct for possible conditions
  score -= conditions.length * 7; // Deduct 7 points for each condition
  
  // Ensure score stays within 0-100 range
  return Math.max(0, Math.min(100, score));
};

const extractRecommendations = (data) => {
  // Default recommendations
  const defaultRecs = [
    'Schedule a follow-up with your healthcare provider',
    'Maintain a balanced diet and regular exercise',
    'Ensure adequate hydration and rest'
  ];
  
  if (!data || !data.analysis) return defaultRecs;
  
  const labs = data.analysis.labs || [];
  const conditions = data.analysis.possible_conditions || [];
  const recommendations = [];
  
  // Add recommendations based on lab results
  labs.forEach(lab => {
    if (lab.status === 'low' && lab.name === 'Hemoglobin') {
      recommendations.push('Consider iron supplements after consulting with your doctor');
    }
    // Add more lab-specific recommendations as needed
  });
  
  // Add condition-specific recommendations
  if (conditions.includes('Mild Anemia') || conditions.includes('Iron Deficiency')) {
    recommendations.push('Include iron-rich foods in your diet (leafy greens, red meat, beans)');
  }
  
  // Add general recommendations if we don't have enough specific ones
  if (recommendations.length < 3) {
    return [...recommendations, ...defaultRecs.slice(0, 3 - recommendations.length)];
  }
  
  return recommendations;
};

const extractRiskFactors = (data) => {
  // Default risk factors
  const defaultRisks = [
    { name: 'General Health', level: 'Low', value: 'Normal' },
    { name: 'Nutrition', level: 'Low', value: 'Adequate' },
    { name: 'Lifestyle', level: 'Low', value: 'Active' }
  ];
  
  if (!data || !data.analysis) return defaultRisks;
  
  const labs = data.analysis.labs || [];
  const conditions = data.analysis.possible_conditions || [];
  const riskFactors = [];
  
  // Add risk factors based on lab results
  labs.forEach(lab => {
    let level = 'Low';
    if (lab.status === 'high') level = 'Moderate';
    if (lab.status === 'low') level = 'Moderate';
    
    if (lab.status !== 'normal') {
      riskFactors.push({
        name: lab.name,
        level: level,
        value: `${lab.value} ${lab.unit || ''}`
      });
    }
  });
  
  // Add condition-specific risk factors
  conditions.forEach(condition => {
    riskFactors.push({
      name: condition,
      level: 'Moderate',
      value: 'Present'
    });
  });
  
  // Add general risk factors if we don't have enough specific ones
  if (riskFactors.length < 3) {
    return [...riskFactors, ...defaultRisks.slice(0, 3 - riskFactors.length)];
  }
  
  return riskFactors.slice(0, 5); // Limit to 5 risk factors
};

// CSS styles
const styles = `
  .fade-in {
    animation: fadeIn 0.5s ease-in;
  }
  
  .slide-in {
    animation: slideIn 0.7s ease-out;
  }
`;

export default AnalyzePage;