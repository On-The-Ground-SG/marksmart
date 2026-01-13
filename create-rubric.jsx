// MarkSmart Create Rubric Wizard Wireframe
// Interactive mockup for design review

import React, { useState } from 'react';

const CreateRubric = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    description: '',
    criteria: [
      { id: 1, name: '', description: '', weight: 30 }
    ],
    customInstructions: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const totalWeight = formData.criteria.reduce((sum, c) => sum + (parseInt(c.weight) || 0), 0);

  const addCriterion = () => {
    if (formData.criteria.length < 10) {
      setFormData(prev => ({
        ...prev,
        criteria: [...prev.criteria, { id: Date.now(), name: '', description: '', weight: 0 }]
      }));
    }
  };

  const removeCriterion = (id) => {
    if (formData.criteria.length > 1) {
      setFormData(prev => ({
        ...prev,
        criteria: prev.criteria.filter(c => c.id !== id)
      }));
    }
  };

  const updateCriterion = (id, field, value) => {
    setFormData(prev => ({
      ...prev,
      criteria: prev.criteria.map(c => c.id === id ? { ...c, [field]: value } : c)
    }));
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">✓</span>
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">Rubric Created!</h2>
            <p className="text-slate-500 mb-6">
              Your assignment code is ready to share with students.
            </p>
            
            <div className="bg-slate-50 rounded-xl p-6 mb-6">
              <div className="text-sm text-slate-500 mb-2">Assignment Code</div>
              <div className="text-4xl font-mono font-bold text-blue-600 tracking-widest">
                HST2345
              </div>
            </div>

            <button className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 mb-3">
              📋 Copy Code
            </button>
            <button className="w-full text-slate-600 px-6 py-3 rounded-lg font-medium hover:bg-slate-50 transition-colors">
              Go to Rubric Detail →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <a href="#" className="text-slate-600 hover:text-slate-800">← Cancel</a>
          <h1 className="text-lg font-semibold text-slate-800">Create New Rubric</h1>
        </div>
      </header>

      {/* Progress Steps */}
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-medium ${
                  step >= s ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'
                }`}>
                  {step > s ? '✓' : s}
                </div>
                <span className={`ml-2 text-sm ${step >= s ? 'text-slate-800' : 'text-slate-400'}`}>
                  {s === 1 ? 'Basic Info' : s === 2 ? 'Criteria' : 'Instructions'}
                </span>
                {s < 3 && <div className={`w-16 h-0.5 mx-4 ${step > s ? 'bg-blue-600' : 'bg-slate-200'}`} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form Content */}
      <main className="max-w-2xl mx-auto p-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Rubric Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., History SBQ Assessment"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Subject <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select subject...</option>
                  <option value="history">History</option>
                  <option value="literature">Literature</option>
                  <option value="geography">Geography</option>
                  <option value="social_studies">Social Studies</option>
                  <option value="english">English</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Description <span className="text-slate-400">(optional)</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the assignment..."
                  rows={3}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
                <p className="text-xs text-slate-400 mt-1">This helps students understand the assignment</p>
              </div>
            </div>
          )}

          {/* Step 2: Criteria */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-slate-600">Add the criteria you'll use to assess student work.</p>
                <div className={`text-sm font-medium ${totalWeight === 100 ? 'text-green-600' : 'text-amber-600'}`}>
                  Total: {totalWeight}% / 100%
                </div>
              </div>

              {formData.criteria.map((criterion, idx) => (
                <div key={criterion.id} className="border border-slate-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-slate-500">Criterion {idx + 1}</span>
                    {formData.criteria.length > 1 && (
                      <button 
                        onClick={() => removeCriterion(criterion.id)}
                        className="text-slate-400 hover:text-red-500 transition-colors"
                      >
                        🗑
                      </button>
                    )}
                  </div>
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={criterion.name}
                      onChange={(e) => updateCriterion(criterion.id, 'name', e.target.value)}
                      placeholder="e.g., Source Analysis"
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                    <textarea
                      value={criterion.description}
                      onChange={(e) => updateCriterion(criterion.id, 'description', e.target.value)}
                      placeholder="What does this criterion assess?"
                      rows={2}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                    />
                    <div className="flex items-center gap-2">
                      <label className="text-sm text-slate-600">Weight:</label>
                      <input
                        type="number"
                        value={criterion.weight}
                        onChange={(e) => updateCriterion(criterion.id, 'weight', parseInt(e.target.value) || 0)}
                        className="w-20 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-center"
                        min="1"
                        max="100"
                      />
                      <span className="text-sm text-slate-500">%</span>
                    </div>
                  </div>
                </div>
              ))}

              <button
                onClick={addCriterion}
                disabled={formData.criteria.length >= 10}
                className="w-full py-2 border-2 border-dashed border-slate-200 rounded-lg text-slate-500 hover:border-blue-300 hover:text-blue-500 transition-colors disabled:opacity-50"
              >
                + Add Another Criterion
              </button>

              {totalWeight !== 100 && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                  <p className="text-sm text-amber-700">
                    ⚠ Weights must total 100% (currently {totalWeight}%)
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Custom Instructions */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Custom Instructions <span className="text-slate-400">(optional but recommended)</span>
                </label>
                <textarea
                  value={formData.customInstructions}
                  onChange={(e) => setFormData({ ...formData, customInstructions: e.target.value })}
                  placeholder="Add special instructions for the AI marker...

e.g., 'Pay special attention to whether students identify source bias. This is a common weakness in this class.'

'Students should cite at least 3 specific examples from the time period.'"
                  rows={6}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>The more detail you provide, the better the feedback</span>
                  <span>{formData.customInstructions.length} / 500</span>
                </div>
              </div>

              {/* Summary Preview */}
              <div className="bg-slate-50 rounded-lg p-4">
                <h3 className="text-sm font-medium text-slate-700 mb-3">Rubric Summary</h3>
                <div className="space-y-2 text-sm">
                  <div><span className="text-slate-500">Name:</span> {formData.name || '—'}</div>
                  <div><span className="text-slate-500">Subject:</span> {formData.subject || '—'}</div>
                  <div><span className="text-slate-500">Criteria:</span> {formData.criteria.length}</div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-slate-100">
            <button
              onClick={() => step > 1 && setStep(step - 1)}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                step > 1 
                  ? 'text-slate-600 hover:bg-slate-100' 
                  : 'text-slate-300 cursor-not-allowed'
              }`}
              disabled={step === 1}
            >
              ← Back
            </button>
            
            {step < 3 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={
                  (step === 1 && (!formData.name || !formData.subject)) ||
                  (step === 2 && (totalWeight !== 100 || formData.criteria.some(c => !c.name)))
                }
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed"
              >
                Next →
              </button>
            ) : (
              <button
                onClick={() => setShowSuccess(true)}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Save & Generate Code
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CreateRubric;
