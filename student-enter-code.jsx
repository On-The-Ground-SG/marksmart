// MarkSmart Student Enter Code Wireframe
// Interactive mockup for design review

import React, { useState } from 'react';

const StudentEnterCode = () => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showAssignment, setShowAssignment] = useState(false);

  const handleSubmit = () => {
    if (code.length !== 6) {
      setError('Please enter a 6-character code');
      return;
    }
    
    setLoading(true);
    setError('');
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      if (code.toUpperCase() === 'HST234') {
        setError('Code not found. Check with your teacher.');
      } else {
        setShowAssignment(true);
      }
    }, 1000);
  };

  if (showAssignment) {
    return <UploadScreen code={code} onBack={() => setShowAssignment(false)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600">MarkSmart</h1>
          <nav className="flex items-center gap-6">
            <a href="#" className="text-slate-600 hover:text-slate-800 text-sm font-medium">My Submissions</a>
            <a href="#" className="text-slate-600 hover:text-slate-800 text-sm font-medium">Settings</a>
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-medium text-sm">M</div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-8">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Submit Your Essay</h2>
            <p className="text-slate-500">Enter your teacher's assignment code to upload your work for feedback.</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-8">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Assignment Code
            </label>
            <input
              type="text"
              value={code}
              onChange={(e) => {
                setCode(e.target.value.toUpperCase().slice(0, 6));
                setError('');
              }}
              placeholder="e.g., HST2345"
              className={`w-full text-center text-2xl font-mono tracking-widest px-4 py-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                error ? 'border-red-300 bg-red-50' : 'border-slate-200'
              }`}
              maxLength={6}
            />
            <p className="text-xs text-slate-400 mt-2 text-center">
              6-character code from your teacher
            </p>
            
            {error && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={code.length !== 6 || loading}
              className="w-full mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Checking...
                </>
              ) : (
                'Continue →'
              )}
            </button>
          </div>

          <div className="mt-8 text-center">
            <div className="text-slate-400 text-sm mb-2">───────── or ─────────</div>
            <p className="text-slate-500 text-sm">
              Already submitted?{' '}
              <a href="#" className="text-blue-600 hover:underline">View your submissions</a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

// Upload Screen Component
const UploadScreen = ({ code, onBack }) => {
  const [file, setFile] = useState(null);
  const [name, setName] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && (droppedFile.type === 'application/pdf' || droppedFile.name.endsWith('.docx'))) {
      setFile(droppedFile);
    }
  };

  const handleSubmit = () => {
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      setSubmitted(true);
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8">
        <div className="max-w-md w-full text-center">
          <div className="bg-white rounded-xl border border-slate-200 p-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">✓</span>
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">Essay Submitted!</h2>
            <p className="text-slate-500 mb-6">
              Your essay is being analyzed. You'll receive an email when feedback is ready.
            </p>
            <div className="bg-slate-50 rounded-lg p-4 text-left mb-6">
              <div className="text-xs text-slate-500 mb-1">Assignment</div>
              <div className="font-medium text-slate-800">History SBQ Assessment</div>
              <div className="text-xs text-slate-500 mt-3 mb-1">Status</div>
              <div className="flex items-center gap-2">
                <span className="bg-amber-100 text-amber-800 text-xs font-medium px-2 py-0.5 rounded-full">Processing...</span>
              </div>
            </div>
            <button className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              View Submission Status
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <button onClick={onBack} className="text-slate-600 hover:text-slate-800">← Back</button>
          <h1 className="text-lg font-semibold text-slate-800">Upload Essay</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-8">
        <div className="max-w-lg w-full">
          {/* Assignment Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <span className="text-xl">📋</span>
              <div>
                <div className="font-semibold text-slate-800">History SBQ Assessment</div>
                <div className="text-sm text-slate-600 mt-0.5">Subject: History • Code: {code}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            {/* Name Field */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Your Name (optional)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Marcus Wong"
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-slate-400 mt-1">Helps your teacher identify your submission</p>
            </div>

            {/* File Upload */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Upload Your Essay
              </label>
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                  dragOver ? 'border-blue-400 bg-blue-50' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                {file ? (
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-2xl">📄</span>
                    <div className="text-left">
                      <div className="font-medium text-slate-800">{file.name}</div>
                      <div className="text-sm text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</div>
                    </div>
                    <button 
                      onClick={() => setFile(null)}
                      className="ml-4 text-slate-400 hover:text-red-500"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <>
                    <span className="text-4xl mb-3 block">📤</span>
                    <p className="text-slate-600 mb-1">Drag and drop your file here</p>
                    <p className="text-slate-400 text-sm">or click to browse</p>
                    <p className="text-xs text-slate-400 mt-3">PDF or Word document, max 10MB</p>
                  </>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={!file || uploading}
              className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {uploading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Uploading...
                </>
              ) : (
                'Submit Essay'
              )}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentEnterCode;
