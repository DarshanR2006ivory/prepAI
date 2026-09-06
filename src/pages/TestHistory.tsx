import React, { useState } from 'react';
import {
  History,
  Search,
  Download,
  Filter,
  CheckCircle2,
  AlertCircle,
  FileText,
  Calculator,
  Code2,
  Video,
  Mic,
  Calendar,
  Clock,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TestHistoryItem } from '../types';

export const TestHistory: React.FC = () => {
  const { testHistory, user, readinessScore, showToast } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterModule, setFilterModule] = useState<string>('All');
  const [selectedItem, setSelectedItem] = useState<TestHistoryItem | null>(null);

  const filteredHistory = testHistory.filter((item) => {
    const matchesSearch = item.testName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesModule = filterModule === 'All' || item.module === filterModule;
    return matchesSearch && matchesModule;
  });

  const getModuleIcon = (module: string) => {
    switch (module) {
      case 'Aptitude': return Calculator;
      case 'Technical': return Code2;
      case 'AI Mock Interview': return Video;
      case 'Voice Interview': return Mic;
      default: return FileText;
    }
  };

  const handleDownloadReport = () => {
    showToast('Generating Performance Report', 'Compiling PDF placement readiness certificate & rubric breakdown...', 'info');
    setTimeout(() => {
      showToast('Report Downloaded', `${user.name}_Placement_Report_2026.pdf ready.`, 'success');
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-fade-in text-[#1C1917]">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#F4EFE6] border border-[#E7E2D9] text-[#78716C] text-xs font-mono uppercase tracking-wider mb-2">
            <History className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>Audit Trail & Historical Submissions</span>
          </div>
          <h2 className="text-2xl font-serif italic text-[#1C1917] tracking-tight">Test & Mock Interview History</h2>
          <p className="text-xs sm:text-sm text-[#57534E] mt-1 font-sans">
            Complete transcript logs of all completed aptitude tests, coding sandbox solutions, AI video mocks, and resume scans.
          </p>
        </div>

        <button
          onClick={handleDownloadReport}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-[#F4EFE6] text-[#1C1917] font-medium text-xs font-mono border border-[#E7E2D9] transition-all"
        >
          <Download className="w-4 h-4 text-[#C2410C]" />
          <span>Export Official PDF Report</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-xl bg-white border border-[#E7E2D9] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search test name or topic..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#1C1917] placeholder:text-[#A8A29E] font-sans"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {['All', 'Aptitude', 'Technical', 'AI Mock Interview', 'Voice Interview', 'Resume Scan'].map((mod) => (
            <button
              key={mod}
              onClick={() => setFilterModule(mod)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                filterModule === mod
                  ? 'bg-[#1C1917] text-white border border-[#1C1917]'
                  : 'bg-white text-[#57534E] border border-[#E7E2D9] hover:bg-[#F4EFE6]'
              }`}
            >
              {mod}
            </button>
          ))}
        </div>
      </div>

      {/* History Items List */}
      <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-serif italic text-[#1C1917]">Logged Sessions ({filteredHistory.length})</h3>
          <span className="text-xs text-[#78716C] font-mono">Total Submissions: {testHistory.length}</span>
        </div>

        <div className="space-y-3">
          {filteredHistory.length > 0 ? (
            filteredHistory.map((item) => {
              const Icon = getModuleIcon(item.module);
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] hover:border-[#1C1917] transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-white border border-[#E7E2D9] flex items-center justify-center text-[#C2410C] flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-serif font-bold text-[#1C1917]">{item.testName}</h4>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F4EFE6] text-[#57534E] border border-[#E7E2D9]">
                          {item.module}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-[#78716C] font-mono mt-1">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {item.date}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {item.duration}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4">
                    <div className="text-right font-mono">
                      <div className="text-base font-bold text-[#1C1917]">
                        {item.percentage}%
                      </div>
                      <span className="text-[10px] text-[#78716C]">Score: {item.score}/{item.totalScore}</span>
                    </div>

                    <span
                      className={`text-[10px] font-mono px-2.5 py-1 rounded ${
                        item.status === 'Excellent'
                          ? 'bg-[#F0FDF4] text-[#15803D] border border-[#DCFCE7]'
                          : item.status === 'Good' || item.status === 'Passed'
                          ? 'bg-[#F4EFE6] text-[#57534E] border border-[#E7E2D9]'
                          : 'bg-[#FFF7ED] text-[#C2410C] border border-[#FFEDD5]'
                      }`}
                    >
                      {item.status}
                    </span>

                    <ChevronRight className="w-4 h-4 text-[#A8A29E]" />
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] space-y-2">
              <History className="w-8 h-8 text-[#A8A29E] mx-auto mb-2 opacity-60" />
              <p className="text-sm font-serif italic text-[#1C1917]">No assessment logs recorded yet</p>
              <p className="text-xs text-[#78716C]">
                Completed aptitude drills, coding challenges, AI mock interviews, and ATS resume audits will be archived here automatically.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Item Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white border border-[#E7E2D9] rounded-xl p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#E7E2D9]">
              <div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F4EFE6] text-[#57534E] border border-[#E7E2D9]">
                  {selectedItem.module}
                </span>
                <h4 className="text-base font-serif font-bold text-[#1C1917] mt-1">{selectedItem.testName}</h4>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="text-[#78716C] hover:text-[#1C1917] text-sm"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9]">
                <span className="text-[#78716C] block text-[10px] font-mono">Percentage Score</span>
                <strong className="text-lg font-serif font-bold text-[#15803D]">{selectedItem.percentage}%</strong>
              </div>
              <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9]">
                <span className="text-[#78716C] block text-[10px] font-mono">Duration Spent</span>
                <strong className="text-lg font-serif font-bold text-[#1C1917]">{selectedItem.duration}</strong>
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#FAF5EE] border border-[#E7E2D9] text-xs text-[#57534E] leading-relaxed font-sans">
              <strong className="text-[#1C1917]">Evaluation Log:</strong> Successfully verified and logged to student institutional profile. Contributes to {user.college} placement readiness index.
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setSelectedItem(null)}
                className="px-4 py-2 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white text-xs font-mono"
              >
                Close Audit View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
