import React, { useState } from 'react';

export default function AIHealthModule({ apiBase = 'http://localhost:8000' }) {
  const [file, setFile] = useState(null);
  const [lang, setLang] = useState('en');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('target_language', lang);
      const res = await fetch(`${apiBase}/api/analyze`, { method: 'POST', body: form });
      if (!res.ok) throw new Error('Request failed');
      const json = await res.json();
      setResult(json);
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
      <h3>AI-powered Disease Prediction & Report Interpretation</h3>
      <form onSubmit={onSubmit}>
        <input type="file" accept=".pdf,.jpg,.jpeg,.png,.bmp,.tif,.tiff,.dcm" onChange={(e) => setFile(e.target.files[0])} />
        <select value={lang} onChange={(e) => setLang(e.target.value)} style={{ marginLeft: 8 }}>
          <option value="en">English</option>
          <option value="te">Telugu</option>
        </select>
        <button type="submit" disabled={loading} style={{ marginLeft: 8 }}>
          {loading ? 'Analyzing...' : 'Analyze'}
        </button>
      </form>
      {error && <div style={{ color: 'red', marginTop: 8 }}>{error}</div>}
      {result && (
        <div style={{ marginTop: 16 }}>
          <div>
            <strong>File type:</strong> {result.file_kind}
          </div>
          <div style={{ marginTop: 12 }}>
            <h4>Doctor View</h4>
            <pre style={{ whiteSpace: 'pre-wrap' }}>{result.doctor_view}</pre>
          </div>
          <div style={{ marginTop: 12 }}>
            <h4>Patient View</h4>
            <pre style={{ whiteSpace: 'pre-wrap' }}>{result.patient_view}</pre>
          </div>
          {lang !== 'en' && result.translations && (
            <div style={{ marginTop: 12 }}>
              <h4>Regional Language</h4>
              <div>
                <strong>Doctor View:</strong>
                <pre style={{ whiteSpace: 'pre-wrap' }}>{result.translations.doctor_view}</pre>
              </div>
              <div>
                <strong>Patient View:</strong>
                <pre style={{ whiteSpace: 'pre-wrap' }}>{result.translations.patient_view}</pre>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}






