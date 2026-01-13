// MarkSmart Student Feedback Report Wireframe
// Interactive mockup for design review

import React, { useState } from 'react';

const FeedbackReport = () => {
  const [expandedSections, setExpandedSections] = useState({
    rubric: true,
    detailed: false,
    essay: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const criteria = [
    { name: 'Source Analysis', score: 7, max: 10, explanation: 'You correctly identified the author\'s purpose and context. However, you didn\'t fully consider how the historical period might have influenced the author\'s perspective on colonial trade policies.' },
    { name: 'Historical Knowledge', score: 8, max: 10, explanation: 'Good understanding of trade route dynamics and their economic impact. Minor error in dating the Portuguese arrival in Malacca (1511, not 1509).' },
    { name: 'Argument Structure', score: 7, max: 10, explanation: 'Clear thesis statement and logical flow. Your conclusion could be stronger - it summarizes but doesn\'t extend your argument.' },
    { name: 'Writing Quality', score: 8, max: 10, explanation: 'Well-written with appropriate academic tone. A few minor grammatical issues don\'t detract from clarity.' }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a href="#" className="text-slate-600 hover:text-slate-800">← Back</a>
            <div>
              <h1 className="font-semibold text-slate-800">Your Feedback</h1>
              <p className="text-sm text-slate-500">History SBQ Assessment</p>
            </div>
          </div>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
            📥 Download PDF
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-6 space-y-6">
        
        {/* Overall Assessment Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Overall Assessment</h2>
          
          <div className="flex gap-6 mb-6">
            {/* Grade Badge */}
            <div className="flex-shrink-0">
              <div className="w-24 h-24 bg-blue-50 rounded-xl flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-blue-600">B+</span>
                <span className="text-sm text-slate-500">78%</span>
              </div>
            </div>
            
            {/* Summary */}
            <div className="flex-1">
              <p className="text-slate-700 leading-relaxed">
                Strong analysis with room for improvement in evidence citation and source evaluation. 
                Your essay demonstrates good understanding of the historical context, but could benefit 
                from deeper engagement with source reliability and more explicit connections to your thesis.
              </p>
            </div>
          </div>

          {/* Strengths & Improvements */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 rounded-lg p-4">
              <h3 className="font-medium text-green-800 mb-2 flex items-center gap-2">
                ✓ Key Strengths
              </h3>
              <ul className="space-y-1 text-sm text-green-700">
                <li>• Clear thesis statement in introduction</li>
                <li>• Good paragraph structure throughout</li>
                <li>• Accurate use of historical facts</li>
              </ul>
            </div>
            <div className="bg-amber-50 rounded-lg p-4">
              <h3 className="font-medium text-amber-800 mb-2 flex items-center gap-2">
                ⚠ Areas for Improvement
              </h3>
              <ul className="space-y-1 text-sm text-amber-700">
                <li>• Include more direct source quotations</li>
                <li>• Deeper contextualization of sources</li>
                <li>• Strengthen conclusion with new insight</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Rubric Breakdown */}
        <div className="bg-white rounded-xl border border-slate-200">
          <button 
            onClick={() => toggleSection('rubric')}
            className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
          >
            <h2 className="text-lg font-semibold text-slate-800">Rubric Breakdown</h2>
            <span className="text-slate-400">{expandedSections.rubric ? '▼' : '▶'}</span>
          </button>
          
          {expandedSections.rubric && (
            <div className="p-4 pt-0 space-y-4">
              {criteria.map((criterion, idx) => (
                <div key={idx} className="border border-slate-100 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-slate-800">{criterion.name}</span>
                    <span className="text-slate-600">{criterion.score}/{criterion.max} <span className="text-slate-400">({criterion.score * 10}%)</span></span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 mb-3">
                    <div 
                      className={`h-2 rounded-full ${criterion.score >= 8 ? 'bg-green-500' : criterion.score >= 6 ? 'bg-blue-500' : 'bg-amber-500'}`}
                      style={{ width: `${criterion.score * 10}%` }}
                    />
                  </div>
                  <p className="text-sm text-slate-600">{criterion.explanation}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Detailed Feedback */}
        <div className="bg-white rounded-xl border border-slate-200">
          <button 
            onClick={() => toggleSection('detailed')}
            className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
          >
            <h2 className="text-lg font-semibold text-slate-800">Detailed Feedback</h2>
            <span className="text-slate-400">{expandedSections.detailed ? '▼' : '▶'}</span>
          </button>
          
          {expandedSections.detailed && (
            <div className="p-4 pt-0 space-y-4">
              {/* Paragraph 1 */}
              <div className="border-l-4 border-blue-200 pl-4">
                <div className="text-sm font-medium text-slate-500 mb-1">Paragraph 1 (Introduction)</div>
                <p className="text-slate-700 mb-2">
                  Strong opening that clearly establishes your thesis. The historical context is well-set.
                </p>
                <div className="bg-blue-50 rounded p-3 text-sm">
                  <span className="font-medium text-blue-700">💡 Suggestion:</span>
                  <span className="text-blue-600"> Consider adding a brief roadmap of your argument structure to guide the reader.</span>
                </div>
              </div>

              {/* Paragraph 2 */}
              <div className="border-l-4 border-amber-200 pl-4">
                <div className="text-sm font-medium text-slate-500 mb-1">Paragraph 2 (Source Analysis)</div>
                <p className="text-slate-700 mb-2">
                  You identify the source's origin but don't fully explore its limitations. Consider: Who wrote this? Why? What might they have omitted?
                </p>
                <div className="bg-amber-50 rounded p-3 text-sm">
                  <span className="font-medium text-amber-700">💡 Suggestion:</span>
                  <span className="text-amber-600"> Apply the OPCVL framework more systematically to demonstrate critical evaluation.</span>
                </div>
              </div>

              {/* Paragraph 3 */}
              <div className="border-l-4 border-green-200 pl-4">
                <div className="text-sm font-medium text-slate-500 mb-1">Paragraph 3 (Historical Argument)</div>
                <p className="text-slate-700 mb-2">
                  Excellent use of specific historical evidence. Your connection between trade routes and economic development is well-reasoned.
                </p>
                <div className="bg-green-50 rounded p-3 text-sm">
                  <span className="font-medium text-green-700">✓ Strength:</span>
                  <span className="text-green-600"> This is your strongest paragraph. The evidence directly supports your thesis.</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Annotated Essay */}
        <div className="bg-white rounded-xl border border-slate-200">
          <button 
            onClick={() => toggleSection('essay')}
            className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
          >
            <h2 className="text-lg font-semibold text-slate-800">View Annotated Essay</h2>
            <span className="text-slate-400">{expandedSections.essay ? '▼' : '▶'}</span>
          </button>
          
          {expandedSections.essay && (
            <div className="p-4 pt-0">
              <div className="bg-slate-50 rounded-lg p-6 font-serif text-slate-700 leading-relaxed">
                <p className="mb-4">
                  The trade routes of Southeast Asia played a{' '}
                  <span className="bg-amber-100 px-1 cursor-help" title="Consider more specific language">crucial role</span>
                  {' '}in shaping regional economics during the 15th century. The Malacca Strait, in particular, served as a vital 
                  chokepoint for maritime commerce between East and West.
                </p>
                <p className="mb-4">
                  According to Source A, the Portuguese arrival in{' '}
                  <span className="bg-red-100 px-1 cursor-help" title="Check date: should be 1511">1509</span>
                  {' '}marked a turning point in regional trade dynamics. The author, a{' '}
                  <span className="bg-amber-100 px-1 cursor-help" title="Explore author's potential biases">Portuguese merchant</span>
                  , describes the bustling markets of Malacca...
                </p>
                <p className="text-sm text-slate-500 mt-4 italic">
                  Hover over highlighted text to see comments
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex justify-between items-center py-4">
          <a href="#" className="text-slate-500 hover:text-slate-700 text-sm">← Back to My Submissions</a>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
            📥 Download as PDF
          </button>
        </div>
      </main>
    </div>
  );
};

export default FeedbackReport;
