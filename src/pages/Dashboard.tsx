import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calculator,
  FileText,
  Code2,
  Video,
  Mic,
  ArrowRight,
  TrendingUp,
  Award,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Flame,
  ChevronRight,
  BarChart2,
  Calendar,
  Layers,
  Zap,
  Check
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { useApp } from '../context/AppContext';
import { progressTimelineData } from '../data/mockData';

export const Dashboard: React.FC = () => {
  const { user, readinessScore, subjectSkills, strengthsWeaknesses, recommendations, toggleRecommendation, testHistory } = useApp();
  const navigate = useNavigate();

  const scoreCards = [
    {
      title: 'Overall Placement Score',
      score: readinessScore.overall,
      category: 'Target 90+ for Tier-1',
      icon: Award,
      color: 'from-indigo-600 to-violet-600',
      textColor: 'text-indigo-400',
      bgColor: 'bg-indigo-500/10',
      borderColor: 'border-indigo-500/30',
      link: '/performance'
    },
    {
      title: 'ATS Resume Score',
      score: readinessScore.resume,
      category: 'ATS Parse & Keywords',
      icon: FileText,
      color: 'from-blue-600 to-cyan-600',
      textColor: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/30',
      link: '/resume-analyzer'
    },
    {
      title: 'Aptitude & Logic',
      score: readinessScore.aptitude,
      category: 'Quant, Logic & Verbal',
      icon: Calculator,
      color: 'from-amber-600 to-orange-600',
      textColor: 'text-amber-400',
      bgColor: 'bg-amber-500/10',
      borderColor: 'border-amber-500/30',
      link: '/aptitude'
    },
    {
      title: 'Technical & Coding',
      score: readinessScore.technical,
      category: 'DSA & Core CS Topics',
      icon: Code2,
      color: 'from-emerald-600 to-teal-600',
      textColor: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/30',
      link: '/technical'
    },
    {
      title: 'AI Mock Interview',
      score: readinessScore.interview,
      category: 'Live Technical & HR AI',
      icon: Video,
      color: 'from-purple-600 to-pink-600',
      textColor: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/30',
      link: '/mock-interview'
    },
    {
      title: 'Communication & Voice',
      score: readinessScore.communication,
      category: 'STAR Fluency & Pacing',
      icon: Mic,
      color: 'from-rose-600 to-red-600',
      textColor: 'text-rose-400',
      bgColor: 'bg-rose-500/10',
      borderColor: 'border-rose-500/30',
      link: '/voice-interview'
    }
  ];

  const radarData = subjectSkills.map((s) => ({
    subject: s.subject,
    score: s.score,
    fullMark: 100
  }));

  const strengths = strengthsWeaknesses.filter((i) => i.type === 'strength');
  const weaknesses = strengthsWeaknesses.filter((i) => i.type === 'weakness');

  // Dynamically compute top competency or focus from subjectSkills
  const sortedSkills = [...subjectSkills].sort((a, b) => b.score - a.score);
  const topSkill = sortedSkills[0]?.score > 0 ? sortedSkills[0] : null;
  const lowestSkill = sortedSkills.filter(s => s.score > 0).pop() || null;

  // Compute timeline data from testHistory or clean baseline
  const activeTimelineData = progressTimelineData.length > 0
    ? progressTimelineData
    : testHistory.length > 0
    ? testHistory.slice(0, 6).reverse().map((t, idx) => ({
        week: `Test ${idx + 1}`,
        overall: t.percentage,
        technical: t.module === 'Technical' ? t.percentage : 0,
        aptitude: t.module === 'Aptitude' ? t.percentage : 0,
        interview: t.module.includes('Interview') ? t.percentage : 0
      }))
    : [
        { week: 'Start', overall: 0, technical: 0, aptitude: 0, interview: 0 },
        { week: 'Current', overall: readinessScore.overall, technical: readinessScore.technical, aptitude: readinessScore.aptitude, interview: readinessScore.interview }
      ];

  return (
    <div className="space-y-8 animate-fade-in text-[#1C1917]">
      {/* Top Welcome Banner & Readiness Benchmark (Editorial Hero) */}
      <div className="relative rounded-xl bg-white border border-[#E7E2D9] p-6 lg:p-8 overflow-hidden shadow-xs">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#F4EFE6] border border-[#E7E2D9] text-[#78716C] text-xs font-mono uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#C2410C]" />
              <span>Campus Placement Dossier • Season 2026</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif italic text-[#1C1917] tracking-tight">
              {user.name ? `Welcome, ${user.name}` : 'Welcome Candidate'}
            </h2>
            <p className="text-sm text-[#57534E] leading-relaxed font-sans">
              {readinessScore.overall > 0 ? (
                <>You are currently classified in the <strong className="text-[#1C1917] font-semibold">{readinessScore.tier}</strong> cohort (Top {Math.max(1, 100 - readinessScore.percentile)}% percentile of your batch). Target career path: <span className="text-[#1C1917] font-serif italic font-medium">{user.targetRole}</span>.</>
              ) : (
                <>Your placement preparation dashboard is ready. Take your first aptitude test, resume audit, or AI mock interview to benchmark your placement readiness score. Target career path: <span className="text-[#1C1917] font-serif italic font-medium">{user.targetRole}</span>.</>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigate('/mock-interview')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white font-medium text-sm transition-all shadow-xs"
            >
              <Video className="w-4 h-4 text-[#EDE7DC]" />
              <span>Initiate AI Mock Round</span>
            </button>

            <button
              onClick={() => navigate('/resume-analyzer')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-[#F4EFE6] text-[#1C1917] border border-[#E7E2D9] text-sm font-medium transition-all"
            >
              <FileText className="w-4 h-4 text-[#78716C]" />
              <span>Audit Resume</span>
            </button>
          </div>
        </div>
      </div>

      {/* 6 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {scoreCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              onClick={() => navigate(card.link)}
              className="group cursor-pointer p-4 rounded-xl bg-white border border-[#E7E2D9] hover:border-[#BDB5A7] hover:bg-[#FAF8F5] transition-all duration-200 shadow-2xs flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-lg bg-[#F4EFE6] text-[#44403C] border border-[#E7E2D9]">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <span className="text-xs text-[#A8A29E] group-hover:text-[#1C1917] transition-colors">
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>

              <div>
                <p className="text-xs font-mono text-[#78716C] uppercase tracking-wider line-clamp-1">{card.title}</p>
                <div className="flex items-baseline gap-1.5 mt-1">
                  <span className="text-2xl font-serif text-[#1C1917] font-semibold">{card.score}</span>
                  <span className="text-xs font-mono text-[#A8A29E]">/100</span>
                </div>
              </div>

              {/* Mini progress bar */}
              <div className="mt-3 w-full bg-[#E7E2D9] rounded-full h-1 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#1C1917]"
                  style={{ width: `${card.score}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid: Progress Trend & Subject Radar Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Readiness Growth Timeline Chart */}
        <div className="lg:col-span-7 p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-serif italic text-[#1C1917] flex items-center gap-2 text-lg">
                <TrendingUp className="w-4 h-4 text-[#78716C]" />
                Growth Trajectory & Timeline
              </h3>
              <p className="text-xs text-[#78716C] font-sans mt-0.5">Weekly assessment velocity across coding drills and AI mock rounds</p>
            </div>
            <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#F4EFE6] text-[#15803D] border border-[#E7E2D9]">
              {testHistory.length > 0 ? `${testHistory.length} Sessions Logged` : '0 Tests Taken'}
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activeTimelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="overallGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1C1917" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#1C1917" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="techGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C2410C" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#C2410C" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="week" stroke="#A8A29E" fontSize={11} tickLine={false} />
                <YAxis domain={[0, 100]} stroke="#A8A29E" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E7E2D9', borderRadius: '8px', fontSize: '12px', color: '#1C1917' }}
                />
                <Area type="monotone" dataKey="overall" name="Overall Readiness" stroke="#1C1917" strokeWidth={2.5} fillOpacity={1} fill="url(#overallGrad)" />
                <Area type="monotone" dataKey="technical" name="Technical Score" stroke="#C2410C" strokeWidth={2} strokeDasharray="3 3" fillOpacity={1} fill="url(#techGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 pt-4 border-t border-[#E7E2D9] flex items-center justify-between text-xs text-[#78716C] font-mono">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#1C1917]" /> Overall Readiness</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#C2410C]" /> Technical Coding</span>
            </div>
            <button onClick={() => navigate('/progress')} className="text-[#1C1917] hover:text-[#C2410C] font-semibold flex items-center gap-1">
              Full Sprint Roadmap <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Subject Performance Radar & Horizontal Bar Breakdown */}
        <div className="lg:col-span-5 p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-serif italic text-[#1C1917] flex items-center gap-2 text-lg">
                <BarChart2 className="w-4 h-4 text-[#78716C]" />
                Domain Competency Profile
              </h3>
              <p className="text-xs text-[#78716C] font-sans mt-0.5">Evaluation across Core CS, Algorithms, and Aptitude</p>
            </div>
            <button onClick={() => navigate('/performance')} className="text-xs font-mono text-[#78716C] hover:text-[#1C1917]">
              View Details →
            </button>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData.slice(0, 6)}>
                <PolarGrid stroke="#E7E2D9" />
                <PolarAngleAxis dataKey="subject" stroke="#57534E" fontSize={10} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#D3CBBE" />
                <Radar name="Candidate Score" dataKey="score" stroke="#1C1917" fill="#1C1917" fillOpacity={0.18} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-[#57534E]">
            <div className="p-2.5 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9]">
              <span className="text-[#A8A29E] font-mono block text-[10px] uppercase">Top Competency</span>
              <strong className="text-[#15803D] font-serif italic text-sm">
                {topSkill ? `${topSkill.subject} (${topSkill.score}%)` : 'Pending Assessment'}
              </strong>
            </div>
            <div className="p-2.5 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9]">
              <span className="text-[#A8A29E] font-mono block text-[10px] uppercase">Focus Needed</span>
              <strong className="text-[#B91C1C] font-serif italic text-sm">
                {lowestSkill ? `${lowestSkill.subject} (${lowestSkill.score}%)` : 'Take Drills to Identify'}
              </strong>
            </div>
          </div>
        </div>
      </div>

      {/* Strengths, Weak Areas, & Actionable AI Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Strengths & Weaknesses */}
        <div className="lg:col-span-6 space-y-6">
          {/* Top Strengths */}
          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-serif italic text-[#1C1917] flex items-center gap-2 text-lg">
                <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                Demonstrated Strengths
              </h3>
              <span className="text-[11px] font-mono text-[#15803D] bg-[#F0FDF4] px-2 py-0.5 rounded border border-[#DCFCE7]">
                {strengths.length > 0 ? `${strengths.length} Areas Verified` : 'Pending Tests'}
              </span>
            </div>

            <div className="space-y-3">
              {strengths.length > 0 ? (
                strengths.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9] hover:border-[#D3CBBE] transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold text-[#1C1917] font-sans">{item.topic}</span>
                      <span className="text-xs font-mono font-bold text-[#15803D]">{item.scorePercent}%</span>
                    </div>
                    <p className="text-xs text-[#57534E] leading-relaxed font-sans">{item.recommendation}</p>
                  </div>
                ))
              ) : (
                <div className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-center text-xs text-[#78716C]">
                  Take an aptitude or coding drill to benchmark your demonstrated strengths.
                </div>
              )}
            </div>
          </div>

          {/* Critical Weak Areas */}
          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-serif italic text-[#1C1917] flex items-center gap-2 text-lg">
                <AlertTriangle className="w-4 h-4 text-[#C2410C]" />
                Remedial Areas & Targeted Drills
              </h3>
              <span className="text-[11px] font-mono text-[#C2410C] bg-[#FFF7ED] px-2 py-0.5 rounded border border-[#FFEDD5]">
                {weaknesses.length > 0 ? 'Priority Focus' : 'Clear'}
              </span>
            </div>

            <div className="space-y-3">
              {weaknesses.length > 0 ? (
                weaknesses.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9] hover:border-[#D3CBBE] transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold text-[#1C1917] font-sans">{item.topic}</span>
                      <span className="text-xs font-mono font-bold text-[#C2410C]">{item.scorePercent}%</span>
                    </div>
                    <p className="text-xs text-[#57534E] leading-relaxed font-sans">{item.recommendation}</p>
                  </div>
                ))
              ) : (
                <div className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-center text-xs text-[#78716C]">
                  No weak areas identified yet. Practice assessments to pinpoint focus domains.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Actionable AI Recommendations */}
        <div className="lg:col-span-6 p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-[#F4EFE6] border border-[#E7E2D9] text-[#1C1917]">
                  <Sparkles className="w-4 h-4 text-[#C2410C]" />
                </div>
                <div>
                  <h3 className="text-base font-serif italic text-[#1C1917] text-lg">Curated AI Recommendations</h3>
                  <p className="text-xs text-[#78716C]">Prescribed action items aligned to interview rubrics</p>
                </div>
              </div>
              <button
                onClick={() => navigate('/recommendations')}
                className="text-xs font-mono text-[#78716C] hover:text-[#1C1917]"
              >
                All Directives →
              </button>
            </div>

            <div className="space-y-3">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className={`p-4 rounded-lg border transition-all ${
                    rec.completed
                      ? 'bg-[#FBF9F5] border-[#E7E2D9] opacity-60'
                      : 'bg-[#FBF9F5] border-[#E7E2D9] hover:border-[#BDB5A7]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleRecommendation(rec.id)}
                        className={`w-5 h-5 mt-0.5 rounded flex items-center justify-center border transition-all ${
                          rec.completed
                            ? 'bg-[#1C1917] border-[#1C1917] text-white'
                            : 'border-[#D3CBBE] hover:border-[#1C1917] bg-white'
                        }`}
                      >
                        {rec.completed && <Check className="w-3 h-3" />}
                      </button>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className={`text-sm font-semibold font-sans ${rec.completed ? 'line-through text-[#A8A29E]' : 'text-[#1C1917]'}`}>
                            {rec.title}
                          </h4>
                          <span
                            className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                              rec.priority === 'High'
                                ? 'bg-[#FFF7ED] text-[#C2410C] border border-[#FFEDD5]'
                                : 'bg-[#F4EFE6] text-[#78716C] border border-[#E7E2D9]'
                            }`}
                          >
                            {rec.priority}
                          </span>
                        </div>
                        <p className="text-xs text-[#57534E] leading-relaxed font-sans">{rec.description}</p>
                        <div className="flex items-center gap-3 text-[11px] text-[#A8A29E] font-mono pt-1">
                          <span>⏱ {rec.estimatedTime}</span>
                          <span>•</span>
                          <span className="text-[#1C1917]">{rec.category}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => navigate(rec.actionUrl)}
                      className="px-3 py-1.5 rounded bg-white hover:bg-[#1C1917] hover:text-white text-[#1C1917] border border-[#E7E2D9] text-xs font-mono font-medium transition-all whitespace-nowrap"
                    >
                      {rec.actionText}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-lg bg-[#FAF5EE] border border-[#E7E2D9] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Flame className="w-5 h-5 text-[#C2410C]" />
              <div>
                <p className="text-xs font-semibold text-[#1C1917] font-sans">Daily Goal: 2 Practice Units</p>
                <p className="text-[11px] text-[#78716C] font-sans">Complete 1 Coding Drill & 1 Mock Interview session today</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/progress')}
              className="text-xs font-mono font-semibold text-[#1C1917] hover:text-[#C2410C]"
            >
              Track Streak →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
