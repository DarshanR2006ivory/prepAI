import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TrendingUp,
  Flame,
  Zap,
  Award,
  CheckCircle2,
  Calendar,
  Sparkles,
  Trophy,
  Shield,
  Star,
  Clock,
  ChevronRight,
  Target,
  ArrowUpRight,
  BookOpen,
  Calculator,
  Code2,
  Video,
  FileText,
  Lock
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  calculateLevelFromXP,
  generate35DayActivityGrid,
  calculateSprintRoadmap,
  evaluateUserBadges,
  ActivityDay
} from '../utils/gamification';

export const Progress: React.FC = () => {
  const navigate = useNavigate();
  const { user, readinessScore, resumeAnalysis, testHistory } = useApp();
  const [hoveredDay, setHoveredDay] = useState<ActivityDay | null>(null);

  // Dynamic calculations
  const levelInfo = calculateLevelFromXP(user.experiencePoints || 0);
  const activityData = generate35DayActivityGrid(testHistory, user.activeDates);
  const sprintInfo = calculateSprintRoadmap(user.streakDays || 0, readinessScore);
  const badges = evaluateUserBadges(user, readinessScore, resumeAnalysis, testHistory);

  const getBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Flame':
        return Flame;
      case 'Award':
        return Award;
      case 'Zap':
        return Zap;
      case 'Star':
        return Star;
      case 'Shield':
        return Shield;
      case 'Trophy':
      default:
        return Trophy;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-[#1C1917]">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#F4EFE6] border border-[#E7E2D9] text-[#78716C] text-xs font-mono uppercase tracking-wider mb-2">
            <TrendingUp className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>Placement Sprint & Continuous Prep Engine</span>
          </div>
          <h2 className="text-2xl font-serif italic text-[#1C1917] tracking-tight">Placement Sprint Progress & Streaks</h2>
          <p className="text-xs sm:text-sm text-[#57534E] mt-1 font-sans">
            Real-time tracking of your 30-day placement preparation sprint, daily activity heat map, and verifiable achievement credentials.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FFF7ED] border border-[#FFEDD5] text-[#C2410C] text-xs font-mono font-bold shadow-2xs">
            <Flame className="w-4 h-4 fill-[#C2410C] animate-pulse" />
            <span>{user.streakDays} Day Continuous Streak</span>
          </div>

          <button
            onClick={() => navigate('/aptitude')}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white text-xs font-mono font-medium transition-all shadow-2xs"
          >
            <span>Daily Practice</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#D3CBBE]" />
          </button>
        </div>
      </div>

      {/* Gamification Level & XP Progress Card */}
      <div className="p-6 sm:p-8 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-[#FAF5EE] border border-[#E7E2D9] flex items-center justify-center text-[#C2410C] shadow-xs">
              <Trophy className="w-7 h-7" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-serif font-bold text-[#1C1917]">
                  Level {levelInfo.level}: {levelInfo.title}
                </h3>
                <span className="text-[10px] font-mono font-medium px-2.5 py-0.5 rounded bg-[#F4EFE6] text-[#57534E] border border-[#E7E2D9]">
                  {levelInfo.tag}
                </span>
              </div>
              <p className="text-xs text-[#78716C] mt-1 font-sans">
                {levelInfo.xpRemainingForNext > 0 ? (
                  <>
                    Earn <strong className="text-[#1C1917] font-semibold">{levelInfo.xpRemainingForNext} more XP</strong> to unlock{' '}
                    <span className="font-serif italic font-medium text-[#C2410C]">
                      Level {levelInfo.nextLevel}: {levelInfo.nextTitle}
                    </span>
                  </>
                ) : (
                  <span className="text-[#15803D] font-medium">Maximum Gamification Level Attained!</span>
                )}
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <div className="text-2xl font-serif font-bold text-[#1C1917]">
              {user.experiencePoints.toLocaleString()} <span className="text-sm font-sans font-normal text-[#78716C]">/ {levelInfo.maxXp.toLocaleString()} XP</span>
            </div>
            <span className="text-xs text-[#78716C] font-mono">{levelInfo.progressPercent}% to Next Tier</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="w-full bg-[#F4EFE6] rounded-full h-3 overflow-hidden border border-[#E7E2D9]">
            <div
              className="bg-[#1C1917] h-full rounded-full transition-all duration-700 ease-out relative"
              style={{ width: `${levelInfo.progressPercent}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-[10px] font-mono text-[#78716C]">
            <span>Tier Start: {levelInfo.minXp} XP</span>
            <span>Target: {levelInfo.maxXp} XP</span>
          </div>
        </div>
      </div>

      {/* 30-Day Placement Sprint Roadmap */}
      <div className="p-6 sm:p-8 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E7E2D9]">
          <div>
            <h3 className="text-lg font-serif italic text-[#1C1917] flex items-center gap-2">
              <Calendar className="w-4.5 h-4.5 text-[#C2410C]" />
              30-Day Placement Sprint Roadmap
            </h3>
            <p className="text-xs text-[#78716C] font-sans mt-0.5">
              Targeted curriculum structured for campus placement schedules and technical screening rounds
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-[#FAF5EE] text-[#1C1917] border border-[#E7E2D9] font-medium">
              Day {sprintInfo.currentSprintDay} of 30 ({sprintInfo.overallProgressPercent}% Completed)
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {sprintInfo.phases.map((phase) => (
            <div
              key={phase.phaseNumber}
              className={`p-5 rounded-xl border transition-all ${
                phase.status === 'completed'
                  ? 'bg-[#FAF8F5] border-[#E7E2D9]'
                  : phase.status === 'active'
                  ? 'bg-white border-[#C2410C]/40 shadow-xs'
                  : 'bg-[#FBF9F5] border-[#E7E2D9] opacity-75'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-3">
                  {phase.status === 'completed' ? (
                    <div className="w-7 h-7 rounded-lg bg-[#DCFCE7] border border-[#BBF7D0] flex items-center justify-center text-[#15803D] flex-shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                  ) : phase.status === 'active' ? (
                    <div className="w-7 h-7 rounded-lg bg-[#FFF7ED] border border-[#FFEDD5] flex items-center justify-center text-[#C2410C] flex-shrink-0">
                      <Clock className="w-4 h-4 animate-pulse" />
                    </div>
                  ) : (
                    <div className="w-7 h-7 rounded-lg bg-[#F4EFE6] border border-[#E7E2D9] flex items-center justify-center text-[#78716C] flex-shrink-0">
                      <Lock className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <div>
                    <span className="text-[10px] font-mono text-[#78716C] uppercase tracking-wider block">
                      {phase.week}
                    </span>
                    <h4 className="text-sm font-serif font-bold text-[#1C1917]">{phase.title}</h4>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <span
                    className={`text-[10px] font-mono px-2.5 py-1 rounded-md font-medium ${
                      phase.status === 'completed'
                        ? 'bg-[#F0FDF4] text-[#15803D] border border-[#DCFCE7]'
                        : phase.status === 'active'
                        ? 'bg-[#FFF7ED] text-[#C2410C] border border-[#FFEDD5]'
                        : 'bg-[#F4EFE6] text-[#78716C] border border-[#E7E2D9]'
                    }`}
                  >
                    {phase.status === 'completed'
                      ? '100% Cleared'
                      : phase.status === 'active'
                      ? `${phase.completion}% In Progress`
                      : 'Upcoming Phase'}
                  </span>
                </div>
              </div>

              {/* Tasks Subgrid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                {phase.tasks.map((task, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-lg border text-xs font-sans flex items-center justify-between gap-2 transition-colors ${
                      task.completed
                        ? 'bg-white border-[#E7E2D9] text-[#1C1917]'
                        : 'bg-[#FAF8F5] border-[#E7E2D9]/80 text-[#57534E]'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-2 h-2 rounded-full flex-shrink-0 ${
                          task.completed ? 'bg-[#15803D]' : 'bg-[#C2410C]'
                        }`}
                      />
                      <span className="truncate">{task.name}</span>
                    </div>
                    {task.completed ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] flex-shrink-0" />
                    ) : (
                      <span className="text-[10px] font-mono text-[#78716C] flex-shrink-0">Pending</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Practice Activity Grid (GitHub style 35-day heatmap) */}
      <div className="p-6 sm:p-8 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-serif italic text-[#1C1917] flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#C2410C]" />
              Daily Practice Activity Grid (5 Weeks / 35 Days)
            </h3>
            <p className="text-xs text-[#78716C] font-sans">
              Recorded activity across timed aptitude drills, coding test cases, AI mock interviews, and resume audits
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#15803D] font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{activityData.totalSubmissions} Submissions Logged ({activityData.submissionsThisMonth} this month)</span>
          </div>
        </div>

        {/* The Grid */}
        <div className="pt-2">
          <div className="grid grid-cols-7 sm:grid-cols-7 md:grid-cols-7 gap-2">
            {activityData.days.map((item, idx) => {
              let bgClass = 'bg-[#F4EFE6] border-[#E7E2D9] text-[#78716C]';
              if (item.count >= 3) bgClass = 'bg-[#15803D] border-[#15803D] text-white';
              else if (item.count === 2) bgClass = 'bg-[#4ADE80] border-[#22C55E] text-[#14532D]';
              else if (item.count === 1) bgClass = 'bg-[#BBF7D0] border-[#86EFAC] text-[#166534]';

              return (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredDay(item)}
                  onMouseLeave={() => setHoveredDay(null)}
                  className={`h-11 sm:h-12 rounded-lg border flex flex-col items-center justify-center p-1 font-mono transition-all hover:scale-105 cursor-pointer relative ${bgClass} ${
                    item.isToday ? 'ring-2 ring-[#C2410C] ring-offset-1 font-bold' : ''
                  }`}
                >
                  <span className="text-[10px] opacity-80">{item.dayOfWeek}</span>
                  <span className="text-xs font-bold">{item.dayNumber}</span>
                  {item.count > 0 && (
                    <span className="text-[9px] font-mono tracking-tight font-semibold mt-0.5">
                      {item.count} {item.count === 1 ? 'act' : 'acts'}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Hover inspection detail banner */}
        <div className="min-h-9 p-2.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs font-mono flex items-center justify-between text-[#57534E]">
          {hoveredDay ? (
            <div className="flex items-center gap-2 truncate">
              <span className="font-semibold text-[#1C1917]">{hoveredDay.displayDate} ({hoveredDay.dayOfWeek}):</span>
              <span>{hoveredDay.count} {hoveredDay.count === 1 ? 'activity' : 'activities'} logged</span>
              {hoveredDay.items.length > 0 && (
                <span className="text-[#78716C] truncate">— {hoveredDay.items.slice(0, 2).join(', ')}</span>
              )}
              {hoveredDay.isToday && <span className="text-[#C2410C] font-bold">(Today)</span>}
            </div>
          ) : (
            <span className="text-[#78716C]">Hover over any calendar day to inspect completed tasks and logged mock tests.</span>
          )}

          <div className="flex items-center gap-1.5 text-[10px] text-[#78716C] font-mono flex-shrink-0">
            <span>Less</span>
            <span className="w-2.5 h-2.5 rounded-xs bg-[#F4EFE6] border border-[#E7E2D9]" />
            <span className="w-2.5 h-2.5 rounded-xs bg-[#BBF7D0]" />
            <span className="w-2.5 h-2.5 rounded-xs bg-[#4ADE80]" />
            <span className="w-2.5 h-2.5 rounded-xs bg-[#15803D]" />
            <span>More</span>
          </div>
        </div>
      </div>

      {/* Earned Achievement Badges & Certificates */}
      <div className="p-6 sm:p-8 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-[#E7E2D9]">
          <div>
            <h3 className="text-base font-serif italic text-[#1C1917] flex items-center gap-2">
              <Award className="w-4.5 h-4.5 text-[#C2410C]" />
              Placement Achievement Badges & Milestones
            </h3>
            <p className="text-xs text-[#78716C] font-sans">
              Evaluated in real-time from your active streak, ATS scan benchmarks, test accuracy, and mock interviews
            </p>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#FAF5EE] text-[#1C1917] border border-[#E7E2D9]">
            {badges.filter((b) => b.unlocked).length} of {badges.length} Unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {badges.map((b) => {
            const Icon = getBadgeIcon(b.iconName);
            return (
              <div
                key={b.id}
                className={`p-4.5 rounded-xl border transition-all flex flex-col justify-between space-y-3 ${
                  b.unlocked
                    ? 'bg-[#FAF8F5] border-[#E7E2D9] hover:border-[#1C1917] shadow-xs'
                    : 'bg-[#FBF9F5] border-[#E7E2D9]/70 opacity-60'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`p-2.5 rounded-lg border flex-shrink-0 ${
                      b.unlocked
                        ? 'bg-[#FAF5EE] text-[#C2410C] border-[#E7E2D9]'
                        : 'bg-[#F4EFE6] text-[#78716C] border-[#E7E2D9]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <h4 className="text-xs font-serif font-bold text-[#1C1917] truncate">{b.name}</h4>
                      {b.unlocked ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] flex-shrink-0" />
                      ) : (
                        <Lock className="w-3 h-3 text-[#78716C] flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-[#57534E] mt-1 leading-relaxed font-sans">{b.desc}</p>
                  </div>
                </div>

                {/* Progress tracker */}
                <div className="pt-2 border-t border-[#E7E2D9]/80 space-y-1.5">
                  <div className="flex justify-between items-center text-[10px] font-mono text-[#78716C]">
                    <span>Target: {b.criteria}</span>
                    <span className={b.unlocked ? 'text-[#15803D] font-bold' : 'text-[#57534E]'}>
                      {b.currentProgress}
                    </span>
                  </div>
                  <div className="w-full bg-[#F4EFE6] rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        b.unlocked ? 'bg-[#15803D]' : 'bg-[#C2410C]'
                      }`}
                      style={{ width: `${b.progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Placement Prep Launchers */}
      <div className="p-6 rounded-xl bg-[#FAF8F5] border border-[#E7E2D9] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-serif font-bold text-[#1C1917]">Ready to maintain your streak today?</h4>
          <p className="text-xs text-[#57534E] font-sans mt-0.5">
            Complete a timed aptitude mock, solve a coding test, or take an AI voice interview to log today's activity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => navigate('/aptitude')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#E7E2D9] hover:bg-[#F4EFE6] text-xs font-mono text-[#1C1917] transition-all"
          >
            <Calculator className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>Aptitude Practice</span>
          </button>

          <button
            onClick={() => navigate('/technical')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#E7E2D9] hover:bg-[#F4EFE6] text-xs font-mono text-[#1C1917] transition-all"
          >
            <Code2 className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>Technical Coding</span>
          </button>

          <button
            onClick={() => navigate('/mock-interview')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white text-xs font-mono transition-all shadow-xs"
          >
            <Video className="w-3.5 h-3.5 text-[#D3CBBE]" />
            <span>AI Mock Interview</span>
          </button>
        </div>
      </div>
    </div>
  );
};
