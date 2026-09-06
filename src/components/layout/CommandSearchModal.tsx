import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  LayoutDashboard,
  FileText,
  Calculator,
  Code2,
  Video,
  Mic,
  BarChart3,
  TrendingUp,
  Sparkles,
  History,
  ShieldCheck,
  User,
  ArrowRight,
  X,
  MessageSquare,
  Eye
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const CommandSearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, setIsLogoViewerOpen } = useApp();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const searchableItems = [
    { title: 'Dashboard Overview', desc: 'Overall placement readiness and score breakdown', path: '/', icon: LayoutDashboard, category: 'Pages' },
    { title: 'View HireMind Brand Logo', desc: 'Inspect high-definition vector logo, colors, and asset export', path: '__logo__', icon: Eye, category: 'Brand' },
    { title: 'AI Resume Analyzer', desc: 'Scan ATS score, missing keywords & bullet rewrites', path: '/resume-analyzer', icon: FileText, category: 'AI Tools' },
    { title: 'AI Doubt Solver & Mentor', desc: 'Solve DSA, math proofs, aptitude shortcuts & debug code with OpenRouter models', path: '/doubt-solver', icon: MessageSquare, category: 'AI Tools' },
    { title: 'Aptitude Practice & Tests', desc: 'Quant, Logical, Verbal, DI timed tests', path: '/aptitude', icon: Calculator, category: 'Practice' },
    { title: 'Technical Coding & Core CS', desc: 'DSA problems, OS, DBMS, Networks concepts', path: '/technical', icon: Code2, category: 'Practice' },
    { title: 'AI Mock Video Interview', desc: 'Simulated technical & HR interview with live camera', path: '/mock-interview', icon: Video, category: 'AI Tools' },
    { title: 'AI Voice Phone Interview', desc: 'Real-time conversational speech interview with STAR evaluation', path: '/voice-interview', icon: Mic, category: 'AI Tools' },
    { title: 'Performance Analysis', desc: 'Radar skill charts, pacing, and percentile rank', path: '/performance', icon: BarChart3, category: 'Analytics' },
    { title: 'Progress & 30-Day Sprint', desc: 'Daily streak, milestones, and level progress', path: '/progress', icon: TrendingUp, category: 'Analytics' },
    { title: 'AI Recommendations', desc: 'Custom action plan and company roadmaps', path: '/recommendations', icon: Sparkles, category: 'Analytics' },
    { title: 'Test & Interview History', desc: 'View past scores, transcripts and report downloads', path: '/history', icon: History, category: 'Audit' },
    { title: 'Student Profile & Goals', desc: 'Edit target role, CGPA, college, and skills', path: '/profile', icon: User, category: 'Account' },
    { title: 'Admin TPO Portal', desc: 'Cohort placement readiness & batch monitoring', path: '/admin', icon: ShieldCheck, category: 'Administration' }
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(!isSearchOpen);
      }
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const filtered = searchableItems.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.desc.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (path: string) => {
    setIsSearchOpen(false);
    setQuery('');
    if (path === '__logo__') {
      setIsLogoViewerOpen(true);
    } else {
      navigate(path);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-stone-900/60 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-2xl bg-white border border-[#E7E2D9] rounded-xl shadow-2xl overflow-hidden text-[#1C1917] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="relative flex items-center px-4 py-3.5 border-b border-[#E7E2D9] bg-[#FBF9F5]">
          <Search className="w-5 h-5 text-[#78716C] mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a section, module, or skill to navigate..."
            className="w-full bg-transparent text-sm focus:outline-none placeholder:text-[#A8A29E] text-[#1C1917] font-medium font-sans"
            autoFocus
          />
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-1 text-[#78716C] hover:text-[#1C1917] rounded hover:bg-[#EDE7DC] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[380px] overflow-y-auto p-2 space-y-1 bg-white">
          {filtered.length > 0 ? (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(item.path)}
                  className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-[#FBF9F5] border border-transparent hover:border-[#E7E2D9] group transition-all text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded bg-[#F4EFE6] border border-[#E7E2D9] flex items-center justify-center text-[#57534E] group-hover:bg-[#1C1917] group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-serif italic text-[#1C1917] group-hover:text-[#9A3412] text-base leading-snug">
                          {item.title}
                        </p>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#F4EFE6] text-[#78716C] border border-[#E7E2D9]">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-xs text-[#78716C] line-clamp-1 font-sans mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#A8A29E] group-hover:text-[#1C1917] group-hover:translate-x-1 transition-all" />
                </button>
              );
            })
          ) : (
            <div className="p-8 text-center text-[#78716C]">
              <p className="text-sm font-serif italic">No indexed entries for "{query}"</p>
              <p className="text-xs text-[#A8A29E] mt-1 font-sans">Try searching for "Interview", "Resume", "Aptitude", or "Admin"</p>
            </div>
          )}
        </div>

        {/* Modal Footer Key Hints */}
        <div className="px-4 py-2.5 bg-[#FAF5EE] border-t border-[#E7E2D9] text-xs text-[#78716C] flex items-center justify-between font-mono">
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-white text-[#57534E] border border-[#E7E2D9] text-[10px]">ESC</span>
            <span>dismiss</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-white text-[#57534E] border border-[#E7E2D9] text-[10px]">↵ Enter</span>
            <span>jump</span>
          </div>
        </div>
      </div>
    </div>
  );
};
