export interface UserProfile {
  id: string;
  name: string;
  email: string;
  course?: string;
  dob?: string;
  avatar: string;
  college: string;
  branch: string;
  semester: string;
  cgpa: number;
  targetRole: string;
  targetCompanyTier: 'Tier 1 / FAANG' | 'Product Unicorns' | 'Fintech' | 'Mass IT / Service';
  skills: string[];
  githubUrl: string;
  linkedinUrl: string;
  streakDays: number;
  level: number;
  experiencePoints: number;
  joinedDate: string;
  lastActiveDate?: string;
  activeDates?: string[];
}

export interface ReadinessScore {
  overall: number; // 0-100
  resume: number;
  aptitude: number;
  technical: number;
  interview: number;
  communication: number;
  percentile: number;
  tier: 'Placement Ready (Top 10%)' | 'Strong Contender' | 'Needs Targeted Prep' | 'Beginner';
}

export interface SkillScore {
  subject: string;
  score: number;
  fullMark: number;
  category: 'Aptitude' | 'Core CS' | 'Coding' | 'Soft Skills';
}

export interface WeakStrengthArea {
  topic: string;
  type: 'strength' | 'weakness';
  scorePercent: number;
  category: string;
  recommendation: string;
}

export interface AIRecommendationItem {
  id: string;
  title: string;
  description: string;
  category: 'Coding' | 'System Design' | 'Aptitude' | 'HR / Soft Skills' | 'Resume';
  estimatedTime: string;
  priority: 'High' | 'Medium' | 'Low';
  actionUrl: string;
  actionText: string;
  completed: boolean;
}

export interface StructuredStudentProfile {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  portfolio: string;
  education: {
    degree: string;
    branch: string;
    institution: string;
    year: string;
    cgpa: string;
    coursework?: string[];
  }[];
  skillsCategorized: {
    languages: string[];
    frontend: string[];
    backend: string[];
    databases: string[];
    devopsAndTools: string[];
    coreCS: string[];
  };
  experience: {
    role: string;
    company: string;
    duration: string;
    location?: string;
    highlights: string[];
  }[];
  projects: {
    title: string;
    techStack: string[];
    description: string;
    metrics: string;
  }[];
  certifications: {
    name: string;
    issuer: string;
    year?: string;
  }[];
  achievements: string[];
  profileSummary: string;
}

export interface ResumeAnalysisResult {
  overallScore: number; // 0-100
  atsCompatibility: number;
  impactScore: number;
  keywordMatch: number;
  structureScore: number;
  fileName: string;
  fileSize: string;
  uploadedAt: string;
  summary: string;
  topStrengths: string[];
  criticalIssues: string[];
  missingKeywords: { keyword: string; importance: 'Critical' | 'Recommended'; category: string }[];
  sectionFeedback: {
    section: string;
    score: number;
    feedback: string;
    status: 'good' | 'warning' | 'needs_improvement';
  }[];
  bulletPointRewrites: {
    original: string;
    improved: string;
    reason: string;
  }[];
  studentProfile?: StructuredStudentProfile;
}

export interface AptitudeQuestion {
  id: string;
  category: 'Quantitative' | 'Logical' | 'Verbal' | 'Data Interpretation' | 'Dates & Calendars';
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  formulaOrShortcut?: string;
}

export interface TechnicalProblem {
  id: string;
  title: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  acceptanceRate: string;
  description: string;
  examples: { input: string; output: string; explanation?: string }[];
  constraints: string[];
  starterCode: Record<string, string>; // language -> code
  testCases: { input: string; expectedOutput: string; isHidden?: boolean }[];
  hint?: string;
  hints?: string[];
  timeLimit?: string;
  timeComplexity: string;
  spaceComplexity: string;
}

export interface MockInterviewQuestion {
  id: string;
  question: string;
  category: 'Technical' | 'Behavioral' | 'Project Deep Dive' | 'Situational';
  recommendedDurationSeconds: number;
  keyPointsExpected: string[];
  difficulty: 'Junior SDE' | 'Mid SDE' | 'Campus Fresher';
  hints: string;
  sampleAnswer: string;
}

export interface InterviewEvaluation {
  id: string;
  title: string;
  date: string;
  type: 'AI Video Mock' | 'Voice Screen' | 'Technical Live' | 'HR Round';
  overallScore: number;
  durationMinutes: number;
  technicalAccuracy: number;
  confidenceScore: number;
  clarityAndPacing: number;
  eyeContactScore?: number;
  fillerWordCount: number;
  feedbackSummary: string;
  questionBreakdown: {
    question: string;
    userTranscript: string;
    score: number;
    positives: string[];
    improvements: string[];
  }[];
}

export interface TestHistoryItem {
  id: string;
  testName: string;
  module: 'Aptitude' | 'Technical' | 'AI Mock Interview' | 'Voice Interview' | 'Resume Scan';
  date: string;
  score: number;
  totalScore: number;
  percentage: number;
  duration: string;
  status: 'Passed' | 'Good' | 'Needs Practice' | 'Excellent';
  detailsUrl?: string;
}

export interface CompanyRoadmap {
  company: string;
  logo: string;
  difficulty: 'High' | 'Very High' | 'Medium';
  hiringRounds: string[];
  eligibilityCgpa: number;
  typicalCtcLpa: string;
  mustDoTopics: string[];
  readinessPercentage: number;
}

export interface RealWorldJobVacancy {
  id: string;
  company: string;
  logo: string;
  role: string;
  tier: 'Tier 1 Tech / FAANG' | 'FinTech / High Frequency' | 'Product Unicorns' | 'Mass IT Services';
  location: string;
  jobType: 'Full-Time (2026 Batch)' | 'Internship + PPO' | 'Off-Campus Drive' | 'Specialist Track';
  batchEligibility: string;
  minCgpa: number;
  packageCtcLpa: string;
  applicationStatus: 'Actively Hiring' | 'Drive Live' | 'Applications Opening Soon' | 'Priority On-Campus';
  deadline: string;
  skillsRequired: string[];
  hiringRounds: string[];
  matchScore: number;
  whyYouMatch: string;
  missingSkills?: string[];
  applicationUrl: string;
}

export interface AdminStudentStat {
  id: string;
  name: string;
  rollNo: string;
  branch: string;
  cgpa: number;
  placementScore: number;
  status: 'Ready' | 'In Progress' | 'At Risk' | 'Placed';
  companyOffers?: string[];
  testsTaken: number;
  mockInterviewsCompleted: number;
  lastActive: string;
}
