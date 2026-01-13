// MarkSmart Teacher Dashboard Wireframe
// Interactive mockup for design review

import React, { useState } from 'react';

const TeacherDashboard = () => {
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopyCode = (code) => {
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-60 bg-white border-r border-slate-200 p-4 flex flex-col">
        <div className="mb-8">
          <h1 className="text-xl font-bold text-blue-600">MarkSmart</h1>
        </div>
        
        <nav className="flex-1 space-y-1">
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-blue-50 text-blue-700 font-medium">
            <span>🏠</span> Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-50">
            <span>📋</span> Rubrics
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-50">
            <span>⏳</span> Pending
            <span className="ml-auto bg-amber-100 text-amber-800 text-xs font-medium px-2 py-0.5 rounded-full">3</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-50">
            <span>⚙️</span> Settings
          </a>
        </nav>

        <div className="pt-4 border-t border-slate-200">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-medium">R</div>
            <div>
              <div className="text-sm font-medium text-slate-700">Rachel Tan</div>
              <div className="text-xs text-slate-500">Teacher</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800">Welcome back, Rachel!</h2>
          <p className="text-slate-500">Here's what's happening with your assignments.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="text-sm font-medium text-slate-500 mb-1">Pending Reviews</div>
            <div className="text-3xl font-bold text-amber-600">3</div>
            <div className="text-xs text-slate-400 mt-1">Awaiting your review</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="text-sm font-medium text-slate-500 mb-1">Total Rubrics</div>
            <div className="text-3xl font-bold text-blue-600">5</div>
            <div className="text-xs text-slate-400 mt-1">Active assignments</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="text-sm font-medium text-slate-500 mb-1">Total Submissions</div>
            <div className="text-3xl font-bold text-slate-700">47</div>
            <div className="text-xs text-slate-400 mt-1">This semester</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4 mb-8">
          <button className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
            <span>+</span> Create New Rubric
          </button>
          <button className="bg-white text-slate-700 px-5 py-2.5 rounded-lg font-medium border border-slate-200 hover:bg-slate-50 transition-colors">
            View Pending Reviews
          </button>
        </div>

        {/* Recent Rubrics */}
        <div className="bg-white rounded-xl border border-slate-200">
          <div className="p-4 border-b border-slate-200 flex justify-between items-center">
            <h3 className="font-semibold text-slate-800">Recent Rubrics</h3>
            <a href="#" className="text-blue-600 text-sm hover:underline">View All →</a>
          </div>
          <div className="divide-y divide-slate-100">
            {/* Rubric Row 1 */}
            <div className="p-4 hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-medium text-slate-800">History SBQ Assessment</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">History</span>
                    <span className="text-xs text-slate-500">Code:</span>
                    <code className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-mono">HST2345</code>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleCopyCode('HST2345'); }}
                      className="text-xs text-blue-600 hover:underline"
                    >
                      {copiedCode === 'HST2345' ? '✓ Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-slate-600">12 submissions</div>
                  <div className="text-xs text-amber-600 font-medium">3 awaiting review</div>
                </div>
              </div>
            </div>

            {/* Rubric Row 2 */}
            <div className="p-4 hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-medium text-slate-800">Literature Essay Q1</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">Literature</span>
                    <span className="text-xs text-slate-500">Code:</span>
                    <code className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-mono">LIT7891</code>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleCopyCode('LIT7891'); }}
                      className="text-xs text-blue-600 hover:underline"
                    >
                      {copiedCode === 'LIT7891' ? '✓ Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-slate-600">8 submissions</div>
                  <div className="text-xs text-green-600 font-medium">All reviewed ✓</div>
                </div>
              </div>
            </div>

            {/* Rubric Row 3 */}
            <div className="p-4 hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-medium text-slate-800">Geography Case Study</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">Geography</span>
                    <span className="text-xs text-slate-500">Code:</span>
                    <code className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-mono">GEO4521</code>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleCopyCode('GEO4521'); }}
                      className="text-xs text-blue-600 hover:underline"
                    >
                      {copiedCode === 'GEO4521' ? '✓ Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-slate-500">0 submissions</div>
                  <div className="text-xs text-slate-400">No submissions yet</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-6 bg-white rounded-xl border border-slate-200">
          <div className="p-4 border-b border-slate-200">
            <h3 className="font-semibold text-slate-800">Recent Activity</h3>
          </div>
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
              <span className="text-slate-600">Marcus Wong submitted to HST2345</span>
              <span className="text-slate-400 text-xs ml-auto">2 hours ago</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
              <span className="text-slate-600">John Tan submitted to HST2345</span>
              <span className="text-slate-400 text-xs ml-auto">3 hours ago</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-slate-600">Sarah Lee — Feedback Released</span>
              <span className="text-slate-400 text-xs ml-auto">Yesterday</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TeacherDashboard;
