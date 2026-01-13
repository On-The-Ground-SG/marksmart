// MarkSmart Teacher Review Feedback Wireframe
// Interactive mockup for design review

import React, { useState } from 'react';

const ReviewFeedback = () => {
  const [isEditing, setIsEditing] = useState(null);
  const [feedback, setFeedback] = useState({
    grade: 'B+',
    percentage: 78,
    summary: 'Strong analysis with room for improvement in evidence citation and source evaluation. Your essay demonstrates good understanding of the historical context, but could benefit from deeper engagement with source reliability.',
    strengths: [
      'Clear thesis statement in introduction',
      'Good paragraph structure throughout',
      'Accurate use of historical facts'
    ],
    improvements: [
      'Include more direct source quotations',
      'Deeper contextualization of sources',
      'Strengthen conclusion with new insight'
    ]
  });
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [approved, setApproved] = useState(false);

  const essay = `The trade routes of Southeast Asia played a crucial role in shaping regional economics during the 15th century. The Malacca Strait, in particular, served as a vital chokepoint for maritime commerce between East and West.

According to Source A, the Portuguese arrival in 1509 marked a turning point in regional trade dynamics. The author, a Portuguese merchant, describes the bustling markets of Malacca where goods from China, India, and the Spice Islands converged. However, we must consider the author's perspective as a European observer with commercial interests.

The economic impact of these trade routes extended beyond mere commerce. Local kingdoms derived significant revenue from taxation and port fees. The Sultan of Malacca, for instance, implemented sophisticated customs systems that attracted traders from across Asia. This administrative sophistication challenges the notion that Southeast Asian states were passive participants in global trade.

In conclusion, the trade routes of 15th century Southeast Asia were fundamental to regional development. The evidence suggests that local rulers actively shaped these networks rather than simply benefiting from geographic fortune.`;

  if (approved) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8">
        <div className="max-w-md w-full text-center">
          <div className="bg-white rounded-xl border border-slate-200 p-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">✓</span>
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">Feedback Released!</h2>
            <p className="text-slate-500 mb-6">
              Marcus Wong will receive an email notification that their feedback is ready.
            </p>
            <div className="flex gap-3">
              <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Review Next →
              </button>
              <button className="flex-1 text-slate-600 px-4 py-2 rounded-lg font-medium border border-slate-200 hover:bg-slate-50 transition-colors">
                Back to List
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a href="#" className="text-slate-600 hover:text-slate-800">← Back</a>
            <div>
              <h1 className="font-semibold text-slate-800">Review Feedback</h1>
              <p className="text-sm text-slate-500">Marcus Wong • HST2345</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-slate-600 px-4 py-2 rounded-lg font-medium border border-slate-200 hover:bg-slate-50 transition-colors">
              Regenerate
            </button>
            <button 
              onClick={() => setShowApproveModal(true)}
              className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              ✓ Approve & Release
            </button>
          </div>
        </div>
      </header>

      {/* Main Content - Split View */}
      <main className="flex-1 flex">
        {/* Left Panel - Essay */}
        <div className="w-1/2 border-r border-slate-200 bg-white overflow-auto">
          <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-3">
            <h2 className="font-medium text-slate-800">Original Essay</h2>
            <p className="text-xs text-slate-500">essay_marcus_wong.pdf • 2.3 MB</p>
          </div>
          <div className="p-6">
            <div className="prose prose-slate max-w-none">
              {essay.split('\n\n').map((paragraph, idx) => (
                <p key={idx} className="mb-4 text-slate-700 leading-relaxed">
                  <span className="text-xs text-slate-400 mr-2">¶{idx + 1}</span>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel - Feedback (Editable) */}
        <div className="w-1/2 overflow-auto bg-slate-50">
          <div className="sticky top-0 bg-slate-50 border-b border-slate-200 px-6 py-3">
            <h2 className="font-medium text-slate-800">AI Feedback</h2>
            <p className="text-xs text-slate-500">Click any section to edit</p>
          </div>
          <div className="p-6 space-y-4">
            
            {/* Overall Assessment */}
            <div 
              className={`bg-white rounded-lg border p-4 cursor-pointer transition-colors ${
                isEditing === 'overall' ? 'border-blue-300 ring-2 ring-blue-100' : 'border-slate-200 hover:border-slate-300'
              }`}
              onClick={() => setIsEditing('overall')}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-slate-800">Overall Assessment</h3>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-blue-600">{feedback.grade}</span>
                  <span className="text-slate-500">({feedback.percentage}%)</span>
                </div>
              </div>
              {isEditing === 'overall' ? (
                <textarea
                  value={feedback.summary}
                  onChange={(e) => setFeedback({ ...feedback, summary: e.target.value })}
                  className="w-full p-2 border border-slate-200 rounded text-sm resize-none"
                  rows={4}
                  autoFocus
                  onBlur={() => setIsEditing(null)}
                />
              ) : (
                <p className="text-sm text-slate-600">{feedback.summary}</p>
              )}
            </div>

            {/* Strengths */}
            <div 
              className={`bg-white rounded-lg border p-4 cursor-pointer transition-colors ${
                isEditing === 'strengths' ? 'border-blue-300 ring-2 ring-blue-100' : 'border-slate-200 hover:border-slate-300'
              }`}
              onClick={() => setIsEditing('strengths')}
            >
              <h3 className="font-medium text-green-700 mb-2">✓ Strengths</h3>
              <ul className="space-y-1">
                {feedback.strengths.map((s, idx) => (
                  <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    {isEditing === 'strengths' ? (
                      <input
                        type="text"
                        value={s}
                        onChange={(e) => {
                          const newStrengths = [...feedback.strengths];
                          newStrengths[idx] = e.target.value;
                          setFeedback({ ...feedback, strengths: newStrengths });
                        }}
                        className="flex-1 p-1 border border-slate-200 rounded text-sm"
                      />
                    ) : (
                      s
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Improvements */}
            <div 
              className={`bg-white rounded-lg border p-4 cursor-pointer transition-colors ${
                isEditing === 'improvements' ? 'border-blue-300 ring-2 ring-blue-100' : 'border-slate-200 hover:border-slate-300'
              }`}
              onClick={() => setIsEditing('improvements')}
            >
              <h3 className="font-medium text-amber-700 mb-2">⚠ Areas for Improvement</h3>
              <ul className="space-y-1">
                {feedback.improvements.map((s, idx) => (
                  <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-amber-500">•</span>
                    {isEditing === 'improvements' ? (
                      <input
                        type="text"
                        value={s}
                        onChange={(e) => {
                          const newImprovements = [...feedback.improvements];
                          newImprovements[idx] = e.target.value;
                          setFeedback({ ...feedback, improvements: newImprovements });
                        }}
                        className="flex-1 p-1 border border-slate-200 rounded text-sm"
                      />
                    ) : (
                      s
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Criteria Scores */}
            <div className="bg-white rounded-lg border border-slate-200 p-4">
              <h3 className="font-medium text-slate-800 mb-3">Rubric Scores</h3>
              <div className="space-y-3">
                {[
                  { name: 'Source Analysis', score: 7 },
                  { name: 'Historical Knowledge', score: 8 },
                  { name: 'Argument Structure', score: 7 },
                  { name: 'Writing Quality', score: 8 }
                ].map((criterion, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">{criterion.name}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-slate-100 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full" 
                          style={{ width: `${criterion.score * 10}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-slate-700 w-12 text-right">
                        {criterion.score}/10
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed Feedback Preview */}
            <div className="bg-white rounded-lg border border-slate-200 p-4">
              <h3 className="font-medium text-slate-800 mb-3">Detailed Feedback</h3>
              <div className="space-y-3 text-sm text-slate-600">
                <div className="border-l-2 border-blue-200 pl-3">
                  <div className="text-xs text-slate-400 mb-1">Paragraph 1</div>
                  Strong opening that clearly establishes your thesis...
                </div>
                <div className="border-l-2 border-amber-200 pl-3">
                  <div className="text-xs text-slate-400 mb-1">Paragraph 2</div>
                  You identify the source's origin but don't fully explore its limitations...
                </div>
                <div className="border-l-2 border-green-200 pl-3">
                  <div className="text-xs text-slate-400 mb-1">Paragraph 3</div>
                  Excellent use of specific historical evidence...
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="bg-white border-t border-slate-200 px-6 py-3">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button className="text-slate-600 hover:text-slate-800 text-sm">
            ← Previous Submission
          </button>
          <span className="text-sm text-slate-500">Reviewing 1 of 3</span>
          <button className="text-slate-600 hover:text-slate-800 text-sm">
            Next Submission →
          </button>
        </div>
      </footer>

      {/* Approve Modal */}
      {showApproveModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-lg font-semibold text-slate-800 mb-2">Release Feedback?</h2>
            <p className="text-slate-600 mb-6">
              The student will receive an email notification and will be able to view this feedback immediately.
            </p>
            <div className="flex gap-3">
              <button 
                onClick={() => setShowApproveModal(false)}
                className="flex-1 px-4 py-2 rounded-lg font-medium border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  setShowApproveModal(false);
                  setApproved(true);
                }}
                className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                Yes, Release
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewFeedback;
