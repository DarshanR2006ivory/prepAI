import React, { useState, useEffect } from 'react';
import {
  Calculator,
  Clock,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Flag,
  Award,
  BookOpen,
  Zap,
  Sparkles,
  RefreshCw,
  Calendar,
  Sliders,
  X,
  Play,
  Target,
  Check
} from 'lucide-react';
import { sampleAptitudeQuestions } from '../data/mockData';
import { AptitudeQuestion } from '../types';
import { useApp } from '../context/AppContext';
import { aiService, AiAptitudeQuestion } from '../services/aiService';

export const Aptitude: React.FC = () => {
  const { addTestResult, showToast } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedModel, setSelectedModel] = useState<string>('gemini-3.6-flash');
  const [isTestActive, setIsTestActive] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<string, boolean>>({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(600); // 10 mins
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [customQuestions, setCustomQuestions] = useState<AptitudeQuestion[]>(sampleAptitudeQuestions);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  // Question limit state
  const [questionLimit, setQuestionLimit] = useState<number | 'all'>(5);
  const [isCustomLimit, setIsCustomLimit] = useState(false);
  const [customCountInput, setCustomCountInput] = useState<string>('5');
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [testQuestions, setTestQuestions] = useState<AptitudeQuestion[]>([]);

  // Available questions in the selected category
  const availableQuestions: AptitudeQuestion[] = selectedCategory === 'All'
    ? customQuestions
    : customQuestions.filter((q) => q.category === selectedCategory);

  // Active question set during test or review, otherwise available list
  const questions: AptitudeQuestion[] = (isTestActive || isSubmitted) && testQuestions.length > 0
    ? testQuestions
    : availableQuestions;

  // Compute effective question count based on current settings and pool size
  const getEffectiveLimit = (): number => {
    const total = availableQuestions.length;
    if (total === 0) return 0;
    if (isCustomLimit) {
      const parsed = parseInt(customCountInput, 10);
      if (isNaN(parsed) || parsed <= 0) return Math.min(5, total);
      return Math.min(parsed, total);
    }
    if (questionLimit === 'all') return total;
    return Math.min(Number(questionLimit), total);
  };

  const effectiveLimit = getEffectiveLimit();

  const activeQuestion = questions[currentIdx] || questions[0];

  // Generate dynamic AI questions
  const handleGenerateAiQuestions = async () => {
    setIsGeneratingAi(true);
    showToast('AI Question Generator', `Synthesizing fresh ${selectedCategory} placement questions via Gemini AI...`, 'info');

    try {
      const generated = await aiService.generateAptitudeQuestions({
        category: selectedCategory === 'All' ? 'Quantitative' : selectedCategory,
        count: 4,
        difficulty: 'Medium',
        model: selectedModel
      });

      if (generated && generated.length > 0) {
        const converted: AptitudeQuestion[] = generated.map((g, idx) => ({
          id: g.id || `ai_gen_${Date.now()}_${idx}`,
          category: (g.category as any) || (selectedCategory === 'All' ? 'Quantitative' : selectedCategory),
          topic: `AI Generated: ${g.category}`,
          question: g.question,
          options: g.options,
          correctAnswer: g.correctIndex,
          explanation: g.explanation,
          difficulty: (g.difficulty as any) || 'Medium',
          formulaOrShortcut: g.shortcutTip || 'Ratio & elimination method'
        }));

        setCustomQuestions((prev) => [...converted, ...prev]);
        showToast('AI Questions Ready', `Added ${converted.length} fresh placement problems to your set!`, 'success');
      }
    } catch (err) {
      console.error(err);
      showToast('Error', 'Unable to generate questions right now.', 'warning');
    } finally {
      setIsGeneratingAi(false);
    }
  };

  // Timer countdown during active test
  useEffect(() => {
    let timer: any;
    if (isTestActive && !isSubmitted && timeLeftSeconds > 0) {
      timer = setInterval(() => {
        setTimeLeftSeconds((prev) => {
          if (prev <= 1) {
            handleSubmitTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isTestActive, isSubmitted, timeLeftSeconds]);

  const handleStartTest = (countOverride?: number) => {
    const total = availableQuestions.length;
    if (total === 0) {
      showToast('No Questions', 'No questions available in this category. Generate questions via AI first!', 'warning');
      return;
    }

    const count = countOverride !== undefined && countOverride > 0
      ? Math.min(countOverride, total)
      : effectiveLimit;

    // Slice questions according to chosen limit
    const preparedQuestions = availableQuestions.slice(0, Math.max(1, count));
    setTestQuestions(preparedQuestions);
    setIsTestActive(true);
    setIsSubmitted(false);
    setUserAnswers({});
    setFlaggedQuestions({});
    setCurrentIdx(0);
    setTimeLeftSeconds(preparedQuestions.length * 90); // 1.5 mins per question
    setShowConfigModal(false);

    showToast(
      'Mock Test Started',
      `Assessment started with ${preparedQuestions.length} questions. Time allowed: ${Math.floor((preparedQuestions.length * 90) / 60)}m ${((preparedQuestions.length * 90) % 60) > 0 ? `${(preparedQuestions.length * 90) % 60}s` : ''}.`,
      'info'
    );
  };

  const handleStartSingleDrill = (drillIndex: number) => {
    const targetQ = availableQuestions[drillIndex];
    if (!targetQ) return;

    const remaining = availableQuestions.filter((_, idx) => idx !== drillIndex);
    const combined = [targetQ, ...remaining];
    const count = Math.max(1, Math.min(effectiveLimit, availableQuestions.length));
    const prepared = combined.slice(0, count);

    setTestQuestions(prepared);
    setIsTestActive(true);
    setIsSubmitted(false);
    setUserAnswers({});
    setFlaggedQuestions({});
    setCurrentIdx(0);
    setTimeLeftSeconds(prepared.length * 90);
    showToast('Drill Started', `Starting with problem #${drillIndex + 1} (${prepared.length} Qs in session).`);
  };

  const handleExitTest = () => {
    if (window.confirm('Exit mock test? Your in-progress responses will not be saved.')) {
      setIsTestActive(false);
      setIsSubmitted(false);
      setUserAnswers({});
      setFlaggedQuestions({});
      showToast('Test Ended', 'Returned to practice drills and question configuration.', 'info');
    }
  };

  const handleSelectOption = (optionIndex: number) => {
    if (isSubmitted) return;
    setUserAnswers((prev) => ({
      ...prev,
      [activeQuestion.id]: optionIndex
    }));
  };

  const toggleFlag = (qId: string) => {
    setFlaggedQuestions((prev) => ({
      ...prev,
      [qId]: !prev[qId]
    }));
  };

  const handleSubmitTest = () => {
    setIsSubmitted(true);
    setIsTestActive(false);

    let correct = 0;
    questions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });

    const percent = Math.round((correct / questions.length) * 100);
    addTestResult({
      testName: `${selectedCategory === 'All' ? 'Comprehensive' : selectedCategory} Aptitude Mock (${questions.length} Qs)`,
      module: 'Aptitude',
      date: 'Just now',
      score: correct,
      totalScore: questions.length,
      percentage: percent,
      duration: `${Math.floor(((questions.length * 90) - timeLeftSeconds) / 60)}m ${((questions.length * 90) - timeLeftSeconds) % 60}s`,
      status: percent >= 80 ? 'Excellent' : percent >= 60 ? 'Passed' : 'Needs Practice'
    });
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${rem.toString().padStart(2, '0')}`;
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswer) correct++;
    });
    return { correct, total: questions.length, percent: Math.round((correct / questions.length) * 100) };
  };

  return (
    <div className="space-y-8 animate-fade-in text-[#1C1917]">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#F4EFE6] border border-[#E7E2D9] text-[#78716C] text-xs font-mono uppercase tracking-wider mb-2">
            <Calculator className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>Google Gemini AI • Dates & Calendars • Quantitative • Logical • Verbal • DI</span>
          </div>
          <h2 className="text-2xl font-serif italic text-[#1C1917] tracking-tight">Aptitude & Reasoning Practice</h2>
          <p className="text-xs sm:text-sm text-[#57534E] mt-1 font-sans">
            Master high-frequency campus placement aptitude test patterns including Date & Calendar calculations, Quantitative analysis, and Logical reasoning for TCS, Infosys, Wipro, Accenture & Product companies.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            disabled={isGeneratingAi || isTestActive}
            className="px-3 py-2 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9] text-xs font-mono text-[#1C1917] focus:outline-none focus:border-[#1C1917] disabled:opacity-50"
            title="Select AI Model"
          >
            <option value="gemini-3.6-flash">Model: Gemini 3.6 Flash</option>
            <option value="gemini-flash-latest">Model: Gemini Flash Latest</option>
            <option value="gemini-3.7-flash">Model: Gemini 3.7 Flash</option>
          </select>

          {/* Quick Question Limit Dropdown */}
          {!isTestActive && !isSubmitted && (
            <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9] text-xs font-mono text-[#1C1917]">
              <Sliders className="w-3.5 h-3.5 text-[#C2410C]" />
              <span className="text-[#78716C]">Questions:</span>
              <select
                id="aptitude-question-limit-selector"
                value={isCustomLimit ? 'custom' : questionLimit}
                onChange={(e) => {
                  if (e.target.value === 'custom') {
                    setIsCustomLimit(true);
                    setShowConfigModal(true);
                  } else if (e.target.value === 'all') {
                    setIsCustomLimit(false);
                    setQuestionLimit('all');
                  } else {
                    setIsCustomLimit(false);
                    setQuestionLimit(Number(e.target.value));
                  }
                }}
                className="bg-transparent text-[#1C1917] font-semibold focus:outline-none cursor-pointer"
                title="Choose question limit for test"
              >
                <option value={5}>5 Questions (~7.5m)</option>
                <option value={10}>10 Questions (~15m)</option>
                <option value={15}>15 Questions (~22.5m)</option>
                <option value={20}>20 Questions (~30m)</option>
                <option value="all">All Available ({availableQuestions.length} Qs)</option>
                <option value="custom">Custom Count...</option>
              </select>
            </div>
          )}

          <button
            onClick={handleGenerateAiQuestions}
            disabled={isGeneratingAi || isTestActive}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FAF8F5] hover:bg-[#F4EFE6] text-[#1C1917] border border-[#E7E2D9] text-xs font-mono transition-all disabled:opacity-50"
          >
            <Sparkles className={`w-3.5 h-3.5 text-[#C2410C] ${isGeneratingAi ? 'animate-spin' : ''}`} />
            <span>{isGeneratingAi ? 'Generating Qs...' : 'AI Generate Questions'}</span>
          </button>

          {!isTestActive && !isSubmitted && (
            <button
              id="launch-aptitude-mock-btn"
              onClick={() => setShowConfigModal(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white font-medium text-xs font-mono transition-all shadow-xs"
              title="Configure question count and begin test"
            >
              <Zap className="w-4 h-4 text-[#D3CBBE]" />
              <span>Launch Timed Mock ({effectiveLimit} Qs)</span>
            </button>
          )}
        </div>
      </div>

      {/* Category Pills Filter & Calendar Cheat Sheet Drawer */}
      {!isTestActive && !isSubmitted && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {['All', 'Dates & Calendars', 'Quantitative', 'Logical', 'Verbal', 'Data Interpretation'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-mono transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#1C1917] text-white border border-[#1C1917]'
                      : 'bg-white text-[#57534E] border border-[#E7E2D9] hover:bg-[#F4EFE6] hover:text-[#1C1917]'
                  }`}
                >
                  {cat === 'Dates & Calendars' && <Calendar className="w-3.5 h-3.5 text-amber-500" />}
                  <span>{cat}</span>
                  {cat === 'Dates & Calendars' && (
                    <span className="px-1.5 py-0.2 rounded text-[10px] bg-amber-500/20 text-amber-700 font-semibold">
                      New
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Test Limit indicator chip */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-[#E7E2D9] text-xs font-mono">
              <span className="text-[#78716C]">Session Size:</span>
              <span className="font-semibold text-[#1C1917]">
                {effectiveLimit} / {availableQuestions.length} Questions
              </span>
              <span className="text-[#A8A29E]">•</span>
              <span className="text-[#57534E]">~{Math.round(effectiveLimit * 1.5)} mins</span>
              <button
                onClick={() => setShowConfigModal(true)}
                className="ml-1 text-[11px] text-[#C2410C] hover:underline font-semibold"
              >
                Change
              </button>
            </div>
          </div>

          {/* Quick Date & Calendar Formula Highlights Card */}
          {(selectedCategory === 'All' || selectedCategory === 'Dates & Calendars') && (
            <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E7E2D9] space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#1C1917]">
                  <Calendar className="w-4 h-4 text-[#C2410C]" />
                  <span>Key Date & Calendar Formulas for Placement Exams:</span>
                </div>
                <span className="text-[11px] font-mono text-[#78716C]">TCS • Infosys • Wipro Shortcuts</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 text-xs text-[#57534E] font-sans">
                <div className="p-2.5 rounded-lg bg-white border border-[#E7E2D9]">
                  <p className="font-semibold text-[#1C1917] font-mono text-[11px] mb-1">📅 Odd Days Cheat Sheet</p>
                  <ul className="space-y-0.5 text-[11px] text-[#78716C]">
                    <li>• Ordinary Year (365d) = 1 Odd Day</li>
                    <li>• Leap Year (366d) = 2 Odd Days</li>
                    <li>• 100 yrs = 5 odd | 200 yrs = 3 odd | 300 yrs = 1 | 400 yrs = 0</li>
                  </ul>
                </div>

                <div className="p-2.5 rounded-lg bg-white border border-[#E7E2D9]">
                  <p className="font-semibold text-[#1C1917] font-mono text-[11px] mb-1">🔄 Calendar Repetition Cycle</p>
                  <ul className="space-y-0.5 text-[11px] text-[#78716C]">
                    <li>• Leap Year (e.g., 2024) ➔ Repeats in +28 yrs</li>
                    <li>• (Leap + 1) Year (e.g., 2025) ➔ Repeats in +6 yrs</li>
                    <li>• (Leap + 2 / + 3) (e.g., 2026/27) ➔ Repeats in +11 yrs</li>
                  </ul>
                </div>

                <div className="p-2.5 rounded-lg bg-white border border-[#E7E2D9]">
                  <p className="font-semibold text-[#1C1917] font-mono text-[11px] mb-1">🏛️ Century Last Days</p>
                  <ul className="space-y-0.5 text-[11px] text-[#78716C]">
                    <li>• Can ONLY be: Friday, Wednesday, Monday, Sunday</li>
                    <li>• Can NEVER be: Tuesday, Thursday, Saturday</li>
                    <li>• 400 consecutive years contain exactly 97 leap years</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Pre-Test Configuration Modal */}
      {showConfigModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fade-in">
          <div className="bg-white border border-[#E7E2D9] rounded-2xl shadow-xl max-w-lg w-full p-6 sm:p-7 space-y-6 animate-scale-up">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#E7E2D9]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] flex items-center justify-center text-[#C2410C]">
                  <Target className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif italic font-semibold text-lg text-[#1C1917]">Configure Aptitude Mock Test</h3>
                  <p className="text-xs text-[#78716C] font-mono">Choose your question limit & test rules before starting</p>
                </div>
              </div>
              <button
                onClick={() => setShowConfigModal(false)}
                className="p-1.5 rounded-lg text-[#78716C] hover:text-[#1C1917] hover:bg-[#FAF8F5] transition-colors"
                title="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Category selection */}
            <div className="space-y-2">
              <label className="block text-xs font-mono text-[#78716C] uppercase tracking-wider">Test Category</label>
              <div className="flex flex-wrap gap-1.5">
                {['All', 'Dates & Calendars', 'Quantitative', 'Logical', 'Verbal', 'Data Interpretation'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border ${
                      selectedCategory === cat
                        ? 'bg-[#1C1917] text-white border-[#1C1917]'
                        : 'bg-[#FAF8F5] text-[#57534E] border-[#E7E2D9] hover:bg-[#F4EFE6]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Question Limit Selection */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-mono text-[#78716C] uppercase tracking-wider">
                  Select Question Limit *
                </label>
                <span className="text-xs font-mono text-[#C2410C]">
                  {availableQuestions.length} questions available
                </span>
              </div>

              {/* Preset Pills */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: '5 Questions', value: 5, note: '~7.5 mins' },
                  { label: '10 Questions', value: 10, note: '~15 mins' },
                  { label: '15 Questions', value: 15, note: '~22.5 mins' },
                  { label: '20 Questions', value: 20, note: '~30 mins' },
                  { label: `All (${availableQuestions.length})`, value: 'all', note: 'Full pool' },
                  { label: 'Custom', value: 'custom', note: 'Enter count' }
                ].map((preset) => {
                  const isSelected = preset.value === 'custom'
                    ? isCustomLimit
                    : !isCustomLimit && questionLimit === preset.value;

                  return (
                    <button
                      key={String(preset.value)}
                      type="button"
                      onClick={() => {
                        if (preset.value === 'custom') {
                          setIsCustomLimit(true);
                        } else {
                          setIsCustomLimit(false);
                          setQuestionLimit(preset.value as any);
                        }
                      }}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        isSelected
                          ? 'bg-[#1C1917] text-white border-[#1C1917] shadow-xs'
                          : 'bg-[#FAF8F5] text-[#1C1917] border-[#E7E2D9] hover:bg-[#F4EFE6]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-semibold">{preset.label}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#D3CBBE]" />}
                      </div>
                      <p className={`text-[11px] font-mono mt-0.5 ${isSelected ? 'text-[#D3CBBE]' : 'text-[#78716C]'}`}>
                        {preset.note}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Custom Input Field when Custom is picked */}
              {isCustomLimit && (
                <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E7E2D9] space-y-2 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono text-[#1C1917]">
                      Enter exact question count (1 to {availableQuestions.length}):
                    </label>
                    <span className="text-[11px] font-mono text-[#78716C]">
                      {Math.round((parseInt(customCountInput, 10) || 1) * 1.5)} mins test
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={1}
                      max={availableQuestions.length}
                      value={customCountInput}
                      onChange={(e) => setCustomCountInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#E7E2D9] text-xs font-mono text-[#1C1917] focus:outline-none focus:border-[#1C1917]"
                      placeholder={`1 - ${availableQuestions.length}`}
                    />
                    <button
                      type="button"
                      onClick={() => setCustomCountInput(String(Math.max(1, (parseInt(customCountInput, 10) || 1) - 1)))}
                      className="px-3 py-2 rounded-lg bg-white border border-[#E7E2D9] text-xs font-mono font-bold hover:bg-[#F4EFE6]"
                    >
                      -
                    </button>
                    <button
                      type="button"
                      onClick={() => setCustomCountInput(String(Math.min(availableQuestions.length, (parseInt(customCountInput, 10) || 1) + 1)))}
                      className="px-3 py-2 rounded-lg bg-white border border-[#E7E2D9] text-xs font-mono font-bold hover:bg-[#F4EFE6]"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Summary Box */}
            <div className="p-4 rounded-xl bg-[#FAF5EE] border border-[#E7E2D9] space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#78716C]">Test Duration:</span>
                <span className="font-semibold text-[#1C1917]">
                  {Math.floor((effectiveLimit * 90) / 60)}m {((effectiveLimit * 90) % 60) > 0 ? `${(effectiveLimit * 90) % 60}s` : ''} (90s / Q)
                </span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#78716C]">Passing Requirement:</span>
                <span className="font-semibold text-[#15803D]">
                  60% ({Math.ceil(effectiveLimit * 0.6)} / {effectiveLimit} correct)
                </span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#78716C]">Model Engine:</span>
                <span className="text-[#1C1917] font-semibold">{selectedModel}</span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowConfigModal(false)}
                className="px-4 py-2.5 rounded-lg border border-[#E7E2D9] text-xs font-mono text-[#57534E] hover:bg-[#FAF8F5] transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                id="confirm-start-aptitude-test-btn"
                onClick={() => handleStartTest(effectiveLimit)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white text-xs font-mono font-medium transition-all shadow-xs"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Begin Test ({effectiveLimit} Questions)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Active Test Screen or Solution Review Screen */}
      {(isTestActive || isSubmitted) ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Question Card */}
          <div className="lg:col-span-8 space-y-6">
            <div className="p-6 sm:p-8 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-6">
              {/* Question Header */}
              <div className="flex items-center justify-between pb-4 border-t-0 border-b border-[#E7E2D9]">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#F4EFE6] text-[#1C1917] border border-[#E7E2D9]">
                    Question {currentIdx + 1} of {questions.length}
                  </span>
                  <span className="text-xs font-sans text-[#78716C] px-2.5 py-1 rounded bg-[#FBF9F5] border border-[#E7E2D9]">
                    {activeQuestion.category} • {activeQuestion.topic}
                  </span>
                </div>

                {isTestActive && (
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleFlag(activeQuestion.id)}
                      className={`flex items-center gap-1 text-xs px-3 py-1 rounded border font-mono transition-all ${
                        flaggedQuestions[activeQuestion.id]
                          ? 'bg-[#FFF7ED] text-[#C2410C] border-[#FFEDD5]'
                          : 'bg-white text-[#78716C] border-[#E7E2D9] hover:text-[#1C1917]'
                      }`}
                    >
                      <Flag className="w-3.5 h-3.5" />
                      <span>{flaggedQuestions[activeQuestion.id] ? 'Flagged' : 'Flag'}</span>
                    </button>

                    <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#FFF7ED] border border-[#FFEDD5] text-[#C2410C] font-mono text-xs font-bold">
                      <Clock className="w-3.5 h-3.5 animate-pulse" />
                      <span>{formatTime(timeLeftSeconds)}</span>
                    </div>

                    <button
                      onClick={handleExitTest}
                      className="flex items-center gap-1 text-xs px-2.5 py-1 rounded border border-[#E7E2D9] bg-white text-[#78716C] hover:text-[#B91C1C] hover:border-[#FCA5A5] font-mono transition-all"
                      title="Exit test session"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Exit Test</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Question Text */}
              <div className="text-base font-serif text-[#1C1917] leading-relaxed whitespace-pre-line">
                {activeQuestion.question}
              </div>

              {/* Options */}
              <div className="space-y-3 pt-2">
                {activeQuestion.options.map((opt, idx) => {
                  const isSelected = userAnswers[activeQuestion.id] === idx;
                  const isCorrect = isSubmitted && activeQuestion.correctAnswer === idx;
                  const isWrongSelected = isSubmitted && isSelected && activeQuestion.correctAnswer !== idx;

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isSubmitted}
                      className={`w-full p-4 rounded-lg border text-left text-xs sm:text-sm font-sans transition-all flex items-center justify-between ${
                        isCorrect
                          ? 'bg-[#F0FDF4] border-[#86EFAC] text-[#14532D]'
                          : isWrongSelected
                          ? 'bg-[#FEF2F2] border-[#FCA5A5] text-[#7F1D1D]'
                          : isSelected
                          ? 'bg-[#F4EFE6] border-[#1C1917] text-[#1C1917] font-semibold'
                          : 'bg-[#FBF9F5] border-[#E7E2D9] text-[#44403C] hover:bg-white hover:border-[#D3CBBE]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold font-mono border ${
                            isSelected
                              ? 'bg-[#1C1917] text-white border-[#1C1917]'
                              : 'bg-white text-[#78716C] border-[#E7E2D9]'
                          }`}
                        >
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </div>

                      {isCorrect && <CheckCircle2 className="w-5 h-5 text-[#15803D]" />}
                      {isWrongSelected && <AlertCircle className="w-5 h-5 text-[#B91C1C]" />}
                    </button>
                  );
                })}
              </div>

              {/* Explanation & Formula (shown after submit) */}
              {isSubmitted && (
                <div className="p-4 rounded-lg bg-[#FAF5EE] border border-[#E7E2D9] space-y-2 text-xs">
                  <div className="flex items-center gap-2 font-serif italic font-semibold text-[#1C1917]">
                    <BookOpen className="w-4 h-4 text-[#C2410C]" />
                    <span>AI Detailed Step-by-Step Solution:</span>
                  </div>
                  <p className="text-[#57534E] leading-relaxed font-sans">{activeQuestion.explanation}</p>
                  {activeQuestion.formulaOrShortcut && (
                    <div className="mt-2 pt-2 border-t border-[#E7E2D9] text-[#C2410C] font-mono">
                      ⚡ <strong>Formula / Shortcut:</strong> {activeQuestion.formulaOrShortcut}
                    </div>
                  )}
                </div>
              )}

              {/* Navigation Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-[#E7E2D9]">
                <button
                  onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                  disabled={currentIdx === 0}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#E7E2D9] text-[#57534E] text-xs font-mono hover:bg-[#F4EFE6] disabled:opacity-40 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                {currentIdx < questions.length - 1 ? (
                  <button
                    onClick={() => setCurrentIdx((prev) => Math.min(questions.length - 1, prev + 1))}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1C1917] text-white text-xs font-mono hover:bg-[#2E2A27] transition-colors"
                  >
                    <span>Next Question</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  !isSubmitted && (
                    <button
                      onClick={handleSubmitTest}
                      className="px-5 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-mono font-medium transition-all"
                    >
                      Submit Mock Test
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Side Question Palette & Score Summary */}
          <div className="lg:col-span-4 space-y-6">
            {/* Score Card if Submitted */}
            {isSubmitted && (
              <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#78716C] uppercase tracking-wider">Test Result</span>
                  <Award className="w-5 h-5 text-[#C2410C]" />
                </div>

                <div className="text-center py-2">
                  <div className="text-4xl font-serif font-semibold text-[#1C1917]">
                    {calculateScore().percent}%
                  </div>
                  <p className="text-xs text-[#15803D] font-mono mt-1">
                    {calculateScore().correct} of {calculateScore().total} Questions Correct
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => handleStartTest(questions.length)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white text-xs font-mono transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Retake This Mock ({questions.length} Qs)</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setIsTestActive(false);
                      setShowConfigModal(true);
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-[#FAF8F5] hover:bg-[#F4EFE6] text-[#1C1917] border border-[#E7E2D9] text-xs font-mono transition-colors"
                  >
                    <Sliders className="w-3.5 h-3.5 text-[#C2410C]" />
                    <span>Configure New Test</span>
                  </button>
                </div>
              </div>
            )}

            {/* Question Palette Grid */}
            <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
              <h4 className="text-[11px] font-mono text-[#78716C] uppercase tracking-wider">
                Question Palette
              </h4>

              <div className="grid grid-cols-5 gap-2">
                {questions.map((q, idx) => {
                  const isAnswered = userAnswers[q.id] !== undefined;
                  const isFlagged = flaggedQuestions[q.id];
                  const isCurrent = currentIdx === idx;

                  let colorClass = 'bg-[#FBF9F5] text-[#78716C] border-[#E7E2D9]';
                  if (isCurrent) colorClass = 'bg-[#1C1917] text-white border-[#1C1917]';
                  else if (isFlagged) colorClass = 'bg-[#FFF7ED] text-[#C2410C] border-[#FFEDD5]';
                  else if (isAnswered) colorClass = 'bg-[#F0FDF4] text-[#15803D] border-[#DCFCE7]';

                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentIdx(idx)}
                      className={`h-9 rounded font-mono text-xs font-bold border transition-all ${colorClass}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-[#E7E2D9] space-y-1.5 text-[11px] text-[#78716C] font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded bg-[#DCFCE7] border border-[#15803D]" />
                  <span>Answered</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded bg-[#FFEDD5] border border-[#C2410C]" />
                  <span>Flagged for Review</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded bg-[#FBF9F5] border border-[#E7E2D9]" />
                  <span>Unvisited</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Practice Drill List (When Test is not active) */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {questions.map((q, idx) => (
            <div
              key={q.id}
              className="p-5 rounded-xl bg-white border border-[#E7E2D9] hover:border-[#BDB5A7] transition-all flex flex-col justify-between space-y-4 shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F4EFE6] text-[#78716C] border border-[#E7E2D9]">
                    {q.category}
                  </span>
                  <span
                    className={`text-[10px] font-mono font-medium ${
                      q.difficulty === 'Easy'
                        ? 'text-[#15803D]'
                        : q.difficulty === 'Medium'
                        ? 'text-[#C2410C]'
                        : 'text-[#B91C1C]'
                    }`}
                  >
                    {q.difficulty}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-[#1C1917] font-sans mb-1">{q.topic}</h4>
                <p className="text-xs text-[#57534E] line-clamp-3 leading-relaxed font-sans">{q.question}</p>
              </div>

              <button
                onClick={() => handleStartSingleDrill(idx)}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-white hover:bg-[#1C1917] hover:text-white text-[#1C1917] border border-[#E7E2D9] text-xs font-mono transition-all"
              >
                <span>Solve Drill #{idx + 1}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
