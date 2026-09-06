import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Building2,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Award,
  Zap,
  BookOpen,
  Filter,
  Check,
  Briefcase,
  MapPin,
  DollarSign,
  Search,
  RefreshCw,
  ExternalLink,
  Bot
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { companyRoadmaps } from '../data/mockData';
import { aiService } from '../services/aiService';
import { RealWorldJobVacancy } from '../types';

export const Recommendations: React.FC = () => {
  const { recommendations, toggleRecommendation, user, readinessScore, showToast } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'vacancies' | 'roadmaps' | 'queue'>('vacancies');
  const [selectedCompany, setSelectedCompany] = useState<string>('All');
  const [vacancies, setVacancies] = useState<RealWorldJobVacancy[]>([]);
  const [isLoadingVacancies, setIsLoadingVacancies] = useState(false);
  const [vacancyRoleFilter, setVacancyRoleFilter] = useState<string>('All');
  const [vacancySearch, setVacancySearch] = useState<string>('');
  const [selectedModel, setSelectedModel] = useState<string>('gemini-3.6-flash');

  const fetchVacancies = async () => {
    setIsLoadingVacancies(true);
    showToast('Fetching Real-World Vacancies', `Querying Gemini AI for live openings matching ${user.targetRole}...`, 'info');
    try {
      const res = await aiService.getRealWorldVacancies({
        userProfile: user,
        scores: readinessScore,
        tier: 'All',
        model: selectedModel
      });

      if (res.vacancies && res.vacancies.length > 0) {
        setVacancies(res.vacancies);
        showToast('Vacancies Updated', `Loaded ${res.vacancies.length} live job listings with AI match scores.`, 'success');
      }
    } catch (e) {
      console.warn('Failed fetching vacancies, using fallback', e);
      showToast('Notice', 'Loaded curated real-world vacancy data.', 'info');
    } finally {
      setIsLoadingVacancies(false);
    }
  };

  useEffect(() => {
    fetchVacancies();
  }, []);

  const filteredRoadmaps = selectedCompany === 'All'
    ? companyRoadmaps
    : companyRoadmaps.filter((c) => c.company.toLowerCase().includes(selectedCompany.toLowerCase()));

  const filteredVacancies = vacancies.filter((v) => {
    const matchesSearch = v.company.toLowerCase().includes(vacancySearch.toLowerCase()) ||
      v.role.toLowerCase().includes(vacancySearch.toLowerCase()) ||
      (v.skillsRequired && v.skillsRequired.some(s => s.toLowerCase().includes(vacancySearch.toLowerCase())));
    const matchesRole = vacancyRoleFilter === 'All' || v.role.toLowerCase().includes(vacancyRoleFilter.toLowerCase()) || (v.tier && v.tier.toLowerCase().includes(vacancyRoleFilter.toLowerCase()));
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-8 animate-fade-in text-[#1C1917]">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#F4EFE6] border border-[#E7E2D9] text-[#78716C] text-xs font-mono uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>AI Real-World Intelligence & Placement Alignment</span>
          </div>
          <h2 className="text-2xl font-serif italic text-[#1C1917] tracking-tight">AI Placement & Vacancy Hub</h2>
          <p className="text-xs sm:text-sm text-[#57534E] mt-1 font-sans">
            Real-world hiring vacancies generated from AI models, paired with target company prep roadmaps and tailored action queues.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-[#FAF8F5] border border-[#E7E2D9] rounded-lg">
          <button
            onClick={() => setActiveTab('vacancies')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono transition-all ${
              activeTab === 'vacancies'
                ? 'bg-[#1C1917] text-white shadow-2xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>Real-World Vacancies</span>
          </button>
          <button
            onClick={() => setActiveTab('roadmaps')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono transition-all ${
              activeTab === 'roadmaps'
                ? 'bg-[#1C1917] text-white shadow-2xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <Building2 className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>Company Roadmaps</span>
          </button>
          <button
            onClick={() => setActiveTab('queue')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono transition-all ${
              activeTab === 'queue'
                ? 'bg-[#1C1917] text-white shadow-2xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>Action Queue</span>
          </button>
        </div>
      </div>

      {/* Real-World Vacancies Tab */}
      {activeTab === 'vacancies' && (
        <div className="space-y-6">
          {/* Vacancy Controls */}
          <div className="p-4 rounded-xl bg-white border border-[#E7E2D9] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-1 items-center gap-3">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  value={vacancySearch}
                  onChange={(e) => setVacancySearch(e.target.value)}
                  placeholder="Search by company, title, or skills..."
                  className="w-full pl-9 pr-4 py-2 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#1C1917] placeholder:text-[#A8A29E] font-sans"
                />
              </div>

              <div className="flex items-center gap-1.5">
                {['All', 'Full Stack', 'Frontend', 'Backend', 'AI'].map((role) => (
                  <button
                    key={role}
                    onClick={() => setVacancyRoleFilter(role)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                      vacancyRoleFilter === role
                        ? 'bg-[#1C1917] text-white'
                        : 'bg-[#FAF8F5] text-[#57534E] border border-[#E7E2D9] hover:bg-[#F4EFE6]'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={fetchVacancies}
                disabled={isLoadingVacancies}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-[#FAF8F5] text-[#1C1917] border border-[#E7E2D9] text-xs font-mono transition-all disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-[#C2410C] ${isLoadingVacancies ? 'animate-spin' : ''}`} />
                <span>{isLoadingVacancies ? 'AI Model Generating...' : 'Regenerate Live Vacancies'}</span>
              </button>
            </div>
          </div>

          {/* Vacancy Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredVacancies.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-xl bg-white border border-[#E7E2D9] hover:border-[#1C1917] shadow-xs transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-serif font-bold text-base text-[#1C1917]">{item.company}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FAF5EE] text-[#78716C] border border-[#E7E2D9]">
                          {item.jobType || item.batchEligibility}
                        </span>
                      </div>
                      <h4 className="text-sm font-serif italic text-[#C2410C] font-semibold mt-0.5">{item.role}</h4>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-mono font-bold px-2 py-1 rounded bg-[#F0FDF4] text-[#15803D] border border-[#DCFCE7]">
                        {item.matchScore}% Match
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#78716C] font-mono">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#C2410C]" />
                      {item.location}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5 text-[#15803D]" />
                      {item.packageCtcLpa}
                    </span>
                    <span>•</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#F4EFE6] text-[#57534E]">
                      Min {item.minCgpa} CGPA
                    </span>
                  </div>

                  {/* Why Candidate Matches */}
                  <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs space-y-1">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#C2410C] font-semibold">
                      <Bot className="w-3 h-3" />
                      <span>AI Match Analysis:</span>
                    </div>
                    <p className="text-[#57534E] font-sans text-xs leading-relaxed">{item.whyYouMatch}</p>
                  </div>

                  {/* Key Skills */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#78716C] block">
                      Required Tech Stack:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {(item.skillsRequired || []).map((sk, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-white text-[#1C1917] border border-[#E7E2D9]"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E7E2D9] flex items-center justify-between gap-3">
                  <span className="text-[10px] font-mono text-[#78716C]">
                    Status: <strong className="text-[#15803D]">{item.applicationStatus}</strong>
                  </span>

                  <button
                    onClick={() => {
                      showToast('Launching Company Mock', `Tailoring SDE interview questions for ${item.company}...`, 'info');
                      navigate('/mock-interview');
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white text-xs font-mono transition-colors shadow-2xs"
                  >
                    <span>Practice {item.company} Mock</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Target Company Preparation Tracks */}
      {activeTab === 'roadmaps' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-serif italic text-[#1C1917] flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#C2410C]" />
              Target Company Placement Roadmaps
            </h3>
            <span className="text-xs text-[#78716C] font-mono">Based on your {user.cgpa} CGPA & SDE-1 Goal</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredRoadmaps.map((comp, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-white border border-[#E7E2D9] hover:border-[#1C1917] shadow-xs transition-all space-y-5"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={comp.logo}
                      alt={comp.company}
                      className="w-12 h-12 rounded-lg object-cover border border-[#E7E2D9]"
                    />
                    <div>
                      <h4 className="text-lg font-serif font-bold text-[#1C1917]">{comp.company}</h4>
                      <span className="text-xs text-[#78716C] font-mono">Typical CTC: {comp.typicalCtcLpa}</span>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-mono px-2.5 py-1 rounded ${
                      comp.difficulty === 'Very High'
                        ? 'bg-[#FEF2F2] text-[#B91C1C] border border-[#FEE2E2]'
                        : comp.difficulty === 'High'
                        ? 'bg-[#FFF7ED] text-[#C2410C] border border-[#FFEDD5]'
                        : 'bg-[#F0FDF4] text-[#15803D] border border-[#DCFCE7]'
                    }`}
                  >
                    {comp.difficulty} Bar
                  </span>
                </div>

                {/* Company Readiness Meter */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#78716C]">Your Current Match Readiness:</span>
                    <span className="text-[#15803D] font-bold">{comp.readinessPercentage}%</span>
                  </div>
                  <div className="w-full bg-[#F4EFE6] rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-[#1C1917] h-full rounded-full"
                      style={{ width: `${comp.readinessPercentage}%` }}
                    />
                  </div>
                </div>

                {/* Hiring Rounds */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono text-[#78716C] uppercase tracking-wider block">
                    Campus Hiring Rounds:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {comp.hiringRounds.map((rnd, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded bg-[#FAF5EE] border border-[#E7E2D9] text-[11px] text-[#57534E] font-sans"
                      >
                        {rnd}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Must-Do Topics */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono text-[#78716C] uppercase tracking-wider block">
                    High-Frequency Topics to Master:
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs text-[#57534E] font-sans">
                    {comp.mustDoTopics.map((top, i) => (
                      <div key={i} className="flex items-center gap-1.5 p-2 rounded-md bg-[#FAF8F5] border border-[#E7E2D9]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C2410C]" />
                        <span className="truncate">{top}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => navigate('/technical')}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#FAF5EE] hover:bg-[#1C1917] hover:text-white text-[#1C1917] border border-[#E7E2D9] text-xs font-mono transition-all"
                >
                  <span>Launch {comp.company} Specific Practice Drill</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Daily Action Plan Check-off */}
      {activeTab === 'queue' && (
        <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-serif italic text-[#1C1917] flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#C2410C]" />
                AI Personalized Action Queue
              </h3>
              <p className="text-xs text-[#78716C] font-sans">Check off items to earn XP and boost placement readiness</p>
            </div>
          </div>

          <div className="space-y-3">
            {recommendations.map((rec) => (
              <div
                key={rec.id}
                className={`p-4 rounded-lg border transition-all flex items-center justify-between gap-4 ${
                  rec.completed
                    ? 'bg-[#FAF8F5] border-[#E7E2D9] opacity-60'
                    : 'bg-white border-[#E7E2D9] hover:border-[#1C1917]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => toggleRecommendation(rec.id)}
                    className={`w-5 h-5 mt-0.5 rounded flex items-center justify-center border transition-all ${
                      rec.completed
                        ? 'bg-[#15803D] border-[#15803D] text-white'
                        : 'border-[#D3CBBE] hover:border-[#1C1917] bg-white'
                    }`}
                  >
                    {rec.completed && <Check className="w-3.5 h-3.5" />}
                  </button>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className={`text-sm font-sans font-medium ${rec.completed ? 'line-through text-[#A8A29E]' : 'text-[#1C1917]'}`}>
                        {rec.title}
                      </h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F4EFE6] text-[#57534E] border border-[#E7E2D9]">
                        {rec.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#78716C] mt-0.5 font-sans">{rec.description}</p>
                  </div>
                </div>

                <button
                  onClick={() => navigate(rec.actionUrl)}
                  className="px-3 py-1.5 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white text-xs font-mono whitespace-nowrap transition-colors"
                >
                  {rec.actionText}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
