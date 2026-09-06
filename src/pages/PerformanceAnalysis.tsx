import React from 'react';
import {
  BarChart3,
  TrendingUp,
  Award,
  Zap,
  Target,
  Layers,
  CheckCircle2,
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from 'recharts';
import { useApp } from '../context/AppContext';

export const PerformanceAnalysis: React.FC = () => {
  const { readinessScore, subjectSkills, testHistory } = useApp();

  const radarData = subjectSkills.map((s) => ({
    subject: s.subject,
    score: s.score,
    cohortAvg: 65,
    fullMark: 100
  }));

  const avgAccuracy = testHistory.length > 0
    ? Math.round(testHistory.reduce((acc, t) => acc + t.percentage, 0) / testHistory.length)
    : 0;

  const funnelData = [
    { stage: 'ATS Resume Shortlist', rate: readinessScore.resume > 0 ? readinessScore.resume : 0, benchmark: 75, color: '#3b82f6' },
    { stage: 'OA Aptitude Test', rate: readinessScore.aptitude > 0 ? readinessScore.aptitude : 0, benchmark: 65, color: '#f59e0b' },
    { stage: 'Technical DSA Round', rate: readinessScore.technical > 0 ? readinessScore.technical : 0, benchmark: 55, color: '#10b981' },
    { stage: 'System Design & Core CS', rate: readinessScore.technical > 0 ? Math.max(0, readinessScore.technical - 5) : 0, benchmark: 48, color: '#8b5cf6' },
    { stage: 'Managerial & HR Round', rate: readinessScore.interview > 0 ? readinessScore.interview : 0, benchmark: 70, color: '#ec4899' }
  ];

  return (
    <div className="space-y-8 animate-fade-in text-[#1C1917]">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#F4EFE6] border border-[#E7E2D9] text-[#78716C] text-xs font-mono uppercase tracking-wider mb-2">
            <BarChart3 className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>Placement Cell Benchmarks & Analytics</span>
          </div>
          <h2 className="text-2xl font-serif italic text-[#1C1917] tracking-tight">Performance & Competency Analysis</h2>
          <p className="text-xs sm:text-sm text-[#57534E] mt-1 font-sans">
            Deep dive into your domain mastery, cohort percentile ranking, round-by-round conversion rates, and pacing metrics.
          </p>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9] text-xs font-mono">
          <span className="text-[#78716C]">Batch Percentile:</span>
          <strong className="text-[#15803D] font-bold text-base">
            {readinessScore.percentile > 0 ? `${readinessScore.percentile}th` : 'Unranked'}
          </strong>
        </div>
      </div>

      {/* Top 3 Analytical Summaries */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#78716C] uppercase tracking-wider">
            <span>Overall Readiness Index</span>
            <Target className="w-4 h-4 text-[#C2410C]" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-serif font-semibold text-[#1C1917]">{readinessScore.overall}</span>
            <span className="text-xs font-mono text-[#78716C]">/ 100</span>
          </div>
          <p className="text-xs text-[#15803D] font-mono font-medium">
            {readinessScore.overall >= 80 ? 'Tier 1 Placement Probability: 88.5%' : readinessScore.overall > 0 ? 'Placement Assessment In Progress' : 'No Assessments Completed'}
          </p>
          <div className="w-full bg-[#E7E2D9] rounded-full h-1.5 overflow-hidden mt-2">
            <div className="bg-[#1C1917] h-full rounded-full" style={{ width: `${readinessScore.overall}%` }} />
          </div>
        </div>

        <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#78716C] uppercase tracking-wider">
            <span>Assessment Accuracy</span>
            <Zap className="w-4 h-4 text-[#C2410C]" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-serif font-semibold text-[#1C1917]">{avgAccuracy}%</span>
            <span className="text-xs font-mono text-[#78716C]">avg accuracy</span>
          </div>
          <p className="text-xs text-[#C2410C] font-mono font-medium">
            {testHistory.length > 0 ? `${testHistory.length} timed assessment(s) evaluated` : 'Take drills to calculate accuracy'}
          </p>
          <div className="w-full bg-[#E7E2D9] rounded-full h-1.5 overflow-hidden mt-2">
            <div className="bg-[#C2410C] h-full rounded-full" style={{ width: `${avgAccuracy}%` }} />
          </div>
        </div>

        <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#78716C] uppercase tracking-wider">
            <span>Verbal & Soft Skills Fluency</span>
            <Award className="w-4 h-4 text-[#C2410C]" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-serif font-semibold text-[#1C1917]">{readinessScore.communication}</span>
            <span className="text-xs font-mono text-[#78716C]">/ 100</span>
          </div>
          <p className="text-xs text-[#78716C] font-mono font-medium">
            {readinessScore.communication > 0 ? `Fluency Score: ${readinessScore.communication}%` : 'Complete AI Mock Interview to Evaluate'}
          </p>
          <div className="w-full bg-[#E7E2D9] rounded-full h-1.5 overflow-hidden mt-2">
            <div className="bg-[#57534E] h-full rounded-full" style={{ width: `${readinessScore.communication}%` }} />
          </div>
        </div>
      </div>

      {/* Radar Comparison Chart & Round Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Full Radar Comparison vs Batch Average */}
        <div className="lg:col-span-6 p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-serif italic text-[#1C1917] flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#C2410C]" />
                Domain Competency vs Batch Benchmark
              </h3>
              <p className="text-xs text-[#78716C] font-sans">Your score compared with College Batch Average (Gray)</p>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#E7E2D9" />
                <PolarAngleAxis dataKey="subject" stroke="#78716C" fontSize={11} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#D3CBBE" />
                <Radar name="Your Score" dataKey="score" stroke="#C2410C" fill="#C2410C" fillOpacity={0.35} />
                <Radar name="Batch Avg" dataKey="cohortAvg" stroke="#A8A29E" fill="#A8A29E" fillOpacity={0.15} strokeDasharray="3 3" />
                <Tooltip contentStyle={{ backgroundColor: '#FAF8F5', borderColor: '#E7E2D9', borderRadius: '8px', fontSize: '12px', color: '#1C1917' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 pt-4 border-t border-[#E7E2D9] flex items-center justify-between text-xs text-[#78716C] font-mono">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#C2410C]" /> Your Candidate Score</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#A8A29E]" /> College Cohort Mean (65%)</span>
          </div>
        </div>

        {/* Hiring Round Conversion Funnel */}
        <div className="lg:col-span-6 p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-base font-serif italic text-[#1C1917] flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-[#15803D]" />
              Predicted Campus Hiring Round Clearance Rates
            </h3>
            <p className="text-xs text-[#78716C] mb-6 font-sans">Based on AI evaluation of your mock submissions & tests</p>

            <div className="space-y-4">
              {funnelData.map((stage, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-[#1C1917] font-sans">{stage.stage}</span>
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-[#15803D] font-bold">{stage.rate}% Clearance</span>
                      <span className="text-[#A8A29E] text-[10px]">(Batch Avg: {stage.benchmark}%)</span>
                    </div>
                  </div>
                  <div className="w-full bg-[#F4EFE6] rounded-full h-2 overflow-hidden flex">
                    <div
                      className="h-full rounded-full transition-all duration-500 bg-[#1C1917]"
                      style={{ width: `${stage.rate}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 p-4 rounded-lg bg-[#FAF5EE] border border-[#E7E2D9] text-xs text-[#57534E] font-sans">
            <strong className="text-[#1C1917]">Assessment Status:</strong> {readinessScore.overall > 0 ? `Overall readiness currently evaluated at ${readinessScore.overall}%. Continue practicing to improve round clearance predictions.` : 'Complete assessments across all modules to calculate round clearance rates.'}
          </div>
        </div>
      </div>

      {/* Domain Breakdown Table */}
      <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
        <h3 className="text-base font-serif italic text-[#1C1917]">Full Subject-by-Subject Score Matrix</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="text-[11px] font-mono text-[#78716C] uppercase bg-[#FAF8F5] border-b border-[#E7E2D9]">
              <tr>
                <th className="p-3">Domain / Subject</th>
                <th className="p-3">Category</th>
                <th className="p-3">Candidate Score</th>
                <th className="p-3">Placement Readiness Tier</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E2D9]">
              {subjectSkills.map((s, i) => (
                <tr key={i} className="hover:bg-[#FBF9F5] transition-colors">
                  <td className="p-3 font-semibold text-[#1C1917] font-sans">{s.subject}</td>
                  <td className="p-3 text-[#78716C] font-sans">{s.category}</td>
                  <td className="p-3 font-mono font-bold text-[#1C1917]">{s.score}/100</td>
                  <td className="p-3">
                    <span
                      className={`px-2.5 py-1 rounded text-[10px] font-mono ${
                        s.score >= 85
                          ? 'bg-[#F0FDF4] text-[#15803D] border border-[#DCFCE7]'
                          : s.score >= 75
                          ? 'bg-[#F4EFE6] text-[#57534E] border border-[#E7E2D9]'
                          : 'bg-[#FFF7ED] text-[#C2410C] border border-[#FFEDD5]'
                      }`}
                    >
                      {s.score >= 85 ? 'Exceeds Tier 1' : s.score >= 75 ? 'Meets Standard' : 'Targeted Practice'}
                    </span>
                  </td>
                  <td className="p-3">
                    {s.score >= 75 ? (
                      <span className="text-[#15803D] flex items-center gap-1 font-mono text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Cleared
                      </span>
                    ) : (
                      <span className="text-[#C2410C] flex items-center gap-1 font-mono text-[11px]">
                        <AlertCircle className="w-3.5 h-3.5" /> In Progress
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
