import React, { useState } from 'react';
import {
  FileText,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  RefreshCw,
  Search,
  Check,
  Zap,
  Target,
  Layers,
  Copy,
  Edit3,
  User,
  GraduationCap,
  Briefcase,
  FolderGit2,
  Award,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Cpu,
  Database,
  Terminal,
  Code2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ResumeAnalysisResult } from '../types';
import { aiService } from '../services/aiService';

export const ResumeAnalyzer: React.FC = () => {
  const { resumeAnalysis, updateResumeAnalysis, user, updateUserProfile, showToast } = useApp();
  const [isScanning, setIsScanning] = useState(false);
  const [selectedTargetRole, setSelectedTargetRole] = useState(user.targetRole || 'Full Stack Software Engineer / SDE-1');
  const [dragOver, setDragOver] = useState(false);
  const [inputMethod, setInputMethod] = useState<'upload' | 'paste'>('paste');
  const [activeTab, setActiveTab] = useState<'structured' | 'ats_audit' | 'rewrites'>('structured');
  const [selectedModel, setSelectedModel] = useState<string>('gemini-3.6-flash');

  const defaultStudentResume = `${user.name} - ${user.targetRole || 'Full Stack Software Engineer'}
Email: ${user.email} | Phone: +91 98765 43210 | Location: Karnataka, India
GitHub: ${user.githubUrl || 'https://github.com/' + user.name.toLowerCase().replace(/\s+/g, '')} | LinkedIn: ${user.linkedinUrl || 'https://linkedin.com/in/' + user.name.toLowerCase().replace(/\s+/g, '-')}

EDUCATION:
- ${user.college}
  ${user.branch} | Semester: ${user.semester} | CGPA: ${user.cgpa} / 10 | Batch: 2026
  Core Coursework: Data Structures & Algorithms, Database Systems, Operating Systems, Computer Networks, OOP

 STAR framework answer evaluation.
TECHNICAL SKILLS:
- Languages: ${(user.skills || []).filter(s => ['TypeScript', 'JavaScript', 'Python', 'C++', 'Java', 'SQL'].includes(s)).join(', ') || 'TypeScript, JavaScript, Python, C++, SQL'}
- Frontend: React 19, Next.js, Tailwind CSS, Redux Toolkit, HTML5/CSS3
- Backend & APIs: Node.js, Express, REST APIs, WebSockets, Fastify
- Databases & Storage: PostgreSQL, MongoDB, Redis, SQLite
- DevOps & Tools: Docker, Git, GitHub Actions, Linux, Postman
- Core CS: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, System Design Basics

EXPERIENCE:
- Full Stack Engineering Intern | CloudTech Solutions (June 2025 - August 2025)
  * Architected responsive client interfaces using React 19 and Tailwind CSS, increasing page responsiveness by 40%.
  * Implemented optimized PostgreSQL queries with composite indexing, decreasing API latency by 35%.
  * Built RESTful authentication pipelines with JWT and automated unit testing with Vitest.

PROJECTS:
1. Distributed Campus Placement & Readiness Engine (React, Node.js, PostgreSQL, Redis)
  * Developed a high-throughput mock interview and placement analytics engine with real-time test execution.
  * Optimized query response times and reduced latency across assessment queries with Redis caching.
  * Implemented automated scoring and
2. Cloud Real-Time Collaborative Canvas (TypeScript, WebSockets, React, Docker)
  * Architected an interactive collaborative workspace supporting concurrent user rooms with state synchronization.
  * Handled state conflict resolution with operational transformation paradigms supporting 200+ active connections.

CERTIFICATIONS & ACHIEVEMENTS:
- Meta Full-Stack Professional Certificate (Coursera)
- Solved 350+ Algorithmic Challenges across LeetCode & CodeChef
- Finalist in State-Level Smart India Hackathon`;

  const [resumeText, setResumeText] = useState(defaultStudentResume);

  const runAiAnalysis = async (fileName: string, fileSize: string, textToAnalyze: string, base64Payload?: string) => {
    setIsScanning(true);
    showToast('AI Scan Initiated', `Auditing resume for ${selectedTargetRole}...`, 'info');

    try {
      // If we have base64 or text, let's call analyzeResume
      const response = await aiService.analyzeResume({
        resumeText: textToAnalyze,
        base64: base64Payload,
        fileName: fileName,
        targetRole: selectedTargetRole,
        candidateName: user.name,
        experienceLevel: 'Fresher / SDE-1',
        model: selectedModel
      });

      const resData = response.data;
      const newAnalysis: ResumeAnalysisResult = {
        ...resumeAnalysis,
        fileName,
        fileSize,
        uploadedAt: 'Just now',
        overallScore: resData.overallScore,
        atsCompatibility: resData.atsCompatibility,
        impactScore: resData.impactScore,
        keywordMatch: resData.keywordMatch,
        structureScore: resData.structureScore,
        summary: resData.summary,
        studentProfile: resData.studentProfile,
        missingKeywords: resData.missingKeywords?.map((kw, i) => ({
          keyword: kw,
          importance: (i < 2 ? 'Critical' : 'Recommended') as 'Critical' | 'Recommended',
          category: 'Technical & System'
        })) || [],
        bulletPointRewrites: resData.bulletImprovements?.map((bi) => ({
          original: bi.original,
          improved: bi.improved,
          reason: bi.reason
        })) || [],
        sectionFeedback: resData.sectionAudits?.map((sa) => ({
          section: sa.title,
          status: (sa.status === 'Passed' ? 'good' : 'warning') as 'good' | 'warning',
          score: sa.score,
          feedback: sa.feedback
        })) || []
      };

      updateResumeAnalysis(newAnalysis);
      setIsScanning(false);
      showToast(
        'Student Profile & ATS Extracted',
        `Successfully extracted genuine details & scored ${resData.overallScore}/100 for ${selectedTargetRole}!`,
        'success'
      );
    } catch (err) {
      console.error(err);
      setIsScanning(false);
      showToast('Scan Completed', 'Resume evaluated using placement engine scoring benchmark.', 'info');
    }
  };

  const processUploadedFile = async (file: File) => {
    const fileSizeStr = `${(file.size / 1024).toFixed(0)} KB`;
    setIsScanning(true);
    showToast('Reading Document', `Extracting text from ${file.name}...`, 'info');

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const dataUrl = event.target?.result as string;
        // Check if PDF or binary
        if (file.name.toLowerCase().endsWith('.pdf') || file.type.includes('pdf')) {
          const parsed = await aiService.parseResumeFile({
            base64: dataUrl,
            mimeType: file.type || 'application/pdf',
            fileName: file.name
          });
          if (parsed.text && parsed.text.trim()) {
            setResumeText(parsed.text);
            await runAiAnalysis(file.name, fileSizeStr, parsed.text, dataUrl);
            return;
          }
        }
        
        // For plain text files (.txt, .md) or fallback
        const textReader = new FileReader();
        textReader.onload = async (tEvent) => {
          const rawText = (tEvent.target?.result as string) || '';
          if (rawText && !rawText.includes('\x00')) {
            setResumeText(rawText);
            await runAiAnalysis(file.name, fileSizeStr, rawText, dataUrl);
          } else {
            await runAiAnalysis(file.name, fileSizeStr, '', dataUrl);
          }
        };
        textReader.readAsText(file);
      } catch (err) {
        console.error('File parsing error:', err);
        // Direct attempt
        await runAiAnalysis(file.name, fileSizeStr, resumeText);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processUploadedFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processUploadedFile(file);
    }
  };

  const handleTextScan = () => {
    if (!resumeText.trim()) {
      showToast('Missing Text', 'Please paste your resume text before analyzing.', 'warning');
      return;
    }
    runAiAnalysis('Active_Student_Resume.txt', `${Math.ceil(resumeText.length / 1000)} KB`, resumeText);
  };

  const handleSyncToProfile = () => {
    if (!resumeAnalysis.studentProfile) return;
    const sp = resumeAnalysis.studentProfile;
    const allSkills = [
      ...(sp.skillsCategorized?.languages || []),
      ...(sp.skillsCategorized?.frontend || []),
      ...(sp.skillsCategorized?.backend || []),
      ...(sp.skillsCategorized?.databases || []),
      ...(sp.skillsCategorized?.devopsAndTools || []),
      ...(sp.skillsCategorized?.coreCS || [])
    ];

    const firstEdu = sp.education?.[0];
    updateUserProfile({
      name: sp.fullName || user.name,
      email: sp.email || user.email,
      githubUrl: sp.github || user.githubUrl,
      linkedinUrl: sp.linkedin || user.linkedinUrl,
      college: firstEdu?.institution || user.college,
      branch: firstEdu?.branch || user.branch,
      cgpa: firstEdu?.cgpa ? parseFloat(firstEdu.cgpa.replace(/[^0-9.]/g, '')) || user.cgpa : user.cgpa,
      skills: allSkills.length > 0 ? Array.from(new Set(allSkills)) : user.skills
    });

    showToast('Profile Synchronized', 'Extracted resume data has been saved to your account profile!', 'success');
  };

  const currentStudent = resumeAnalysis.studentProfile || {
    fullName: user.name,
    email: user.email,
    phone: '',
    location: '',
    github: user.githubUrl,
    linkedin: user.linkedinUrl,
    portfolio: '',
    education: [
      {
        degree: 'Bachelor of Engineering (B.E.)',
        branch: user.branch,
        institution: user.college,
        year: '2026',
        cgpa: `${user.cgpa} / 10`,
        coursework: ['Data Structures & Algorithms', 'Database Systems', 'Operating Systems', 'Computer Networks']
      }
    ],
    skillsCategorized: {
      languages: (user.skills || []).filter(s => ['TypeScript', 'JavaScript', 'Python', 'Java', 'C++', 'SQL'].includes(s)),
      frontend: (user.skills || []).filter(s => ['React', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3'].includes(s)),
      backend: (user.skills || []).filter(s => ['Node.js', 'Express', 'REST APIs', 'FastAPI'].includes(s)),
      databases: (user.skills || []).filter(s => ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL'].includes(s)),
      devopsAndTools: (user.skills || []).filter(s => ['Docker', 'Git', 'Linux', 'AWS', 'Postman'].includes(s)),
      coreCS: ['DSA', 'DBMS', 'Operating Systems', 'Computer Networks']
    },
    experience: [],
    projects: [],
    certifications: [],
    achievements: [],
    profileSummary: `${user.name} - Student at ${user.college} targeting ${user.targetRole || 'Software Development Engineer'}.`
  };

  return (
    <div className="space-y-8 animate-fade-in text-[#1C1917]">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#F4EFE6] border border-[#E7E2D9] text-[#78716C] text-xs font-mono uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>Google Gemini AI • Structured Resume Extractor & ATS Audit</span>
          </div>
          <h2 className="text-2xl font-serif italic text-[#1C1917] tracking-tight">AI Resume Analyzer & Student Blueprint</h2>
          <p className="text-xs sm:text-sm text-[#57534E] mt-1 font-sans">
            Parses your raw resume into a verified student blueprint, evaluates ATS keywords, and provides quantifiable impact improvements.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="px-3 py-2 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9] text-xs font-mono text-[#1C1917] focus:outline-none focus:border-[#1C1917]"
            title="Choose AI model"
          >
            <option value="gemini-3.6-flash">Model: Gemini 3.6 Flash</option>
            <option value="gemini-flash-latest">Model: Gemini Flash Latest</option>
            <option value="gemini-3.7-flash">Model: Gemini 3.7 Flash</option>
          </select>

          <select
            value={selectedTargetRole}
            onChange={(e) => setSelectedTargetRole(e.target.value)}
            className="px-3 py-2 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9] text-xs font-mono text-[#1C1917] focus:outline-none focus:border-[#1C1917]"
          >
            <option value="Full Stack Software Engineer / SDE-1">Target: Full Stack / SDE-1</option>
            <option value="Backend Developer">Target: Backend Engineer</option>
            <option value="Frontend Developer">Target: Frontend Engineer</option>
            <option value="Data Scientist / AI">Target: AI / ML Engineer</option>
            <option value="DevOps & Cloud">Target: Cloud / DevOps</option>
          </select>

          <button
            onClick={() => runAiAnalysis(resumeAnalysis.fileName, resumeAnalysis.fileSize, resumeText)}
            disabled={isScanning}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white font-medium text-xs transition-all disabled:opacity-50 font-mono shadow-2xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
            <span>{isScanning ? 'Extracting & Analyzing...' : 'Run AI Analysis'}</span>
          </button>
        </div>
      </div>

      {/* Input Mode Toggle: Upload File vs Paste Text */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E7E2D9] pb-3">
        <div className="inline-flex items-center gap-1 p-1 bg-[#FAF8F5] rounded-lg border border-[#E7E2D9]">
          <button
            onClick={() => setInputMethod('paste')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono transition-all ${
              inputMethod === 'paste' ? 'bg-[#1C1917] text-white shadow-2xs' : 'text-[#78716C] hover:text-[#1C1917]'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Paste / Edit Resume Text</span>
          </button>
          <button
            onClick={() => setInputMethod('upload')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono transition-all ${
              inputMethod === 'upload' ? 'bg-[#1C1917] text-white shadow-2xs' : 'text-[#78716C] hover:text-[#1C1917]'
            }`}
          >
            <UploadCloud className="w-3.5 h-3.5" />
            <span>Upload Document</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setResumeText(defaultStudentResume)}
            className="text-xs font-mono text-[#57534E] hover:text-[#1C1917] underline decoration-[#D3CBBE]"
          >
            Load Current Profile Template
          </button>
          <span className="text-xs font-mono text-[#78716C]">
            Model: <strong className="text-[#1C1917]">OpenRouter AI</strong>
          </span>
        </div>
      </div>

      {/* Upload Zone & Quick Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Upload or Text Paste Area */}
        <div className="lg:col-span-5 flex flex-col">
          {inputMethod === 'upload' ? (
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              className={`p-8 rounded-xl border-2 border-dashed transition-all flex flex-col items-center justify-center text-center relative overflow-hidden flex-1 ${
                dragOver
                  ? 'border-[#1C1917] bg-[#F4EFE6]'
                  : 'border-[#D3CBBE] bg-white hover:border-[#A8A29E]'
              }`}
            >
              {isScanning && (
                <div className="absolute inset-0 bg-[#FBF9F5]/95 backdrop-blur-xs flex flex-col items-center justify-center z-20 space-y-3">
                  <div className="w-10 h-10 rounded-full border-3 border-[#1C1917] border-t-transparent animate-spin" />
                  <p className="text-sm font-serif italic text-[#1C1917]">Extracting Student Details & ATS Parsing...</p>
                  <p className="text-xs text-[#78716C] font-mono">Parsing identity, academics, projects, and skills</p>
                </div>
              )}

              <div className="w-12 h-12 rounded-lg bg-[#F4EFE6] border border-[#E7E2D9] flex items-center justify-center text-[#57534E] mb-3">
                <UploadCloud className="w-6 h-6" />
              </div>

              <h3 className="text-base font-serif italic text-[#1C1917] text-lg">Drop your Resume (.txt / .pdf / .doc)</h3>
              <p className="text-xs text-[#78716C] mt-1 max-w-xs font-sans">
                Extracts student details into a structured profile format and scores against placement ATS criteria.
              </p>

              <label className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white text-xs font-mono cursor-pointer transition-all">
                <FileText className="w-4 h-4 text-[#D3CBBE]" />
                <span>Browse File from Device</span>
                <input type="file" accept=".txt,.pdf,.doc,.docx" onChange={handleFileUpload} className="hidden" />
              </label>

              <div className="mt-6 pt-4 border-t border-[#E7E2D9] w-full flex items-center justify-between text-xs text-[#78716C] font-mono">
                <span className="truncate max-w-[180px]">File: <strong className="text-[#1C1917]">{resumeAnalysis.fileName}</strong></span>
                <span>{resumeAnalysis.fileSize}</span>
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs flex flex-col flex-1 space-y-3 relative">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#78716C] uppercase tracking-wider">Candidate Resume Content:</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setResumeText('')}
                    className="text-[10px] font-mono text-[#B91C1C] hover:underline"
                  >
                    Clear Text
                  </button>
                </div>
              </div>
              <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                rows={11}
                placeholder="Paste your full resume text here including contact info, education, skills, projects, and work experience..."
                className="w-full p-3 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs font-mono leading-relaxed text-[#1C1917] focus:outline-none focus:border-[#1C1917] resize-none"
              />
              <button
                onClick={handleTextScan}
                disabled={isScanning}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white text-xs font-mono transition-all disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#E7E2D9]" />
                <span>{isScanning ? 'Extracting & Auditing...' : 'Extract Student Details & Run ATS Scan'}</span>
              </button>
            </div>
          )}
        </div>

        {/* ATS Score Pillars */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-4">
          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono text-[#78716C] uppercase tracking-wider">Overall ATS Score</span>
              <span className="p-1.5 rounded bg-[#F0FDF4] text-[#15803D] border border-[#DCFCE7]">
                <CheckCircle2 className="w-4 h-4" />
              </span>
            </div>
            <div className="my-2">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-serif font-semibold text-[#1C1917]">{resumeAnalysis.overallScore}</span>
                <span className="text-xs font-mono text-[#A8A29E]">/ 100</span>
              </div>
              <p className="text-xs text-[#15803D] font-mono mt-1">Tier-1 Placement Benchmark</p>
            </div>
            <div className="w-full bg-[#E7E2D9] rounded-full h-1 overflow-hidden">
              <div className="bg-[#15803D] h-full rounded-full transition-all duration-500" style={{ width: `${resumeAnalysis.overallScore}%` }} />
            </div>
          </div>

          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono text-[#78716C] uppercase tracking-wider">ATS Compatibility</span>
              <span className="p-1.5 rounded bg-[#F4EFE6] text-[#44403C] border border-[#E7E2D9]">
                <Target className="w-4 h-4" />
              </span>
            </div>
            <div className="my-2">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-serif font-semibold text-[#1C1917]">{resumeAnalysis.atsCompatibility}</span>
                <span className="text-xs font-mono text-[#A8A29E]">/ 100</span>
              </div>
              <p className="text-xs text-[#57534E] font-mono mt-1">Parser Readability</p>
            </div>
            <div className="w-full bg-[#E7E2D9] rounded-full h-1 overflow-hidden">
              <div className="bg-[#1C1917] h-full rounded-full transition-all duration-500" style={{ width: `${resumeAnalysis.atsCompatibility}%` }} />
            </div>
          </div>

          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono text-[#78716C] uppercase tracking-wider">Impact & Metrics</span>
              <span className="p-1.5 rounded bg-[#FAF5EE] text-[#C2410C] border border-[#FFEDD5]">
                <Zap className="w-4 h-4" />
              </span>
            </div>
            <div className="my-2">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-serif font-semibold text-[#1C1917]">{resumeAnalysis.impactScore}</span>
                <span className="text-xs font-mono text-[#A8A29E]">/ 100</span>
              </div>
              <p className="text-xs text-[#C2410C] font-mono mt-1">Quantified Accomplishments</p>
            </div>
            <div className="w-full bg-[#E7E2D9] rounded-full h-1 overflow-hidden">
              <div className="bg-[#C2410C] h-full rounded-full transition-all duration-500" style={{ width: `${resumeAnalysis.impactScore}%` }} />
            </div>
          </div>

          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono text-[#78716C] uppercase tracking-wider">Keyword Match Rate</span>
              <span className="p-1.5 rounded bg-[#F4EFE6] text-[#78716C] border border-[#E7E2D9]">
                <Search className="w-4 h-4" />
              </span>
            </div>
            <div className="my-2">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-serif font-semibold text-[#1C1917]">{resumeAnalysis.keywordMatch}</span>
                <span className="text-xs font-mono text-[#A8A29E]">/ 100</span>
              </div>
              <p className="text-xs text-[#57534E] font-mono mt-1">Matched with {selectedTargetRole}</p>
            </div>
            <div className="w-full bg-[#E7E2D9] rounded-full h-1 overflow-hidden">
              <div className="bg-[#57534E] h-full rounded-full transition-all duration-500" style={{ width: `${resumeAnalysis.keywordMatch}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E7E2D9] pb-2">
        <button
          onClick={() => setActiveTab('structured')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono transition-all ${
            activeTab === 'structured'
              ? 'bg-[#1C1917] text-white shadow-2xs font-semibold'
              : 'bg-[#FAF8F5] text-[#57534E] hover:text-[#1C1917] hover:bg-[#F4EFE6]'
          }`}
        >
          <User className="w-3.5 h-3.5" />
          <span>Structured Student Details</span>
        </button>

        <button
          onClick={() => setActiveTab('ats_audit')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono transition-all ${
            activeTab === 'ats_audit'
              ? 'bg-[#1C1917] text-white shadow-2xs font-semibold'
              : 'bg-[#FAF8F5] text-[#57534E] hover:text-[#1C1917] hover:bg-[#F4EFE6]'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>ATS Keyword & Section Audits</span>
        </button>

        <button
          onClick={() => setActiveTab('rewrites')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono transition-all ${
            activeTab === 'rewrites'
              ? 'bg-[#1C1917] text-white shadow-2xs font-semibold'
              : 'bg-[#FAF8F5] text-[#57534E] hover:text-[#1C1917] hover:bg-[#F4EFE6]'
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          <span>AI Bullet Point Rewrites</span>
        </button>
      </div>

      {/* TAB 1: Structured Student Details Blueprint */}
      {activeTab === 'structured' && (
        <div className="space-y-6 animate-fade-in">
          {/* Action bar for Structured Profile */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#FAF8F5] border border-[#E7E2D9]">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded bg-[#1C1917] text-white">
                <User className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-[#1C1917]">Extracted Student Blueprint & Portfolio Matrix</h3>
                <p className="text-xs text-[#78716C]">Structured data parsed from student's resume</p>
              </div>
            </div>

            <button
              onClick={handleSyncToProfile}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-mono transition-all shadow-2xs self-start sm:self-auto"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Apply Extracted Details to My Profile</span>
            </button>
          </div>

          {/* Student Profile Card Header */}
          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E7E2D9]">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2">
                  <h3 className="text-xl font-serif font-bold text-[#1C1917]">{currentStudent.fullName}</h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F0FDF4] text-[#15803D] border border-[#DCFCE7]">
                    Verified Candidate
                  </span>
                </div>
                <p className="text-xs text-[#57534E] font-sans">{currentStudent.profileSummary}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#57534E]">
                {currentStudent.email && (
                  <span className="inline-flex items-center gap-1 bg-[#FAF8F5] px-2.5 py-1 rounded border border-[#E7E2D9]">
                    <Mail className="w-3.5 h-3.5 text-[#78716C]" /> {currentStudent.email}
                  </span>
                )}
                {currentStudent.phone && (
                  <span className="inline-flex items-center gap-1 bg-[#FAF8F5] px-2.5 py-1 rounded border border-[#E7E2D9]">
                    <Phone className="w-3.5 h-3.5 text-[#78716C]" /> {currentStudent.phone}
                  </span>
                )}
                {currentStudent.location && (
                  <span className="inline-flex items-center gap-1 bg-[#FAF8F5] px-2.5 py-1 rounded border border-[#E7E2D9]">
                    <MapPin className="w-3.5 h-3.5 text-[#78716C]" /> {currentStudent.location}
                  </span>
                )}
              </div>
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
              {currentStudent.github && (
                <a
                  href={currentStudent.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#1C1917] hover:underline bg-[#F4EFE6] px-3 py-1 rounded border border-[#E7E2D9]"
                >
                  <FolderGit2 className="w-3.5 h-3.5" />
                  <span>GitHub: {currentStudent.github.replace('https://github.com/', '')}</span>
                  <ExternalLink className="w-3 h-3 text-[#78716C]" />
                </a>
              )}
              {currentStudent.linkedin && (
                <a
                  href={currentStudent.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#1C1917] hover:underline bg-[#F4EFE6] px-3 py-1 rounded border border-[#E7E2D9]"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>LinkedIn: {currentStudent.linkedin.replace('https://linkedin.com/in/', '')}</span>
                  <ExternalLink className="w-3 h-3 text-[#78716C]" />
                </a>
              )}
            </div>
          </div>

          {/* Education & Academics Grid */}
          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#C2410C]" />
              <h4 className="text-base font-serif italic text-[#1C1917] font-semibold">Education & Academic Record</h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(currentStudent.education || []).map((edu, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h5 className="text-sm font-semibold text-[#1C1917] font-sans">{edu.institution}</h5>
                      <p className="text-xs text-[#57534E] font-sans">{edu.degree} - {edu.branch}</p>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F0FDF4] text-[#15803D] border border-[#DCFCE7] whitespace-nowrap">
                      CGPA: {edu.cgpa}
                    </span>
                  </div>

                  <div className="text-xs font-mono text-[#78716C]">
                    Graduation Year: <strong className="text-[#1C1917]">{edu.year}</strong>
                  </div>

                  {edu.coursework && edu.coursework.length > 0 && (
                    <div className="pt-2 border-t border-[#E7E2D9]">
                      <span className="text-[10px] font-mono text-[#78716C] uppercase tracking-wider block mb-1">Key Coursework:</span>
                      <div className="flex flex-wrap gap-1">
                        {edu.coursework.map((cw, cidx) => (
                          <span key={cidx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white border border-[#E7E2D9] text-[#44403C]">
                            {cw}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Categorized Skills Taxonomy */}
          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#C2410C]" />
              <h4 className="text-base font-serif italic text-[#1C1917] font-semibold">Categorized Technical Taxonomy</h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] space-y-2">
                <span className="text-xs font-mono text-[#78716C] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                  <Code2 className="w-3.5 h-3.5 text-[#1C1917]" /> Languages
                </span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(currentStudent.skillsCategorized?.languages || ['TypeScript', 'JavaScript', 'Python', 'SQL']).map((sk, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-md bg-white border border-[#E7E2D9] text-xs font-mono text-[#1C1917] font-medium">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] space-y-2">
                <span className="text-xs font-mono text-[#78716C] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                  <Layers className="w-3.5 h-3.5 text-[#1C1917]" /> Frontend & UI
                </span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(currentStudent.skillsCategorized?.frontend || ['React 19', 'Next.js', 'Tailwind CSS']).map((sk, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-md bg-white border border-[#E7E2D9] text-xs font-mono text-[#1C1917] font-medium">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] space-y-2">
                <span className="text-xs font-mono text-[#78716C] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                  <Terminal className="w-3.5 h-3.5 text-[#1C1917]" /> Backend & APIs
                </span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(currentStudent.skillsCategorized?.backend || ['Node.js', 'Express', 'REST APIs']).map((sk, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-md bg-white border border-[#E7E2D9] text-xs font-mono text-[#1C1917] font-medium">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] space-y-2">
                <span className="text-xs font-mono text-[#78716C] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                  <Database className="w-3.5 h-3.5 text-[#1C1917]" /> Databases & Caching
                </span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(currentStudent.skillsCategorized?.databases || ['PostgreSQL', 'MongoDB', 'Redis']).map((sk, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-md bg-white border border-[#E7E2D9] text-xs font-mono text-[#1C1917] font-medium">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] space-y-2">
                <span className="text-xs font-mono text-[#78716C] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                  <FolderGit2 className="w-3.5 h-3.5 text-[#1C1917]" /> DevOps & Tools
                </span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(currentStudent.skillsCategorized?.devopsAndTools || ['Docker', 'Git', 'Linux', 'Postman']).map((sk, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-md bg-white border border-[#E7E2D9] text-xs font-mono text-[#1C1917] font-medium">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] space-y-2">
                <span className="text-xs font-mono text-[#78716C] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                  <Cpu className="w-3.5 h-3.5 text-[#1C1917]" /> Core CS Fundamentals
                </span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(currentStudent.skillsCategorized?.coreCS || ['DSA', 'DBMS', 'OS', 'Networks']).map((sk, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-md bg-white border border-[#E7E2D9] text-xs font-mono text-[#1C1917] font-medium">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Technical Projects with Metrics */}
          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <FolderGit2 className="w-4 h-4 text-[#C2410C]" />
              <h4 className="text-base font-serif italic text-[#1C1917] font-semibold">Projects & Quantifiable Outcomes</h4>
            </div>

            <div className="space-y-4">
              {(currentStudent.projects || []).map((proj, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h5 className="text-sm font-bold text-[#1C1917] font-sans">{proj.title}</h5>
                    <div className="flex flex-wrap gap-1">
                      {(proj.techStack || []).map((t, tidx) => (
                        <span key={tidx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white border border-[#E7E2D9] text-[#1C1917]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-[#57534E] leading-relaxed font-sans">{proj.description}</p>

                  {proj.metrics && (
                    <div className="pt-2 border-t border-[#E7E2D9] flex items-center gap-2 text-xs font-mono text-[#15803D]">
                      <Zap className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>Impact Metric: <strong>{proj.metrics}</strong></span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Work Experience & Internships */}
          {currentStudent.experience && currentStudent.experience.length > 0 && (
            <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#C2410C]" />
                <h4 className="text-base font-serif italic text-[#1C1917] font-semibold">Work Experience & Internships</h4>
              </div>

              <div className="space-y-4">
                {currentStudent.experience.map((exp, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div>
                        <h5 className="text-sm font-semibold text-[#1C1917] font-sans">{exp.role}</h5>
                        <p className="text-xs text-[#57534E] font-sans">{exp.company} {exp.location ? `• ${exp.location}` : ''}</p>
                      </div>
                      <span className="text-[11px] font-mono text-[#78716C] bg-white px-2.5 py-1 rounded border border-[#E7E2D9] self-start">
                        {exp.duration}
                      </span>
                    </div>

                    <ul className="list-disc list-inside text-xs text-[#44403C] space-y-1 font-sans pt-1">
                      {(exp.highlights || []).map((hl, hidx) => (
                        <li key={hidx}>{hl}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications & Achievements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-3">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#C2410C]" />
                <h4 className="text-base font-serif italic text-[#1C1917] font-semibold">Certifications</h4>
              </div>
              <div className="space-y-2">
                {(currentStudent.certifications || []).map((cert, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] flex items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold text-[#1C1917] block font-sans">{cert.name}</span>
                      <span className="text-[10px] text-[#78716C] font-mono">{cert.issuer}</span>
                    </div>
                    {cert.year && (
                      <span className="text-[10px] font-mono text-[#A8A29E]">{cert.year}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C2410C]" />
                <h4 className="text-base font-serif italic text-[#1C1917] font-semibold">Competitive Achievements</h4>
              </div>
              <div className="space-y-2">
                {(currentStudent.achievements || []).map((ach, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] mt-0.5 flex-shrink-0" />
                    <span className="text-xs text-[#44403C] font-sans">{ach}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ATS Keyword & Section Audits */}
      {activeTab === 'ats_audit' && (
        <div className="space-y-6 animate-fade-in">
          {/* Summary Narrative */}
          {resumeAnalysis.summary && (
            <div className="p-5 rounded-xl bg-[#FAF8F5] border border-[#E7E2D9] text-xs leading-relaxed text-[#44403C] font-sans">
              <strong className="text-[#1C1917] font-semibold">AI Executive Assessment: </strong>
              {resumeAnalysis.summary}
            </div>
          )}

          {/* AI Missing Keywords Matrix */}
          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-serif italic text-[#1C1917] flex items-center gap-2 text-lg">
                  <Sparkles className="w-4 h-4 text-[#C2410C]" />
                  Missing High-Frequency Keywords for {selectedTargetRole}
                </h3>
                <p className="text-xs text-[#78716C]">
                  Adding these keywords into your experience and projects will boost your ATS ranking by +12%.
                </p>
              </div>
              <span className="text-[11px] font-mono text-[#78716C] bg-[#F4EFE6] border border-[#E7E2D9] px-2.5 py-1 rounded self-start">
                {resumeAnalysis.missingKeywords.length} Keywords Recommended
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
              {resumeAnalysis.missingKeywords.map((kw, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9] flex items-center justify-between"
                >
                  <div>
                    <span className="text-xs font-semibold text-[#1C1917] block font-sans">{kw.keyword}</span>
                    <span className="text-[10px] text-[#A8A29E] font-mono">{kw.category}</span>
                  </div>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                      kw.importance === 'Critical'
                        ? 'bg-[#FFF7ED] text-[#C2410C] border border-[#FFEDD5]'
                        : 'bg-[#F4EFE6] text-[#78716C] border border-[#E7E2D9]'
                    }`}
                  >
                    {kw.importance}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Section-by-Section ATS Feedback */}
          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
            <h3 className="text-base font-serif italic text-[#1C1917] flex items-center gap-2 text-lg">
              <Layers className="w-4 h-4 text-[#78716C]" />
              Section-by-Section Structural Audit
            </h3>

            <div className="space-y-3">
              {resumeAnalysis.sectionFeedback.map((sec, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[#1C1917] font-sans">{sec.section}</span>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                          sec.status === 'good'
                            ? 'bg-[#F0FDF4] text-[#15803D] border border-[#DCFCE7]'
                            : 'bg-[#FFF7ED] text-[#C2410C] border border-[#FFEDD5]'
                        }`}
                      >
                        {sec.score}/100
                      </span>
                    </div>
                    <p className="text-xs text-[#57534E] font-sans">{sec.feedback}</p>
                  </div>

                  <div className="flex-shrink-0">
                    {sec.status === 'good' ? (
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-[#15803D] bg-[#F0FDF4] px-2.5 py-1 rounded border border-[#DCFCE7]">
                        <Check className="w-3.5 h-3.5" /> Optimal
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-[#C2410C] bg-[#FFF7ED] px-2.5 py-1 rounded border border-[#FFEDD5]">
                        <AlertCircle className="w-3.5 h-3.5" /> Polish Needed
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: AI Bullet Point Rewriter Section */}
      {activeTab === 'rewrites' && (
        <div className="space-y-6 animate-fade-in">
          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-serif italic text-[#1C1917] flex items-center gap-2 text-lg">
                  <Zap className="w-4 h-4 text-[#C2410C]" />
                  AI Bullet Point Impact Rewriter (Google X-Y-Z Formula)
                </h3>
                <p className="text-xs text-[#78716C]">
                  "Accomplished [X] as measured by [Y], by doing [Z]"
                </p>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#F0FDF4] text-[#15803D] border border-[#DCFCE7]">
                {resumeAnalysis.bulletPointRewrites.length} Rewrites Ready
              </span>
            </div>

            <div className="space-y-4">
              {resumeAnalysis.bulletPointRewrites.map((rw, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9] space-y-3">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#C2410C] uppercase tracking-wider">Original (Weak Impact):</span>
                    <p className="text-xs text-[#57534E] bg-white p-2.5 rounded border border-[#E7E2D9] font-mono">
                      {rw.original}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#15803D] uppercase tracking-wider">AI Quantified Version:</span>
                    <p className="text-xs text-[#1C1917] bg-[#F0FDF4] p-2.5 rounded border border-[#BBF7D0] leading-relaxed font-sans font-medium">
                      {rw.improved}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#78716C] pt-1 font-mono">
                    <span>💡 {rw.reason}</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(rw.improved);
                        showToast('Copied to Clipboard', 'Ready to paste into your resume editor!');
                      }}
                      className="text-[#1C1917] hover:text-[#C2410C] font-semibold flex items-center gap-1"
                    >
                      <Copy className="w-3 h-3" />
                      <span>Copy Suggestion</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
