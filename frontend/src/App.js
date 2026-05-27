import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [resume, setResume] = useState('');
  const [jobDesc, setJobDesc] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('analyze');

  useEffect(() => {
    if (activeTab === 'history') fetchHistory();
  }, [activeTab]);

  const fetchHistory = async () => {
    try {
      const res = await axios.get('/api/history');
      setHistory(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const analyze = async () => {
    if (!resume.trim() || !jobDesc.trim()) {
      setError('Please fill in both fields.');
      return;
    }
    setError('');
    setResult(null);
    setLoading(true);
    try {
      const res = await axios.post('/api/analyze', {
        resume,
        jobDescription: jobDesc
      });
      setResult(res.data);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  const getScoreColor = (score) => {
    if (score >= 75) return '#16a34a';
    if (score >= 50) return '#d97706';
    return '#dc2626';
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🤖 AI Resume Analyzer</h1>
        <p>Paste your resume & job description — get an instant AI-powered match report</p>
      </header>

      <div className="tabs">
        <button
          className={activeTab === 'analyze' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('analyze')}>
          Analyze
        </button>
        <button
          className={activeTab === 'history' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('history')}>
          History
        </button>
      </div>

      {activeTab === 'analyze' && (
        <div className="container">
          <div className="inputs">
            <div className="input-group">
              <label>📄 Your Resume</label>
              <textarea
                rows={10}
                placeholder="Paste your resume text here..."
                value={resume}
                onChange={e => setResume(e.target.value)}
              />
            </div>
            <div className="input-group">
              <label>💼 Job Description</label>
              <textarea
                rows={10}
                placeholder="Paste the job description here..."
                value={jobDesc}
                onChange={e => setJobDesc(e.target.value)}
              />
            </div>
          </div>

          {error && <p className="error">{error}</p>}

          <button className="analyze-btn" onClick={analyze} disabled={loading}>
            {loading ? '⏳ Analyzing...' : '🔍 Analyze Now'}
          </button>

          {result && (
            <div className="result">
              <div className="score-card">
                <h2>Match Score</h2>
                <div className="score" style={{ color: getScoreColor(result.match_score) }}>
                  {result.match_score}<span>/100</span>
                </div>
              </div>

              <div className="result-grid">
                <div className="result-card">
                  <h3>❌ Missing Skills</h3>
                  {result.missing_skills.length === 0
                    ? <p className="good">No missing skills — great match!</p>
                    : <ul>{result.missing_skills.map((s, i) => <li key={i}>{s}</li>)}</ul>
                  }
                </div>

                <div className="result-card">
                  <h3>💡 Suggestions</h3>
                  <ul>{result.suggestions.map((s, i) => <li key={i}>{s}</li>)}</ul>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="container">
          <h2>Past Analyses</h2>
          {history.length === 0
            ? <p>No history yet. Run your first analysis!</p>
            : history.map((item) => (
              <div className="history-card" key={item._id}>
                <div className="history-score" style={{ color: getScoreColor(item.matchScore) }}>
                  {item.matchScore}/100
                </div>
                <div className="history-info">
                  <p><b>Missing Skills:</b> {item.missingSkills.join(', ') || 'None'}</p>
                  <p className="history-date">{new Date(item.createdAt).toLocaleString()}</p>
                </div>
              </div>
            ))
          }
        </div>
      )}
    </div>
  );
}

export default App;
