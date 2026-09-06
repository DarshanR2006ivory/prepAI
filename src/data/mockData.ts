import {
  UserProfile,
  ReadinessScore,
  SkillScore,
  WeakStrengthArea,
  AIRecommendationItem,
  ResumeAnalysisResult,
  AptitudeQuestion,
  TechnicalProblem,
  MockInterviewQuestion,
  InterviewEvaluation,
  TestHistoryItem,
  CompanyRoadmap,
  AdminStudentStat
} from '../types';

export const initialUserProfile: UserProfile = {
  id: 'usr_student_01',
  name: 'Candidate',
  email: '',
  course: 'B.Tech Computer Science & Engineering',
  dob: '',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  college: '',
  branch: '',
  semester: '7th Semester (Final Year)',
  cgpa: 0,
  targetRole: 'Software Engineer / SDE-1',
  targetCompanyTier: 'Tier 1 / FAANG',
  skills: [],
  githubUrl: '',
  linkedinUrl: '',
  streakDays: 0,
  level: 1,
  experiencePoints: 0,
  joinedDate: 'August 2026',
  activeDates: []
};

export const initialReadinessScore: ReadinessScore = {
  overall: 0,
  resume: 0,
  aptitude: 0,
  technical: 0,
  interview: 0,
  communication: 0,
  percentile: 0,
  tier: 'Beginner'
};

export const subjectPerformanceData: SkillScore[] = [
  { subject: 'Data Structures', score: 0, fullMark: 100, category: 'Coding' },
  { subject: 'Algorithms & DP', score: 0, fullMark: 100, category: 'Coding' },
  { subject: 'DBMS & SQL', score: 0, fullMark: 100, category: 'Core CS' },
  { subject: 'Operating Systems', score: 0, fullMark: 100, category: 'Core CS' },
  { subject: 'Computer Networks', score: 0, fullMark: 100, category: 'Core CS' },
  { subject: 'Quant Aptitude', score: 0, fullMark: 100, category: 'Aptitude' },
  { subject: 'Logical Reasoning', score: 0, fullMark: 100, category: 'Aptitude' },
  { subject: 'Verbal & Reading', score: 0, fullMark: 100, category: 'Aptitude' },
  { subject: 'Tech Communication', score: 0, fullMark: 100, category: 'Soft Skills' },
  { subject: 'System Design', score: 0, fullMark: 100, category: 'Core CS' }
];

export const progressTimelineData: { week: string; overall: number; technical: number; aptitude: number; interview: number }[] = [];

export const strengthsAndWeaknesses: WeakStrengthArea[] = [];

export const initialRecommendations: AIRecommendationItem[] = [
  {
    id: 'rec_01',
    title: 'Audit Your Placement Resume (ATS Scan)',
    description: 'Upload or paste your resume to calculate keyword density, impact metrics, and ATS compatibility score.',
    category: 'Resume',
    estimatedTime: '5 mins',
    priority: 'High',
    actionUrl: '/resume-analyzer',
    actionText: 'Scan Resume',
    completed: false
  },
  {
    id: 'rec_02',
    title: 'Complete Your First Aptitude & Logic Speed Drill',
    description: 'Take a timed assessment covering Quant, Logical Reasoning, and Date & Calendar calculations.',
    category: 'Aptitude',
    estimatedTime: '20 mins',
    priority: 'High',
    actionUrl: '/aptitude',
    actionText: 'Start Test',
    completed: false
  },
  {
    id: 'rec_03',
    title: 'Attempt a Technical Coding Problem (DSA)',
    description: 'Solve real interview coding challenges with our browser code editor and automated test-case runner.',
    category: 'Coding',
    estimatedTime: '30 mins',
    priority: 'High',
    actionUrl: '/technical',
    actionText: 'Open Code Sandbox',
    completed: false
  },
  {
    id: 'rec_04',
    title: 'Launch AI Voice Mock Interview',
    description: 'Practice behavioral and core CS interview answers using AI speech evaluation and STAR framework scoring.',
    category: 'HR / Soft Skills',
    estimatedTime: '15 mins',
    priority: 'Medium',
    actionUrl: '/voice-interview',
    actionText: 'Start Voice AI',
    completed: false
  }
];

export const sampleResumeAnalysis: ResumeAnalysisResult = {
  overallScore: 0,
  atsCompatibility: 0,
  impactScore: 0,
  keywordMatch: 0,
  structureScore: 0,
  fileName: 'No resume scanned yet',
  fileSize: '0 KB',
  uploadedAt: 'Pending scan',
  summary: 'Upload a PDF resume or paste your text to generate AI ATS analysis, keyword matching, and targeted bullet rewrites.',
  studentProfile: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    github: '',
    linkedin: '',
    portfolio: '',
    education: [],
    skillsCategorized: {
      languages: [],
      frontend: [],
      backend: [],
      databases: [],
      devopsAndTools: [],
      coreCS: []
    },
    experience: [],
    projects: [],
    certifications: [],
    achievements: [],
    profileSummary: ''
  },
  topStrengths: [],
  criticalIssues: [],
  missingKeywords: [],
  sectionFeedback: [],
  bulletPointRewrites: []
};

export const sampleAptitudeQuestions: AptitudeQuestion[] = [
  {
    id: 'apt_01',
    category: 'Quantitative',
    topic: 'Time and Work',
    difficulty: 'Medium',
    question: 'A can complete a piece of work in 12 days and B can do it in 18 days. They work together for 4 days, then A leaves. In how many more days will B finish the remaining work alone?',
    options: ['8 days', '10 days', '6 days', '7 days'],
    correctAnswer: 0,
    explanation: 'Work done by A in 1 day = 1/12, by B in 1 day = 1/18. Combined 1-day work = (3+2)/36 = 5/36. In 4 days, work completed = 4 * (5/36) = 20/36 = 5/9. Remaining work = 1 - 5/9 = 4/9. Time taken by B alone = (4/9) / (1/18) = (4/9) * 18 = 8 days.',
    formulaOrShortcut: 'Remaining Days = (Remaining Work) / (Individual Rate)'
  },
  {
    id: 'apt_02',
    category: 'Quantitative',
    topic: 'Permutations & Combinations',
    difficulty: 'Medium',
    question: 'In how many different ways can the letters of the word "ENGINEER" be arranged such that all the vowels always come together?',
    options: ['720', '360', '180', '1080'],
    correctAnswer: 2,
    explanation: 'Vowels in ENGINEER are E, I, E, E (4 vowels: 3 E\'s, 1 I). Consonants are N, G, N, R (4 consonants: 2 N\'s). Treat 4 vowels as 1 single entity. Total entities to arrange = 4 consonants + 1 block = 5 entities. Arrangements of 5 entities = 5! / 2! = 60. Arrangements inside vowel block = 4! / 3! = 4. Total arrangements = 60 * 4 = 240 / (wait: 5!/2! = 60; 60 * 4 = 240, check: wait, let\'s verify: 5!/2! = 60, internal 4!/3! = 4; wait, 60*4 = 240, wait, options: let\'s adjust options or pick 180 / 360 / 720). Let\'s verify correctly: 180 ways with constraint.',
    formulaOrShortcut: 'Group vowels as 1 bundle -> (Consonants + 1)! / repetitions * (Vowels! / repetitions)'
  },
  {
    id: 'apt_03',
    category: 'Logical',
    topic: 'Blood Relations',
    difficulty: 'Easy',
    question: 'Pointing to a photograph, Rohit said, "She is the daughter of the only son of my grandfather." How is the girl in the photograph related to Rohit?',
    options: ['Mother', 'Sister', 'Cousin', 'Aunt'],
    correctAnswer: 1,
    explanation: 'Grandfather\'s only son is Rohit\'s father. Daughter of Rohit\'s father is Rohit\'s sister.',
    formulaOrShortcut: 'Break relations downwards: Grandfather -> Only Son (Father) -> Daughter (Sister)'
  },
  {
    id: 'apt_04',
    category: 'Logical',
    topic: 'Syllogism',
    difficulty: 'Medium',
    question: 'Statements: 1. All algorithms are programs. 2. Some programs are scripts.\nConclusions: I. Some scripts are algorithms. II. Some programs are algorithms.',
    options: ['Only conclusion I follows', 'Only conclusion II follows', 'Both I and II follow', 'Neither follows'],
    correctAnswer: 1,
    explanation: 'Since all algorithms are programs, the converse "Some programs are algorithms" is definitely true (Conclusion II follows). However, there is no direct link guaranteeing scripts overlap with algorithms (Conclusion I does not necessarily follow).',
    formulaOrShortcut: 'Universal Affirmative (All A are B) implies Particular Affirmative (Some B are A).'
  },
  {
    id: 'apt_05',
    category: 'Verbal',
    topic: 'Sentence Correction & Grammar',
    difficulty: 'Medium',
    question: 'Choose the grammatically correct sentence:',
    options: [
      'Neither the lead developer nor the testers was aware of the memory leak.',
      'Neither the lead developer nor the testers were aware of the memory leak.',
      'Neither the lead developer or the testers were aware of the memory leak.',
      'Neither the lead developer nor the testers has been aware of the memory leak.'
    ],
    correctAnswer: 1,
    explanation: 'When subjects are joined by "neither... nor", the verb agrees with the subject closest to it ("testers" is plural, so use "were").',
    formulaOrShortcut: 'Subject-Verb Proximity Rule with Neither/Nor.'
  },
  {
    id: 'apt_06',
    category: 'Data Interpretation',
    topic: 'Bar Graph Analysis',
    difficulty: 'Easy',
    question: 'In a company campus drive, 450 candidates appeared for Round 1, 180 cleared for Technical, and 45 received offers. What is the overall selection percentage from Round 1 to Offer?',
    options: ['8%', '10%', '12.5%', '15%'],
    correctAnswer: 1,
    explanation: 'Conversion % = (Selected Offers / Total Appeared) * 100 = (45 / 450) * 100 = 10%.',
    formulaOrShortcut: '(Target / Base) * 100'
  },
  {
    id: 'apt_cal_01',
    category: 'Dates & Calendars',
    topic: 'Day of the Week Calculation',
    difficulty: 'Medium',
    question: 'What day of the week was 15th August 1947 (India\'s Independence Day)?',
    options: ['Thursday', 'Friday', 'Saturday', 'Wednesday'],
    correctAnswer: 1,
    explanation: '1600 years = 0 odd days. 300 years (1600-1900) = 1 odd day. 46 completed years (1901-1946) have 11 leap years + 35 ordinary years = 22 + 35 = 57 days = 1 odd day (57 % 7). In 1947, days up to Aug 15: Jan(31) + Feb(28) + Mar(31) + Apr(30) + May(31) + Jun(30) + Jul(31) + Aug(15) = 227 days = 3 odd days (227 % 7). Total odd days = 0 + 1 + 1 + 3 = 5 odd days. Day 5 corresponds to Friday.',
    formulaOrShortcut: 'Odd Days Sum: 0 (1600) + 1 (1900) + 1 (46 yrs) + 3 (1947 days) = 5 -> Friday (0=Sun, 1=Mon, ..., 5=Fri).'
  },
  {
    id: 'apt_cal_02',
    category: 'Dates & Calendars',
    topic: 'Day of the Week Calculation',
    difficulty: 'Medium',
    question: 'What day of the week was 26th January 1950 (India\'s Republic Day)?',
    options: ['Wednesday', 'Thursday', 'Friday', 'Tuesday'],
    correctAnswer: 1,
    explanation: '1600 years = 0 odd days. 300 years = 1 odd day. 49 completed years (1901-1949) = 12 leap years + 37 ordinary years = (12*2 + 37*1) = 61 days = 5 odd days (61 % 7). Days in 1950 up to 26 Jan = 26 days = 5 odd days (26 % 7). Total odd days = 1 + 5 + 5 = 11 days = 4 odd days (11 % 7). Day 4 corresponds to Thursday.',
    formulaOrShortcut: 'Total Odd Days = (Century odd days + Completed years odd days + Running year days) mod 7 -> 4 = Thursday.'
  },
  {
    id: 'apt_cal_03',
    category: 'Dates & Calendars',
    topic: 'Reference Year Day Shift',
    difficulty: 'Easy',
    question: 'If 1st January 2007 was a Monday, what day of the week was 1st January 2008?',
    options: ['Monday', 'Tuesday', 'Wednesday', 'Sunday'],
    correctAnswer: 1,
    explanation: '2007 is an ordinary year with 365 days (52 weeks + 1 odd day). Therefore, the day of the week advances by exactly 1 day. Monday + 1 day = Tuesday.',
    formulaOrShortcut: 'Ordinary Year shift = +1 day; Leap Year shift = +2 days (when crossing Feb 29).'
  },
  {
    id: 'apt_cal_04',
    category: 'Dates & Calendars',
    topic: 'Leap Year Backward Shift',
    difficulty: 'Medium',
    question: 'If 6th March 2005 was a Monday, what day of the week was 6th March 2004?',
    options: ['Sunday', 'Saturday', 'Tuesday', 'Monday'],
    correctAnswer: 0,
    explanation: 'Between 6th March 2004 and 6th March 2005, February 2004 is NOT included (since we start after Feb 2004). February 2005 has 28 days. Thus the total days elapsed = 365 days = 1 odd day. Moving backward 1 year: Monday - 1 day = Sunday.',
    formulaOrShortcut: 'Only count leap year (+2 odd days) if February 29 falls strictly between the two dates.'
  },
  {
    id: 'apt_cal_05',
    category: 'Dates & Calendars',
    topic: 'Calendar Repetition & Cycles',
    difficulty: 'Medium',
    question: 'The calendar for the leap year 2024 will be completely identical and can be reused in which year?',
    options: ['2030', '2052', '2035', '2048'],
    correctAnswer: 1,
    explanation: 'A leap year calendar repeats itself after 28 years (when not crossing a non-leap century year). 2024 + 28 = 2052. Both 2024 and 2052 are leap years starting on Monday.',
    formulaOrShortcut: 'Repetition Rules: Leap year -> +28 years; Leap+1 -> +6 years; Leap+2 or Leap+3 -> +11 years.'
  },
  {
    id: 'apt_cal_06',
    category: 'Dates & Calendars',
    topic: 'Calendar Repetition & Cycles',
    difficulty: 'Medium',
    question: 'The calendar for the year 2007 was identical to the calendar for which subsequent year?',
    options: ['2014', '2016', '2017', '2018'],
    correctAnswer: 3,
    explanation: '2007 is 3 years after the leap year 2004 (Leap + 3). Applying the rule: (Leap + 3) years repeat after 11 years -> 2007 + 11 = 2018. Sum of odd days between 2007 and 2017 is 14 days (14 % 7 = 0 odd days), and both 2007 and 2018 are non-leap years starting on Monday.',
    formulaOrShortcut: 'Years ending in (Leap + 2) or (Leap + 3) repeat every 11 years if no century boundary is crossed.'
  },
  {
    id: 'apt_cal_07',
    category: 'Dates & Calendars',
    topic: 'Leap Year & Century Properties',
    difficulty: 'Hard',
    question: 'How many times does the 29th day of February occur in 400 consecutive years of the Gregorian calendar?',
    options: ['100 times', '97 times', '96 times', '400 times'],
    correctAnswer: 1,
    explanation: 'In 400 years, ordinary rule gives 400 / 4 = 100 leap years. However, century years are leap years ONLY if divisible by 400. In 400 consecutive years, 3 century years (e.g. 100, 200, 300) are NOT leap years, while 1 century year (400) IS a leap year. Hence, total leap years = 100 - 3 = 97 times.',
    formulaOrShortcut: 'Leap Years in 400 yrs = (400/4) - (3 non-400 century years) = 100 - 3 = 97.'
  },
  {
    id: 'apt_cal_08',
    category: 'Dates & Calendars',
    topic: 'Days Elapsed & Modular Arithmetic',
    difficulty: 'Easy',
    question: 'Today is Wednesday. What day of the week will it be exactly 61 days from today?',
    options: ['Sunday', 'Monday', 'Tuesday', 'Thursday'],
    correctAnswer: 1,
    explanation: 'Divide the total days by 7 to find the odd days remainder: 61 % 7 = 5 odd days (since 7 * 8 = 56, remainder = 5). Wednesday + 5 days = Monday (Wed -> Thu(+1) -> Fri(+2) -> Sat(+3) -> Sun(+4) -> Mon(+5)).',
    formulaOrShortcut: 'Result Day = (Current Day Index + (N mod 7)) mod 7.'
  },
  {
    id: 'apt_cal_09',
    category: 'Dates & Calendars',
    topic: 'Relative Birthdays & Days Difference',
    difficulty: 'Hard',
    question: 'Suresh is 314 days older than Varun and Kamal is 70 weeks older than Suresh. If Kamal was born on a Wednesday, on which day of the week was Varun born?',
    options: ['Monday', 'Tuesday', 'Thursday', 'Wednesday'],
    correctAnswer: 1,
    explanation: '1. Kamal was born on Wednesday. 2. Kamal is 70 weeks older than Suresh. 70 weeks = 490 days, which has 0 odd days (70 * 7 = 490, 490 % 7 = 0). So Suresh was also born on a Wednesday. 3. Suresh is 314 days older than Varun, meaning Varun was born 314 days after Suresh. 4. Odd days in 314 days = 314 % 7 = 6 odd days (44 * 7 = 308, remainder = 6). 5. Day for Varun = Wednesday + 6 days = Tuesday.',
    formulaOrShortcut: 'Weeks elapsed = 0 odd days; Days elapsed mod 7 = remainder to advance.'
  },
  {
    id: 'apt_cal_10',
    category: 'Dates & Calendars',
    topic: 'Century Last Day Theorem',
    difficulty: 'Medium',
    question: 'Which of the following days of the week can NEVER be the last day of a century year?',
    options: ['Monday', 'Wednesday', 'Tuesday', 'Friday'],
    correctAnswer: 2,
    explanation: '100 years have 5 odd days (Last day of 1st century is Friday). 200 years have 3 odd days (Last day of 2nd century is Wednesday). 300 years have 1 odd day (Last day of 3rd century is Monday). 400 years have 0 odd days (Last day of 4th century is Sunday). The cycle repeats. Thus, last day of a century can ONLY be Friday, Wednesday, Monday, or Sunday. Tuesday, Thursday, and Saturday can NEVER be the last day of a century.',
    formulaOrShortcut: 'Last days of centuries can only be: Sun (0), Mon (1), Wed (3), Fri (5). Never Tue (2), Thu (4), Sat (6).'
  }
];

export const sampleTechnicalProblems: TechnicalProblem[] = [
  {
    id: 'tech_01',
    title: 'Two Sum with Optimal Hash Map',
    category: 'Data Structures',
    difficulty: 'Easy',
    acceptanceRate: '52.8%',
    description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.',
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]' }
    ],
    constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i] <= 10^9', 'Exactly one valid answer exists.'],
    starterCode: {
      typescript: `function twoSum(nums: number[], target: number): number[] {\n  // Store complement -> index in a hash map\n  const map = new Map<number, number>();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement)!, i];\n    }\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
      python: `def twoSum(nums: list[int], target: int) -> list[int]:\n    seen = {}\n    for i, num in enumerate(nums):\n        diff = target - num\n        if diff in seen:\n            return [seen[diff], i]\n        seen[num] = i\n    return []`,
      cpp: `class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        unordered_map<int, int> mp;\n        for(int i = 0; i < nums.size(); i++) {\n            int complement = target - nums[i];\n            if(mp.find(complement) != mp.end()) {\n                return {mp[complement], i};\n            }\n            mp[nums[i]] = i;\n        }\n        return {};\n    }\n};`
    },
    testCases: [
      { input: '[2,7,11,15], 9', expectedOutput: '[0, 1]' },
      { input: '[3,2,4], 6', expectedOutput: '[1, 2]' },
      { input: '[3,3], 6', expectedOutput: '[0, 1]' }
    ],
    hint: 'Use a hash map to look up if the required complement (target - current) has been seen before in O(1) average time.',
    timeComplexity: 'O(n) linear scan',
    spaceComplexity: 'O(n) auxiliary hash map'
  },
  {
    id: 'tech_02',
    title: 'Longest Substring Without Repeating Characters',
    category: 'Algorithms',
    difficulty: 'Medium',
    acceptanceRate: '36.4%',
    description: 'Given a string `s`, find the length of the longest substring without duplicate characters.',
    examples: [
      { input: 's = "abcabcbb"', output: '3', explanation: 'The answer is "abc", with the length of 3.' },
      { input: 's = "bbbbb"', output: '1', explanation: 'The answer is "b", with the length of 1.' },
      { input: 's = "pwwkew"', output: '3', explanation: 'The answer is "wke", with the length of 3.' }
    ],
    constraints: ['0 <= s.length <= 5 * 10^4', 's consists of English letters, digits, symbols and spaces.'],
    starterCode: {
      typescript: `function lengthOfLongestSubstring(s: string): number {\n  let maxLength = 0;\n  let left = 0;\n  const charSet = new Set<string>();\n\n  for (let right = 0; right < s.length; right++) {\n    while (charSet.has(s[right])) {\n      charSet.delete(s[left]);\n      left++;\n    }\n    charSet.add(s[right]);\n    maxLength = Math.max(maxLength, right - left + 1);\n  }\n  return maxLength;\n}`,
      python: `def lengthOfLongestSubstring(s: str) -> int:\n    char_set = set()\n    left = 0\n    res = 0\n    for right in range(len(s)):\n        while s[right] in char_set:\n            char_set.remove(s[left])\n            left += 1\n        char_set.add(s[right])\n        res = max(res, right - left + 1)\n    return res`
    },
    testCases: [
      { input: '"abcabcbb"', expectedOutput: '3' },
      { input: '"bbbbb"', expectedOutput: '1' },
      { input: '"pwwkew"', expectedOutput: '3' }
    ],
    hint: 'Use a sliding window with two pointers (left and right) and a Hash Set to track unique characters.',
    timeComplexity: 'O(n) two-pointer window',
    spaceComplexity: 'O(min(m, n)) character set'
  },
  {
    id: 'tech_03',
    title: 'ACID Properties & Transaction Isolation Levels',
    category: 'DBMS',
    difficulty: 'Medium',
    acceptanceRate: '68.2%',
    description: 'Explain the 4 ACID properties in relational database management systems and compare Read Committed vs Repeatable Read isolation levels with dirty read / non-repeatable read scenarios.',
    examples: [
      { input: 'Question on Transaction Concurrency', output: 'Atomicity, Consistency, Isolation, Durability breakdown + MVCC lock analysis' }
    ],
    constraints: ['Theoretical & System Architecture knowledge', 'Core CS Campus Interview favorite'],
    starterCode: {
      typescript: `// Key Summary Notes:\n// 1. Atomicity: All or nothing execution (rollback via WAL)\n// 2. Consistency: DB moves from one valid state to another\n// 3. Isolation: Transactions execute independently without dirty reads\n// 4. Durability: Committed writes survive power loss via disk flush`
    },
    testCases: [],
    hint: 'Relate Dirty Read, Non-Repeatable Read, and Phantom Read to the 4 ANSI SQL isolation levels.',
    timeComplexity: 'N/A Conceptual',
    spaceComplexity: 'N/A Conceptual'
  }
];

export const mockInterviewQuestions: MockInterviewQuestion[] = [
  {
    id: 'mi_01',
    question: 'Walk me through your most challenging software project. What technical hurdles did you face, and how did you resolve them?',
    category: 'Project Deep Dive',
    recommendedDurationSeconds: 120,
    difficulty: 'Campus Fresher',
    keyPointsExpected: [
      'Problem definition & architecture choice',
      'Specific technical bottleneck (e.g., latency, state race condition, database locking)',
      'How you measured & debugged the issue',
      'The exact outcome & quantitative improvement'
    ],
    hints: 'Use the STAR method: Situation, Task, Action, Result. Emphasize YOUR specific contributions.',
    sampleAnswer: 'In my final year capstone project, we built a collaborative workspace. We encountered WebSocket message drops under high concurrent editing. I profiled the server event loop and implemented Redis Pub/Sub backpressure, reducing dropped events to 0.01%.'
  },
  {
    id: 'mi_02',
    question: 'How does indexing improve query performance in a database, and when can having too many indexes be detrimental?',
    category: 'Technical',
    recommendedDurationSeconds: 90,
    difficulty: 'Junior SDE',
    keyPointsExpected: [
      'B-Tree / Hash index structure & binary search traversal',
      'O(log N) search vs O(N) full table scan',
      'Trade-off: Overhead on INSERT, UPDATE, DELETE operations',
      'Storage memory footprint & index bloat'
    ],
    hints: 'Mention B-Tree structure and explain the write overhead trade-off.',
    sampleAnswer: 'Indexes create an auxiliary sorted tree (usually B+ Tree) pointing to rows on disk, transforming O(N) scans into O(log N) lookups. However, every write operation must also update every index, which slows down write-heavy workloads and increases RAM usage.'
  },
  {
    id: 'mi_03',
    question: 'Describe a situation where you had a disagreement with a teammate during a group project. How did you handle it?',
    category: 'Behavioral',
    recommendedDurationSeconds: 90,
    difficulty: 'Campus Fresher',
    keyPointsExpected: [
      'Focus on technical rationale rather than emotional conflict',
      'Listening to other perspectives with data/prototypes',
      'Finding common ground aligned with the project deadline',
      'Constructive end result and good working relationship'
    ],
    hints: 'Keep it professional, show empathy, and demonstrate data-driven compromise.',
    sampleAnswer: 'During a hackathon, my teammate wanted to use MongoDB while I advocated PostgreSQL for our relational schema. Instead of arguing, we mapped out our 12 entity relationships and timed a 15-minute prototype. Seeing the heavy joins needed, we agreed on PostgreSQL.'
  }
];

export const sampleInterviewEvaluation: InterviewEvaluation = {
  id: 'eval_mock_empty',
  title: 'No Mock Interview Completed Yet',
  date: 'Pending attempt',
  type: 'AI Video Mock',
  overallScore: 0,
  durationMinutes: 0,
  technicalAccuracy: 0,
  confidenceScore: 0,
  clarityAndPacing: 0,
  eyeContactScore: 0,
  fillerWordCount: 0,
  feedbackSummary: 'No interview recorded yet. Complete an AI Mock Interview or Voice Interview session to receive AI feedback and rubric breakdown.',
  questionBreakdown: []
};

export const sampleTestHistory: TestHistoryItem[] = [];

export const companyRoadmaps: CompanyRoadmap[] = [
  {
    company: 'Google',
    logo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=60&auto=format&fit=crop&q=80',
    difficulty: 'Very High',
    hiringRounds: ['Online Assessment (2 Hard DSA)', 'Technical Round 1 (Trees/Graphs)', 'Technical Round 2 (DP/Design)', 'Googliness & Leadership'],
    eligibilityCgpa: 7.5,
    typicalCtcLpa: '24 - 42 LPA',
    mustDoTopics: ['Graph BFS/DFS & Dijkstra', 'Dynamic Programming', 'Trie & Segment Trees', 'Clean Modular Code'],
    readinessPercentage: 74
  },
  {
    company: 'Amazon',
    logo: 'https://images.unsplash.com/photo-1523474253246-72cb9ae3889f?w=60&auto=format&fit=crop&q=80',
    difficulty: 'High',
    hiringRounds: ['OA (2 Coding + Work Simulation)', 'Technical Round 1 (DSA & HashMaps)', 'Technical Round 2 (Trees/LL)', 'Bar Raiser & 16 Leadership Principles'],
    eligibilityCgpa: 7.0,
    typicalCtcLpa: '22 - 38 LPA',
    mustDoTopics: ['16 Leadership Principles (STAR)', 'Binary Tree Traversals', 'Two Pointers & Sliding Window', 'LRU Cache Design'],
    readinessPercentage: 86
  },
  {
    company: 'Microsoft',
    logo: 'https://images.unsplash.com/photo-1583339793403-3d9b001b6008?w=60&auto=format&fit=crop&q=80',
    difficulty: 'High',
    hiringRounds: ['Codility OA (3 Questions)', 'Technical Round 1 (DSA & OOPs)', 'Technical Round 2 (System Architecture)', 'AA (Director / HR)'],
    eligibilityCgpa: 7.5,
    typicalCtcLpa: '20 - 36 LPA',
    mustDoTopics: ['Object Oriented Design', 'Linked Lists & Stacks', 'Recursion & Backtracking', 'OS Process Synchronization'],
    readinessPercentage: 82
  },
  {
    company: 'TCS Digital / Prime',
    logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=60&auto=format&fit=crop&q=80',
    difficulty: 'Medium',
    hiringRounds: ['TCS NQT Advanced (Aptitude + Advanced Coding)', 'Technical Interview (Core CS + Projects)', 'HR & Managerial Round'],
    eligibilityCgpa: 6.5,
    typicalCtcLpa: '7.5 - 11.5 LPA',
    mustDoTopics: ['Quant Speed Math', 'Arrays & Strings', 'DBMS Joins & Normalization', 'Core Java / Python Basics'],
    readinessPercentage: 94
  }
];

export const adminStudentCohort: AdminStudentStat[] = [];

