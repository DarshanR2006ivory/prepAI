import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  ReadinessScore,
  SkillScore,
  WeakStrengthArea,
  AIRecommendationItem,
  ResumeAnalysisResult,
  TestHistoryItem,
  InterviewEvaluation
} from '../types';
import {
  initialUserProfile,
  initialReadinessScore,
  subjectPerformanceData,
  strengthsAndWeaknesses,
  initialRecommendations,
  sampleResumeAnalysis,
  sampleTestHistory,
  sampleInterviewEvaluation
} from '../data/mockData';
import { updateStreakAndActivity, calculateLevelFromXP } from '../utils/gamification';

interface ToastNotification {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface AppContextType {
  user: UserProfile;
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  logout: () => void;
  readinessScore: ReadinessScore;
  subjectSkills: SkillScore[];
  strengthsWeaknesses: WeakStrengthArea[];
  recommendations: AIRecommendationItem[];
  resumeAnalysis: ResumeAnalysisResult;
  testHistory: TestHistoryItem[];
  recentEvaluation: InterviewEvaluation;
  toasts: ToastNotification[];
  isSearchOpen: boolean;
  isLogoViewerOpen: boolean;
  themeMode: 'dark' | 'midnight' | 'deep-indigo';
  setThemeMode: (mode: 'dark' | 'midnight' | 'deep-indigo') => void;
  setIsSearchOpen: (open: boolean) => void;
  setIsLogoViewerOpen: (open: boolean) => void;
  updateUserProfile: (updates: Partial<UserProfile>) => void;
  toggleRecommendation: (id: string) => void;
  addTestResult: (item: Omit<TestHistoryItem, 'id'>) => void;
  addInterviewEvaluation: (evalItem: InterviewEvaluation) => void;
  updateResumeAnalysis: (newAnalysis: ResumeAnalysisResult) => void;
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;
  recalculateOverallReadiness: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const formatCurrentTimestamp = () => {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  return `${dateStr} • ${timeStr}`;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('ai_interview_user_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return initialUserProfile;
      }
    }
    // Clean up any legacy mock user data
    localStorage.removeItem('ai_interview_user');
    return initialUserProfile;
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const sessionAuth = sessionStorage.getItem('hiremind_auth');
    return sessionAuth === 'true';
  });

  const logout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('hiremind_auth');
    localStorage.removeItem('hiremind_auth');
    showToast('Signed Out', 'You have been signed out of HireMind.', 'info');
  };

  const [testHistory, setTestHistory] = useState<TestHistoryItem[]>(() => {
    const saved = localStorage.getItem('ai_interview_history_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    // Clean up any legacy mock test history
    localStorage.removeItem('ai_interview_history');
    return [];
  });

  const [resumeAnalysis, setResumeAnalysis] = useState<ResumeAnalysisResult>(() => {
    const saved = localStorage.getItem('ai_interview_resume_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return sampleResumeAnalysis;
      }
    }
    return sampleResumeAnalysis;
  });

  const [recentEvaluation, setRecentEvaluation] = useState<InterviewEvaluation>(sampleInterviewEvaluation);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLogoViewerOpen, setIsLogoViewerOpen] = useState(false);
  const [themeMode, setThemeMode] = useState<'dark' | 'midnight' | 'deep-indigo'>('dark');

  // Compute subjectSkills dynamically based on testHistory and baseline subjects
  const [subjectSkills, setSubjectSkills] = useState<SkillScore[]>(() => {
    return subjectPerformanceData;
  });

  // Calculate readiness score dynamically based on user's actual attempts
  const [readinessScore, setReadinessScore] = useState<ReadinessScore>(() => {
    const saved = localStorage.getItem('ai_interview_readiness_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return initialReadinessScore;
      }
    }
    localStorage.removeItem('ai_interview_readiness');
    return initialReadinessScore;
  });

  // Compute strengths and weaknesses dynamically
  const [strengthsWeaknesses, setStrengthsWeaknesses] = useState<WeakStrengthArea[]>(strengthsAndWeaknesses);
  const [recommendations, setRecommendations] = useState<AIRecommendationItem[]>(initialRecommendations);

  // Dynamic score recalculation based on actual user test attempts
  const recalculateOverallReadiness = (
    currentHistory: TestHistoryItem[] = testHistory,
    currentResume: ResumeAnalysisResult = resumeAnalysis,
    currentEval: InterviewEvaluation = recentEvaluation
  ) => {
    const aptTests = currentHistory.filter((t) => t.module === 'Aptitude');
    const techTests = currentHistory.filter((t) => t.module === 'Technical');
    const interviewTests = currentHistory.filter((t) => t.module === 'AI Mock Interview' || t.module === 'Voice Interview');

    const aptAvg = aptTests.length > 0
      ? Math.round(aptTests.reduce((acc, curr) => acc + curr.percentage, 0) / aptTests.length)
      : 0;

    const techAvg = techTests.length > 0
      ? Math.round(techTests.reduce((acc, curr) => acc + curr.percentage, 0) / techTests.length)
      : 0;

    const interviewAvg = interviewTests.length > 0
      ? Math.round(interviewTests.reduce((acc, curr) => acc + curr.percentage, 0) / interviewTests.length)
      : (currentEval.overallScore > 0 ? currentEval.overallScore : 0);

    const resumeScore = currentResume.overallScore > 0 ? currentResume.overallScore : 0;
    const commScore = currentEval.clarityAndPacing > 0 ? currentEval.clarityAndPacing : (interviewAvg > 0 ? interviewAvg : 0);

    // Calculate weighted overall score if any test has been taken
    const attemptedModules = [
      { score: resumeScore, weight: 0.15, active: resumeScore > 0 },
      { score: aptAvg, weight: 0.20, active: aptTests.length > 0 },
      { score: techAvg, weight: 0.30, active: techTests.length > 0 },
      { score: interviewAvg, weight: 0.25, active: interviewTests.length > 0 || currentEval.overallScore > 0 },
      { score: commScore, weight: 0.10, active: commScore > 0 }
    ];

    const activeWeight = attemptedModules.filter(m => m.active).reduce((acc, m) => acc + m.weight, 0);
    let overall = 0;
    if (activeWeight > 0) {
      overall = Math.round(attemptedModules.filter(m => m.active).reduce((acc, m) => acc + (m.score * m.weight), 0) / activeWeight);
    }

    const percentile = overall > 0 ? Math.min(99, Math.round(overall * 1.05)) : 0;
    const tier = overall >= 85
      ? 'Placement Ready (Top 10%)'
      : overall >= 65
      ? 'Strong Contender'
      : overall > 0
      ? 'Needs Targeted Prep'
      : 'Beginner';

    const newReadiness: ReadinessScore = {
      overall,
      resume: resumeScore,
      aptitude: aptAvg,
      technical: techAvg,
      interview: interviewAvg,
      communication: commScore,
      percentile,
      tier
    };

    setReadinessScore(newReadiness);

    // Update subject skills
    setSubjectSkills((prev) =>
      prev.map((subj) => {
        if (subj.category === 'Coding' && techAvg > 0) {
          return { ...subj, score: techAvg };
        }
        if (subj.category === 'Aptitude' && aptAvg > 0) {
          return { ...subj, score: aptAvg };
        }
        if (subj.category === 'Soft Skills' && commScore > 0) {
          return { ...subj, score: commScore };
        }
        return subj;
      })
    );

    // Dynamically derive strengths and weaknesses if tests exist
    if (currentHistory.length > 0) {
      const generatedStrengths: WeakStrengthArea[] = [];
      const generatedWeaknesses: WeakStrengthArea[] = [];

      currentHistory.forEach((t) => {
        if (t.percentage >= 80) {
          generatedStrengths.push({
            topic: t.testName,
            type: 'strength',
            scorePercent: Math.round(t.percentage),
            category: t.module,
            recommendation: `High proficiency demonstrated in ${t.module}. Maintain speed and consistency.`
          });
        } else {
          generatedWeaknesses.push({
            topic: t.testName,
            type: 'weakness',
            scorePercent: Math.round(t.percentage),
            category: t.module,
            recommendation: `Targeted revision recommended for ${t.testName} to raise score above 80%.`
          });
        }
      });

      setStrengthsWeaknesses([...generatedStrengths.slice(0, 3), ...generatedWeaknesses.slice(0, 3)]);
    } else {
      setStrengthsWeaknesses([]);
    }
  };

  // Persistence
  useEffect(() => {
    localStorage.setItem('ai_interview_user_v2', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('ai_interview_readiness_v2', JSON.stringify(readinessScore));
  }, [readinessScore]);

  useEffect(() => {
    localStorage.setItem('ai_interview_history_v2', JSON.stringify(testHistory));
  }, [testHistory]);

  useEffect(() => {
    localStorage.setItem('ai_interview_resume_v2', JSON.stringify(resumeAnalysis));
  }, [resumeAnalysis]);

  const showToast = (title: string, message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const updateUserProfile = (updates: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...updates }));
    showToast('Profile Updated', 'Your profile details and career goals were saved.');
  };

  const toggleRecommendation = (id: string) => {
    let wasCompleted = false;
    setRecommendations((prev) =>
      prev.map((rec) => {
        if (rec.id === id) {
          wasCompleted = !rec.completed;
          return { ...rec, completed: !rec.completed };
        }
        return rec;
      })
    );

    if (wasCompleted) {
      setUser((prev) => {
        const updated = updateStreakAndActivity(prev, 50);
        return updated;
      });
      showToast('Task Completed', '+50 XP earned! Placement milestone updated.', 'info');
    } else {
      setUser((prev) => {
        const newXp = Math.max(0, prev.experiencePoints - 50);
        const lvl = calculateLevelFromXP(newXp);
        return {
          ...prev,
          experiencePoints: newXp,
          level: lvl.level
        };
      });
    }
  };

  const addTestResult = (item: Omit<TestHistoryItem, 'id'>) => {
    const formattedItemDate = !item.date || item.date === 'Just now' ? formatCurrentTimestamp() : item.date;
    const newItem: TestHistoryItem = {
      ...item,
      date: formattedItemDate,
      id: 'test_' + Date.now()
    };
    const updatedHistory = [newItem, ...testHistory];
    setTestHistory(updatedHistory);
    
    // Increment streak accurately (once per day) & add +120 XP & recalculate level
    setUser((prev) => {
      const updated = updateStreakAndActivity(prev, 120);
      return updated;
    });

    recalculateOverallReadiness(updatedHistory, resumeAnalysis, recentEvaluation);
    showToast('Score Logged', `Result added to Test History: ${item.percentage}%`, 'success');
  };

  const addInterviewEvaluation = (evalItem: InterviewEvaluation) => {
    setRecentEvaluation(evalItem);
    const timeStamp = evalItem.date && evalItem.date !== 'Just now' ? evalItem.date : formatCurrentTimestamp();
    const historyItem: TestHistoryItem = {
      id: 'test_' + Date.now(),
      testName: evalItem.title,
      module: evalItem.type.includes('Voice') ? 'Voice Interview' : 'AI Mock Interview',
      date: timeStamp,
      score: evalItem.overallScore,
      totalScore: 100,
      percentage: evalItem.overallScore,
      duration: `${evalItem.durationMinutes} mins`,
      status: evalItem.overallScore >= 80 ? 'Excellent' : 'Good'
    };

    const updatedHistory = [historyItem, ...testHistory];
    setTestHistory(updatedHistory);

    setUser((prev) => {
      const updated = updateStreakAndActivity(prev, 150);
      return updated;
    });

    recalculateOverallReadiness(updatedHistory, resumeAnalysis, evalItem);
    showToast('Interview Recorded', `Evaluation logged: ${evalItem.overallScore}/100`, 'success');
  };

  const updateResumeAnalysis = (newAnalysis: ResumeAnalysisResult) => {
    setResumeAnalysis(newAnalysis);
    const historyItem: TestHistoryItem = {
      id: 'test_' + Date.now(),
      testName: `ATS Resume Scan: ${newAnalysis.fileName}`,
      module: 'Resume Scan',
      date: formatCurrentTimestamp(),
      score: newAnalysis.overallScore,
      totalScore: 100,
      percentage: newAnalysis.overallScore,
      duration: 'Instant',
      status: newAnalysis.overallScore >= 85 ? 'Excellent' : 'Good'
    };

    const updatedHistory = [historyItem, ...testHistory];
    setTestHistory(updatedHistory);

    setUser((prev) => {
      const updated = updateStreakAndActivity(prev, 80);
      return updated;
    });

    recalculateOverallReadiness(updatedHistory, newAnalysis, recentEvaluation);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated,
        setIsAuthenticated,
        logout,
        readinessScore,
        subjectSkills,
        strengthsWeaknesses,
        recommendations,
        resumeAnalysis,
        testHistory,
        recentEvaluation,
        toasts,
        isSearchOpen,
        isLogoViewerOpen,
        themeMode,
        setThemeMode,
        setIsSearchOpen,
        setIsLogoViewerOpen,
        updateUserProfile,
        toggleRecommendation,
        addTestResult,
        addInterviewEvaluation,
        updateResumeAnalysis,
        showToast,
        removeToast,
        recalculateOverallReadiness
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
