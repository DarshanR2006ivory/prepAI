import { UserProfile, ReadinessScore, ResumeAnalysisResult, TestHistoryItem } from '../types';

export interface LevelTier {
  level: number;
  minXp: number;
  maxXp: number;
  title: string;
  tag: string;
}

export const LEVEL_TIERS: LevelTier[] = [
  { level: 1, minXp: 0, maxXp: 500, title: 'Novice Explorer', tag: 'Initiate' },
  { level: 2, minXp: 500, maxXp: 1000, title: 'Aptitude Apprentice', tag: 'Foundation' },
  { level: 3, minXp: 1000, maxXp: 1500, title: 'Code Challenger', tag: 'Skilled' },
  { level: 4, minXp: 1500, maxXp: 2000, title: 'Technical Contender', tag: 'Advanced' },
  { level: 5, minXp: 2000, maxXp: 2500, title: 'System Specialist', tag: 'Expert' },
  { level: 6, minXp: 2500, maxXp: 3000, title: 'Mock Competitor', tag: 'Senior' },
  { level: 7, minXp: 3000, maxXp: 4000, title: 'Interview Veteran', tag: 'Top Tier Candidate' },
  { level: 8, minXp: 4000, maxXp: 5000, title: 'Placement Ready Elite', tag: 'Elite Cohort' },
  { level: 9, minXp: 5000, maxXp: 6000, title: 'Master Candidate', tag: 'Mastery' },
  { level: 10, minXp: 6000, maxXp: 10000, title: 'FAANG Ready Titan', tag: 'Apex Prodigy' }
];

export function calculateLevelFromXP(xp: number) {
  const currentTier = LEVEL_TIERS.find((t) => xp >= t.minXp && xp < t.maxXp) || LEVEL_TIERS[LEVEL_TIERS.length - 1];
  const nextTier = LEVEL_TIERS.find((t) => t.level === currentTier.level + 1) || currentTier;

  const xpInCurrentLevel = Math.max(0, xp - currentTier.minXp);
  const xpNeededForCurrentLevel = currentTier.maxXp - currentTier.minXp;
  const xpRemainingForNext = Math.max(0, currentTier.maxXp - xp);
  const progressPercent = Math.min(100, Math.max(0, Math.round((xpInCurrentLevel / xpNeededForCurrentLevel) * 100)));

  return {
    level: currentTier.level,
    title: currentTier.title,
    tag: currentTier.tag,
    currentXp: xp,
    minXp: currentTier.minXp,
    maxXp: currentTier.maxXp,
    xpRemainingForNext,
    progressPercent,
    nextLevel: nextTier.level,
    nextTitle: nextTier.title
  };
}

export interface ActivityDay {
  dateKey: string; // YYYY-MM-DD
  dayNumber: number;
  displayDate: string; // "Aug 26"
  dayOfWeek: string; // "Wed"
  count: number;
  items: string[];
  isToday: boolean;
}

// Convert any date format (e.g., "25 Aug 2026", "2026-08-25", "Just now", "25 Aug 2026 • 10:15 AM") into YYYY-MM-DD
export function normalizeDateToKey(dateStr: string): string {
  if (!dateStr || dateStr.toLowerCase().includes('just now') || dateStr.toLowerCase().includes('today')) {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }

  // Remove time portion if present (e.g. "25 Aug 2026 • 10:15 AM")
  const cleanDatePart = dateStr.split('•')[0].trim();
  const parsed = new Date(cleanDatePart);

  if (!isNaN(parsed.getTime())) {
    return parsed.toISOString().split('T')[0];
  }

  // Fallback to today
  return new Date().toISOString().split('T')[0];
}

export function generate35DayActivityGrid(testHistory: TestHistoryItem[], userActiveDates?: string[]): {
  days: ActivityDay[];
  totalSubmissions: number;
  submissionsThisMonth: number;
} {
  const result: ActivityDay[] = [];
  const today = new Date();
  const todayKey = today.toISOString().split('T')[0];

  // Map of activity per dateKey
  const countsByDate: Record<string, { count: number; items: string[] }> = {};

  // Include user recorded active dates
  if (userActiveDates && Array.isArray(userActiveDates)) {
    userActiveDates.forEach((k) => {
      if (!countsByDate[k]) {
        countsByDate[k] = { count: 1, items: ['Completed Placement Drill'] };
      } else {
        countsByDate[k].count = Math.max(1, countsByDate[k].count);
      }
    });
  }

  // Populate actual testHistory submissions
  testHistory.forEach((th) => {
    const k = normalizeDateToKey(th.date);
    if (!countsByDate[k]) {
      countsByDate[k] = { count: 1, items: [th.testName] };
    } else {
      countsByDate[k].count += 1;
      countsByDate[k].items.push(th.testName);
    }
  });

  let totalSubmissions = 0;
  let submissionsThisMonth = 0;
  const currentMonth = today.getMonth();

  // Generate 35 days (5 weeks x 7 days) ending on Today
  for (let i = 34; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateKey = d.toISOString().split('T')[0];
    const isToday = dateKey === todayKey;

    const entry = countsByDate[dateKey] || { count: 0, items: [] };
    const count = entry.count;
    totalSubmissions += count;

    if (d.getMonth() === currentMonth) {
      submissionsThisMonth += count;
    }

    result.push({
      dateKey,
      dayNumber: d.getDate(),
      displayDate: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      dayOfWeek: d.toLocaleDateString('en-US', { weekday: 'short' }),
      count,
      items: entry.items,
      isToday
    });
  }

  return {
    days: result,
    totalSubmissions,
    submissionsThisMonth: Math.max(submissionsThisMonth, totalSubmissions)
  };
}

export function updateStreakAndActivity(user: UserProfile, xpToAdd: number = 120): UserProfile {
  const today = new Date();
  const todayKey = today.toISOString().split('T')[0];

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = yesterday.toISOString().split('T')[0];

  let newStreak = user.streakDays || 1;
  const activeDates = new Set<string>(user.activeDates || []);

  if (user.lastActiveDate === todayKey) {
    // Already active today; keep current streak without artificial multi-increment
    newStreak = user.streakDays;
  } else if (user.lastActiveDate === yesterdayKey || !user.lastActiveDate) {
    // Active on consecutive day
    newStreak = (user.streakDays || 0) + 1;
  } else {
    // Missed one or more days - reset to 1
    newStreak = 1;
  }

  activeDates.add(todayKey);
  const newXp = (user.experiencePoints || 0) + xpToAdd;
  const levelInfo = calculateLevelFromXP(newXp);

  return {
    ...user,
    streakDays: newStreak,
    lastActiveDate: todayKey,
    activeDates: Array.from(activeDates),
    experiencePoints: newXp,
    level: levelInfo.level
  };
}

export interface DynamicBadge {
  id: string;
  name: string;
  desc: string;
  criteria: string;
  currentProgress: string;
  progressPercent: number;
  iconName: 'Flame' | 'Award' | 'Zap' | 'Star' | 'Shield' | 'Trophy';
  color: string;
  bg: string;
  unlocked: boolean;
}

export function evaluateUserBadges(
  user: UserProfile,
  readinessScore: ReadinessScore,
  resumeAnalysis: ResumeAnalysisResult,
  testHistory: TestHistoryItem[]
): DynamicBadge[] {
  const streak = user.streakDays || 0;
  const resumeScore = Math.max(readinessScore?.resume || 0, resumeAnalysis?.overallScore || 0);
  const aptitudeScore = readinessScore?.aptitude || 0;
  const aptitudeTestsCount = testHistory.filter((t) => t.module === 'Aptitude' && t.percentage >= 80).length;
  const commScore = Math.max(readinessScore?.communication || 0, readinessScore?.interview || 0);
  const techScore = readinessScore?.technical || 0;
  const overallScore = readinessScore?.overall || 0;

  return [
    {
      id: 'badge_1',
      name: '14-Day Streak Champion',
      desc: 'Maintain unbroken daily placement preparation for 14 continuous days.',
      criteria: '14 Days Streak',
      currentProgress: `${streak}/14 Days`,
      progressPercent: Math.min(100, Math.round((streak / 14) * 100)),
      iconName: 'Flame',
      color: 'text-amber-500',
      bg: 'bg-amber-500/10',
      unlocked: streak >= 14
    },
    {
      id: 'badge_2',
      name: 'ATS 90+ Score Master',
      desc: 'Achieve a 90+ high-yield ATS score on the AI Resume Analyzer.',
      criteria: '90+ ATS Score',
      currentProgress: `${resumeScore}/90 Score`,
      progressPercent: Math.min(100, Math.round((resumeScore / 90) * 100)),
      iconName: 'Award',
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
      unlocked: resumeScore >= 90
    },
    {
      id: 'badge_3',
      name: 'Speed Solver Prodigy',
      desc: 'Score 80%+ on timed Aptitude Speed Drills with sub-90s solving velocity.',
      criteria: '80%+ Aptitude Score',
      currentProgress: `${aptitudeScore}% (${aptitudeTestsCount} Drills Passed)`,
      progressPercent: Math.min(100, Math.round((aptitudeScore / 80) * 100)),
      iconName: 'Zap',
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
      unlocked: aptitudeScore >= 80 || aptitudeTestsCount >= 1
    },
    {
      id: 'badge_4',
      name: 'STAR Communicator',
      desc: 'Score 85%+ on conversational AI speech analysis and behavioral interview answers.',
      criteria: '85%+ Fluency Score',
      currentProgress: `${commScore}/85 Fluency`,
      progressPercent: Math.min(100, Math.round((commScore / 85) * 100)),
      iconName: 'Star',
      color: 'text-purple-500',
      bg: 'bg-purple-500/10',
      unlocked: commScore >= 85
    },
    {
      id: 'badge_5',
      name: 'System Design & Core CS Architect',
      desc: 'Achieve 85%+ mastery in Core CS fundamentals, DBMS normalization, and System Design.',
      criteria: '85%+ Technical Mastery',
      currentProgress: `${techScore}/85 Tech Score`,
      progressPercent: Math.min(100, Math.round((techScore / 85) * 100)),
      iconName: 'Shield',
      color: 'text-indigo-500',
      bg: 'bg-indigo-500/10',
      unlocked: techScore >= 85
    },
    {
      id: 'badge_6',
      name: 'FAANG Ready Certified',
      desc: 'Attain a 90+ overall placement readiness score across all 6 core assessment pillars.',
      criteria: '90+ Overall Readiness',
      currentProgress: `${overallScore}/90 Overall`,
      progressPercent: Math.min(100, Math.round((overallScore / 90) * 100)),
      iconName: 'Trophy',
      color: 'text-amber-600',
      bg: 'bg-amber-500/10',
      unlocked: overallScore >= 90
    }
  ];
}

export interface RoadmapPhase {
  phaseNumber: number;
  week: string;
  daysRange: string;
  title: string;
  status: 'completed' | 'active' | 'upcoming';
  completion: number;
  tasks: { name: string; completed: boolean }[];
}

export function calculateSprintRoadmap(currentDay: number, readinessScore: ReadinessScore): {
  currentSprintDay: number;
  phases: RoadmapPhase[];
  overallProgressPercent: number;
} {
  const sprintDay = Math.min(30, Math.max(1, currentDay));

  // Phase 1 (Days 1 - 7)
  let p1Status: 'completed' | 'active' | 'upcoming' = 'upcoming';
  let p1Completion = 0;
  if (sprintDay > 7) {
    p1Status = 'completed';
    p1Completion = 100;
  } else if (sprintDay >= 1) {
    p1Status = 'active';
    p1Completion = Math.round((sprintDay / 7) * 100);
  }

  // Phase 2 (Days 8 - 14)
  let p2Status: 'completed' | 'active' | 'upcoming' = 'upcoming';
  let p2Completion = 0;
  if (sprintDay > 14) {
    p2Status = 'completed';
    p2Completion = 100;
  } else if (sprintDay >= 8) {
    p2Status = 'active';
    p2Completion = Math.round(((sprintDay - 7) / 7) * 100);
  }

  // Phase 3 (Days 15 - 21)
  let p3Status: 'completed' | 'active' | 'upcoming' = 'upcoming';
  let p3Completion = 0;
  if (sprintDay > 21) {
    p3Status = 'completed';
    p3Completion = 100;
  } else if (sprintDay >= 15) {
    p3Status = 'active';
    p3Completion = Math.round(((sprintDay - 14) / 7) * 100);
  }

  // Phase 4 (Days 22 - 30)
  let p4Status: 'completed' | 'active' | 'upcoming' = 'upcoming';
  let p4Completion = 0;
  if (sprintDay >= 30) {
    p4Status = 'completed';
    p4Completion = 100;
  } else if (sprintDay >= 22) {
    p4Status = 'active';
    p4Completion = Math.round(((sprintDay - 21) / 9) * 100);
  }

  const phases: RoadmapPhase[] = [
    {
      phaseNumber: 1,
      week: 'Phase 1 • Days 1-7',
      daysRange: 'Days 1-7',
      title: 'ATS Resume Architecture & Linear DSA Mastery',
      status: p1Status,
      completion: p1Completion,
      tasks: [
        { name: 'Optimize resume keywords for Tier-1 ATS', completed: p1Status === 'completed' || (readinessScore.resume >= 80) },
        { name: 'Master HashMaps, Two Pointers & Sliding Window', completed: p1Status === 'completed' || (readinessScore.technical >= 75) },
        { name: 'Complete 10 Quant Speed Drills', completed: p1Status === 'completed' || (readinessScore.aptitude >= 75) }
      ]
    },
    {
      phaseNumber: 2,
      week: 'Phase 2 • Days 8-14',
      daysRange: 'Days 8-14',
      title: 'Trees, Graphs, Core DBMS & SQL Optimization',
      status: p2Status,
      completion: p2Completion,
      tasks: [
        { name: 'Binary Tree traversals & BST validation', completed: p2Status === 'completed' || (readinessScore.technical >= 80) },
        { name: 'DBMS Normalization & Indexing B-Trees', completed: p2Status === 'completed' },
        { name: 'AI Video Mock Interview: SDE Technical', completed: p2Status === 'completed' || (readinessScore.interview >= 75) }
      ]
    },
    {
      phaseNumber: 3,
      week: 'Phase 3 • Days 15-21',
      daysRange: 'Days 15-21',
      title: 'Dynamic Programming & System Design Fundamentals',
      status: p3Status,
      completion: p3Completion,
      tasks: [
        { name: '2D DP Grid & Knapsack patterns', completed: p3Status === 'completed' },
        { name: 'Rate Limiter & URL Shortener architectural design', completed: p3Status === 'completed' },
        { name: 'Aptitude Logical Reasoning Full Mock 4', completed: p3Status === 'completed' || (readinessScore.aptitude >= 85) }
      ]
    },
    {
      phaseNumber: 4,
      week: 'Phase 4 • Days 22-30',
      daysRange: 'Days 22-30',
      title: 'Company Specific Simulation & Leadership Rounds',
      status: p4Status,
      completion: p4Completion,
      tasks: [
        { name: 'Amazon 16 Leadership Principles STAR drills', completed: p4Status === 'completed' },
        { name: 'Company OA time-trial mocks', completed: p4Status === 'completed' },
        { name: 'Final Placement Readiness Certification', completed: p4Status === 'completed' || (readinessScore.overall >= 90) }
      ]
    }
  ];

  return {
    currentSprintDay: sprintDay,
    phases,
    overallProgressPercent: Math.round((sprintDay / 30) * 100)
  };
}
