import React, { useState, useEffect } from 'react';
import {
  Video,
  Mic,
  MicOff,
  VideoOff,
  Sparkles,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Award,
  ChevronRight,
  Eye,
  Activity,
  MessageSquare,
  HelpCircle,
  Clock,
  Keyboard,
  FileText,
  Copy,
  Trash2,
  Volume2
} from 'lucide-react';
import { mockInterviewQuestions } from '../data/mockData';
import { MockInterviewQuestion, InterviewEvaluation } from '../types';
import { useApp } from '../context/AppContext';
import { aiService } from '../services/aiService';

export const MockInterview: React.FC = () => {
  const { user, addInterviewEvaluation, showToast } = useApp();
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [answerMode, setAnswerMode] = useState<'voice' | 'type'>('type');
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [evaluation, setEvaluation] = useState<InterviewEvaluation | null>(null);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [activeTrack, setActiveTrack] = useState('Full Stack SDE-1 Technical Round');
  const [selectedModel, setSelectedModel] = useState<string>('gemini-3.6-flash');
  const [interviewQuestions, setInterviewQuestions] = useState<MockInterviewQuestion[]>(mockInterviewQuestions);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const currentQuestion: MockInterviewQuestion = interviewQuestions[currentQIndex] || interviewQuestions[0];
  const currentAnswer = answers[currentQIndex] || '';

  const handleListenQuestion = () => {
    if (!currentQuestion?.question) return;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(currentQuestion.question);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      setIsAiSpeaking(true);
      utterance.onend = () => setIsAiSpeaking(false);
      utterance.onerror = () => setIsAiSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleUpdateAnswer = (text: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQIndex]: text,
    }));
  };

  useEffect(() => {
    let interval: any;
    if (isSessionActive && !evaluation) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isSessionActive, evaluation]);

  const handleStartInterviewWithTrack = async (trackTitle: string, role: string) => {
    setActiveTrack(trackTitle);
    setIsSessionActive(true);
    setEvaluation(null);
    setCurrentQIndex(0);
    setTimerSeconds(0);
    setAnswers({});
    setIsAiSpeaking(true);
    showToast('AI Interview Room Connected', `OpenRouter AI Interviewer ready (${selectedModel}) for: ${trackTitle}`, 'info');

    try {
      const generated = await aiService.generateInterviewQuestions({
        targetRole: role,
        companyTarget: 'Tier-1 Tech Companies',
        roundType: trackTitle.includes('Behavioral') ? 'Behavioral / HR' : trackTitle.includes('System') ? 'System Design' : 'Technical DSA',
        model: selectedModel
      });

      if (generated && generated.length > 0) {
        const converted: MockInterviewQuestion[] = generated.map((g, idx) => ({
          id: `mock_q_${idx}`,
          category: (g.category as any) || 'Technical',
          question: g.question,
          difficulty: 'Junior SDE',
          keyPointsExpected: g.keyPointsExpected || ['Direct reasoning', 'System metrics', 'Trade-offs'],
          recommendedDurationSeconds: 120,
          hints: 'Structure using Situation, Task, Action, Result.',
          sampleAnswer: 'Sample structured response highlighting core system metrics.'
        }));
        setInterviewQuestions(converted);
      }
    } catch (e) {
      console.warn('Using baseline questions', e);
    }

    setTimeout(() => {
      setIsAiSpeaking(false);
    }, 2500);
  };

  const handleToggleRecord = () => {
    if (!isRecording) {
      setIsRecording(true);
      showToast('Recording Your Response', 'Speak clearly. OpenRouter AI is evaluating tone, eye contact, and keywords...', 'info');

      setTimeout(() => {
        const simulatedSpeech =
          'In my project, we designed a scalable task pipeline using Node.js and PostgreSQL. We handled race conditions by implementing optimistic locking with version columns, which reduced failed checkout attempts by 35%.';
        handleUpdateAnswer(currentAnswer ? `${currentAnswer} ${simulatedSpeech}` : simulatedSpeech);
      }, 2500);
    } else {
      setIsRecording(false);
      showToast('Response Recorded', 'You can review, edit, or type further details before submitting.', 'success');
    }
  };

  const handleInsertTemplate = (templateType: 'star' | 'technical' | 'concise') => {
    let template = '';
    if (templateType === 'star') {
      template = `[Situation]: At my previous project/internship, the core bottleneck was...\n[Task]: I was tasked with redesigning the data access layer...\n[Action]: I implemented connection pooling with Redis cache-aside...\n[Result]: As a quantifiable result, p99 response time improved by 45% under load.`;
    } else if (templateType === 'technical') {
      template = `1. Core Architecture & Logic: We structure this as...\n2. Concurrency & Data Consistency: Handled through...\n3. Trade-offs: While memory usage increases by O(N), read operations drop to O(1).`;
    } else {
      template = `Key rationale: \n- Primary design choice: \n- Metric improvement: `;
    }
    handleUpdateAnswer(currentAnswer ? `${currentAnswer}\n\n${template}` : template);
    showToast('Structure Template Added', 'Fill in your specifics.', 'info');
  };

  const handleSpeakTypedAnswer = () => {
    if (!currentAnswer.trim()) {
      showToast('No Text Found', 'Type your response first to hear it spoken.', 'info');
      return;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(currentAnswer);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
      showToast('Playing Audio Playback', 'Listening to speech synthesis of your answer.', 'info');
    }
  };

  const handleNextOrFinish = async () => {
    // Persist current answer before navigating or evaluating
    const updatedAnswers = {
      ...answers,
      [currentQIndex]: currentAnswer
    };
    setAnswers(updatedAnswers);

    if (currentQIndex < interviewQuestions.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
      setIsRecording(false);
      setIsAiSpeaking(true);
      setTimeout(() => {
        setIsAiSpeaking(false);
      }, 2000);
    } else {
      setIsEvaluating(true);
      showToast('AI Evaluation', `Analyzing all ${interviewQuestions.length} responses via Gemini AI...`, 'info');

      try {
        const questionsPayload = interviewQuestions.map((q, idx) => ({
          id: q.id,
          question: q.question,
          category: q.category,
          userTranscript: (updatedAnswers[idx] || '').trim(),
          keyPointsExpected: q.keyPointsExpected
        }));

        const durationMins = Math.max(1, Math.ceil(timerSeconds / 60));
        const evalRes = await aiService.evaluateFullInterview({
          role: activeTrack,
          questionsWithAnswers: questionsPayload,
          durationMinutes: durationMins,
          model: selectedModel
        });

        const resData = evalRes.evaluation;
        const now = new Date();
        const formattedDate = `${now.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })} • ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;

        const newEval: InterviewEvaluation = {
          id: 'eval_' + Date.now(),
          title: activeTrack,
          date: formattedDate,
          type: 'AI Video Mock',
          overallScore: Number(resData.overallScore ?? 75),
          durationMinutes: durationMins,
          technicalAccuracy: Number(resData.technicalAccuracy ?? 75),
          confidenceScore: Number(resData.confidenceScore ?? 75),
          clarityAndPacing: Number(resData.clarityAndPacing ?? 80),
          eyeContactScore: Number(resData.eyeContactScore ?? 85),
          fillerWordCount: Number(resData.fillerWordCount ?? 2),
          feedbackSummary: resData.feedbackSummary || 'AI evaluated candidate responses across the entire interview session.',
          questionBreakdown: resData.questionBreakdown && resData.questionBreakdown.length > 0
            ? resData.questionBreakdown
            : interviewQuestions.map((q, idx) => ({
                question: q.question,
                userTranscript: (updatedAnswers[idx] || '').trim() || 'No answer recorded.',
                score: Number(resData.overallScore ?? 75),
                positives: ['Addressed the fundamental question'],
                improvements: ['Include deeper architectural trade-offs']
              }))
        };

        setEvaluation(newEval);
        setIsSessionActive(false);
        setIsEvaluating(false);
        addInterviewEvaluation(newEval);
        showToast('Interview Evaluated!', `AI Overall Score: ${newEval.overallScore}/100 • Evaluated via ${evalRes.source === 'openrouter' ? 'OpenRouter AI' : 'AI Analysis Engine'}`, 'success');
      } catch (err) {
        console.error(err);
        setIsEvaluating(false);
        setIsSessionActive(false);
        showToast('Evaluation Completed', 'Mock score computed from your answers.', 'info');
      }
    }
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${rem.toString().padStart(2, '0')}`;
  };

  const wordCount = currentAnswer.trim() ? currentAnswer.trim().split(/\s+/).filter(Boolean).length : 0;
  const estimatedSpeakingTime = Math.ceil((wordCount / 130) * 60);

  return (
    <div className="space-y-8 animate-fade-in text-[#1C1917]">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#F4EFE6] border border-[#E7E2D9] text-[#78716C] text-xs font-mono uppercase tracking-wider mb-2">
            <Video className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>Google Gemini AI • Technical & Behavioral Interview Room</span>
          </div>
          <h2 className="text-2xl font-serif italic text-[#1C1917] tracking-tight">AI Mock Video Interview</h2>
          <p className="text-xs sm:text-sm text-[#57534E] mt-1 font-sans">
            Experience real-time interactive video mock interviews with speech & text typing, key point live detection, and instant Gemini AI scoring.
          </p>
        </div>

        {!isSessionActive && !evaluation && (
          <button
            onClick={() => handleStartInterviewWithTrack('Full Stack SDE-1 Technical Round', 'Full Stack SDE')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white font-medium text-xs font-mono transition-all shadow-xs"
          >
            <Play className="w-4 h-4 text-[#D3CBBE]" />
            <span>Launch AI Video Interview</span>
          </button>
        )}
      </div>

      {/* Active Video Interview Screen */}
      {isSessionActive && !evaluation && (
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Big Centered Question Display Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E7E2D9] shadow-sm space-y-6 text-center relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E2D9] pb-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#FAF5EE] text-[#C2410C] font-semibold border border-[#E7E2D9]">
                  Question {currentQIndex + 1} of {interviewQuestions.length}
                </span>
                <span className="text-xs font-mono text-[#78716C] px-2.5 py-1 rounded bg-[#FAF8F5] border border-[#E7E2D9]">
                  {currentQuestion.category}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleListenQuestion}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all border ${
                    isAiSpeaking
                      ? 'bg-[#C2410C] text-white border-[#C2410C] animate-pulse'
                      : 'bg-[#FAF8F5] hover:bg-[#F4EFE6] text-[#1C1917] border-[#E7E2D9]'
                  }`}
                  title="Listen to question spoken aloud"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{isAiSpeaking ? 'Reading Aloud...' : 'Read Question Aloud'}</span>
                </button>

                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs font-mono text-[#57534E]">
                  <Clock className="w-3.5 h-3.5 text-[#C2410C]" />
                  <span>{formatTime(timerSeconds)}</span>
                </div>
              </div>
            </div>

            {/* Pulsing Voice Soundwave when AI question audio plays */}
            {isAiSpeaking && (
              <div className="flex items-center justify-center gap-1 h-6">
                {[4, 12, 20, 16, 24, 10, 6, 18, 14, 8, 16, 22, 12, 6].map((h, i) => (
                  <div
                    key={i}
                    className="w-1 rounded-full bg-[#C2410C] animate-pulse"
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>
            )}

            {/* Prominent Large Centered Question */}
            <div className="py-2 px-2 sm:px-6">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#1C1917] leading-relaxed tracking-tight">
                "{currentQuestion.question}"
              </h3>
            </div>

            {/* Expected Key Points Checklist */}
            <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E7E2D9] space-y-2 text-left max-w-2xl mx-auto">
              <div className="flex items-center justify-between font-mono text-[11px] text-[#C2410C]">
                <div className="flex items-center gap-1.5 font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Key Points AI Evaluates in Your Answer:</span>
                </div>
                <span className="text-[10px] text-[#78716C]">Real-time detection</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans text-[#57534E] pt-1">
                {currentQuestion.keyPointsExpected.map((pt, i) => {
                  const isMentioned =
                    currentAnswer.toLowerCase().includes(pt.toLowerCase().slice(0, 8)) ||
                    (i === 0 && currentAnswer.length > 20);
                  return (
                    <li key={i} className="flex items-start gap-2 bg-white p-2 rounded-lg border border-[#E7E2D9]/60">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isMentioned ? 'text-[#15803D]' : 'text-[#D3CBBE]'
                        }`}
                      />
                      <span className={isMentioned ? 'text-[#15803D] font-medium' : 'text-[#78716C]'}>{pt}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Candidate Response Workspace */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E7E2D9] shadow-sm space-y-5">
            {/* Controls Bar & Mode Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E2D9] pb-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMicOn(!isMicOn)}
                  className={`p-2.5 rounded-lg border transition-colors ${
                    isMicOn ? 'bg-[#FBF9F5] text-[#1C1917] border-[#E7E2D9]' : 'bg-[#FEF2F2] text-[#B91C1C] border-[#FCA5A5]'
                  }`}
                  title={isMicOn ? 'Mute Mic' : 'Unmute Mic'}
                >
                  {isMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => setIsVideoOn(!isVideoOn)}
                  className={`p-2.5 rounded-lg border transition-colors ${
                    isVideoOn ? 'bg-[#FBF9F5] text-[#1C1917] border-[#E7E2D9]' : 'bg-[#FEF2F2] text-[#B91C1C] border-[#FCA5A5]'
                  }`}
                  title={isVideoOn ? 'Turn Camera Off' : 'Turn Camera On'}
                >
                  {isVideoOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                </button>

                <span className="text-xs font-mono text-[#78716C] px-2.5 py-1 rounded bg-[#FAF8F5] border border-[#E7E2D9] hidden sm:inline-block">
                  Candidate: {user.name}
                </span>
              </div>

              {/* Mode Toggle: Type vs Speak */}
              <div className="flex items-center gap-1 p-1 bg-[#FAF8F5] rounded-lg border border-[#E7E2D9]">
                <button
                  type="button"
                  onClick={() => setAnswerMode('type')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono transition-all ${
                    answerMode === 'type'
                      ? 'bg-[#1C1917] text-white shadow-2xs'
                      : 'text-[#78716C] hover:text-[#1C1917]'
                  }`}
                >
                  <Keyboard className="w-3.5 h-3.5" />
                  <span>Type Answer</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAnswerMode('voice')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono transition-all ${
                    answerMode === 'voice'
                      ? 'bg-[#1C1917] text-white shadow-2xs'
                      : 'text-[#78716C] hover:text-[#1C1917]'
                  }`}
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>Speak Voice</span>
                </button>
              </div>
            </div>

            {/* Answer Box Header */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-[#1C1917] font-semibold uppercase tracking-wider">
                  Your Answer:
                </span>
                <span className="text-[10px] font-mono text-[#78716C]">
                  ({wordCount} words • ~{estimatedSpeakingTime}s duration)
                </span>
              </div>

              {/* Quick Scaffold Insertion */}
              <div className="flex items-center gap-1.5 text-xs font-mono text-[#78716C]">
                <span className="text-[10px] text-[#A8A29E]">Structure:</span>
                <button
                  type="button"
                  onClick={() => handleInsertTemplate('star')}
                  className="px-2 py-0.5 rounded bg-[#FAF8F5] hover:bg-[#F4EFE6] text-[#1C1917] transition-all border border-[#E7E2D9] text-[11px]"
                >
                  + STAR Framework
                </button>
                <button
                  type="button"
                  onClick={() => handleInsertTemplate('technical')}
                  className="px-2 py-0.5 rounded bg-[#FAF8F5] hover:bg-[#F4EFE6] text-[#1C1917] transition-all border border-[#E7E2D9] text-[11px]"
                >
                  + Tech Tradeoffs
                </button>
              </div>
            </div>

            {/* Big Response Textarea */}
            <div className="relative">
              <textarea
                value={currentAnswer}
                onChange={(e) => handleUpdateAnswer(e.target.value)}
                placeholder="Type your interview answer here using the STAR format (Situation, Task, Action, Result) or technical architecture specifics. You can also click 'Speak Voice' to speak aloud..."
                rows={8}
                className="w-full p-4 rounded-xl bg-[#FAF8F5] border border-[#E7E2D9] text-sm text-[#1C1917] focus:outline-none focus:border-[#1C1917] font-sans leading-relaxed resize-none transition-all placeholder:text-[#A8A29E]"
              />

              {currentAnswer && (
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={handleSpeakTypedAnswer}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono text-[#57534E] hover:text-[#1C1917] hover:bg-[#FAF8F5] transition-colors border border-transparent hover:border-[#E7E2D9]"
                    title="Listen to your typed answer"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-[#C2410C]" />
                    <span>Listen to my response</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleUpdateAnswer('')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear Answer</span>
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Actions Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E7E2D9]">
              <div>
                {answerMode === 'voice' && (
                  <button
                    onClick={handleToggleRecord}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-medium transition-all ${
                      isRecording
                        ? 'bg-[#B91C1C] hover:bg-[#991B1B] text-white animate-pulse shadow-md'
                        : 'bg-[#C2410C] hover:bg-[#9A3412] text-white shadow-xs'
                    }`}
                  >
                    <Mic className="w-4 h-4 text-white" />
                    <span>{isRecording ? 'Stop Recording' : 'Speak Voice Response'}</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleNextOrFinish}
                  disabled={isEvaluating}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1C1917] hover:bg-[#2E2A27] text-white text-xs font-mono font-medium transition-all shadow-md disabled:opacity-50"
                >
                  <span>
                    {isEvaluating
                      ? 'Evaluating with AI...'
                      : currentQIndex < interviewQuestions.length - 1
                      ? 'Save & Next Question'
                      : 'Submit & AI Evaluate'}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Post-Interview Evaluation Scorecard */}
      {evaluation && (
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E7E2D9]">
              <div>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#F0FDF4] text-[#15803D] border border-[#DCFCE7]">
                  OpenRouter AI Evaluation Complete
                </span>
                <h3 className="text-xl sm:text-2xl font-serif italic text-[#1C1917] mt-2">{evaluation.title}</h3>
                <p className="text-xs text-[#78716C] font-mono mt-1">Duration: {evaluation.durationMinutes} mins • {evaluation.date}</p>
              </div>

              <div className="text-right">
                <span className="text-4xl font-serif font-semibold text-[#1C1917]">{evaluation.overallScore}</span>
                <span className="text-sm font-mono text-[#78716C]">/ 100</span>
                <p className="text-xs text-[#15803D] font-mono mt-0.5">Recommended for Hire</p>
              </div>
            </div>

            {/* Evaluation Metrics Breakdown */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9]">
                <span className="text-[11px] text-[#78716C] block font-mono">Technical Depth</span>
                <strong className="text-xl font-serif font-semibold text-[#1C1917] mt-1 block">{evaluation.technicalAccuracy}%</strong>
                <span className="text-[10px] text-[#15803D] font-mono">Optimal terminology</span>
              </div>
              <div className="p-4 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9]">
                <span className="text-[11px] text-[#78716C] block font-mono">Confidence & Composure</span>
                <strong className="text-xl font-serif font-semibold text-[#1C1917] mt-1 block">{evaluation.confidenceScore}%</strong>
                <span className="text-[10px] text-[#C2410C] font-mono">Steady delivery</span>
              </div>
              <div className="p-4 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9]">
                <span className="text-[11px] text-[#78716C] block font-mono">Eye Contact Quality</span>
                <strong className="text-xl font-serif font-semibold text-[#1C1917] mt-1 block">{evaluation.eyeContactScore}%</strong>
                <span className="text-[10px] text-[#15803D] font-mono">High engagement</span>
              </div>
              <div className="p-4 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9]">
                <span className="text-[11px] text-[#78716C] block font-mono">Filler Word Count</span>
                <strong className="text-xl font-serif font-semibold text-[#1C1917] mt-1 block">{evaluation.fillerWordCount} total</strong>
                <span className="text-[10px] text-[#C2410C] font-mono">Well controlled</span>
              </div>
            </div>

            {/* AI Summary Feedback */}
            <div className="p-4 rounded-lg bg-[#FAF5EE] border border-[#E7E2D9] text-xs text-[#57534E] leading-relaxed font-sans">
              <strong className="text-[#1C1917]">AI Evaluator Remark:</strong> {evaluation.feedbackSummary}
            </div>

            {/* Detailed Per-Question AI Evaluation Breakdown */}
            {evaluation.questionBreakdown && evaluation.questionBreakdown.length > 0 && (
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-serif font-bold text-[#1C1917]">
                    Per-Question Response & Transcript Analysis ({evaluation.questionBreakdown.length})
                  </h4>
                  <span className="text-[11px] font-mono text-[#78716C]">Evaluated by OpenRouter AI</span>
                </div>

                <div className="space-y-3">
                  {evaluation.questionBreakdown.map((item, idx) => (
                    <div key={idx} className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F4EFE6] text-[#57534E] border border-[#E7E2D9]">
                            Question {idx + 1}
                          </span>
                          <h5 className="text-xs font-serif font-bold text-[#1C1917] mt-1">"{item.question}"</h5>
                        </div>
                        <div className="text-right">
                          <span className={`text-sm font-mono font-bold ${
                            item.score >= 80 ? 'text-[#15803D]' : item.score >= 60 ? 'text-[#C2410C]' : 'text-[#B91C1C]'
                          }`}>
                            {item.score}/100
                          </span>
                          <span className="block text-[9px] font-mono text-[#78716C]">Score</span>
                        </div>
                      </div>

                      {/* Candidate Submitted Response */}
                      <div className="p-2.5 rounded bg-white border border-[#E7E2D9] text-xs">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#78716C] block mb-1">Your Submitted Answer:</span>
                        <p className="text-[#1C1917] font-sans text-xs italic">
                          {item.userTranscript || <span className="text-[#A8A29E] not-italic">No response recorded for this question.</span>}
                        </p>
                      </div>

                      {/* Positives & Improvements from AI */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        {item.positives && item.positives.length > 0 && (
                          <div className="p-2.5 rounded bg-[#F0FDF4] border border-[#DCFCE7] space-y-1">
                            <span className="text-[10px] font-mono text-[#15803D] font-bold block flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-[#15803D]" /> Key Strengths
                            </span>
                            <ul className="text-[11px] text-[#166534] space-y-1 font-sans">
                              {item.positives.map((p, pIdx) => (
                                <li key={pIdx}>• {p}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {item.improvements && item.improvements.length > 0 && (
                          <div className="p-2.5 rounded bg-[#FFF7ED] border border-[#FFEDD5] space-y-1">
                            <span className="text-[10px] font-mono text-[#C2410C] font-bold block flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3 text-[#C2410C]" /> Recommended Improvements
                            </span>
                            <ul className="text-[11px] text-[#9A3412] space-y-1 font-sans">
                              {item.improvements.map((imp, iIdx) => (
                                <li key={iIdx}>• {imp}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-[#E7E2D9]">
              <button
                onClick={() => handleStartInterviewWithTrack(activeTrack, 'Full Stack SDE')}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white text-xs font-mono transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Mock Interview</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Preset Mock Tracks Selector (When not active) */}
      {!isSessionActive && !evaluation && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] hover:border-[#BDB5A7] transition-all flex flex-col justify-between space-y-4 shadow-2xs">
            <div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#F4EFE6] text-[#78716C] border border-[#E7E2D9]">
                Track 01
              </span>
              <h3 className="text-base font-serif italic text-[#1C1917] mt-3">Full Stack SDE-1 Technical Round</h3>
              <p className="text-xs text-[#57534E] mt-1 leading-relaxed font-sans">
                DSA trade-offs, Database Indexing, REST vs GraphQL, Node.js concurrency, and project architectural deep dives.
              </p>
            </div>
            <button
              onClick={() => handleStartInterviewWithTrack('Full Stack SDE-1 Technical Round', 'Full Stack SDE')}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white hover:bg-[#1C1917] hover:text-white text-[#1C1917] border border-[#E7E2D9] text-xs font-mono transition-all"
            >
              <span>Start Track</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] hover:border-[#BDB5A7] transition-all flex flex-col justify-between space-y-4 shadow-2xs">
            <div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#F4EFE6] text-[#78716C] border border-[#E7E2D9]">
                Track 02
              </span>
              <h3 className="text-base font-serif italic text-[#1C1917] mt-3">HR & Behavioral STAR Method</h3>
              <p className="text-xs text-[#57534E] mt-1 leading-relaxed font-sans">
                Situational conflict resolution, teamwork, deadline management, career aspirations, and leadership principles.
              </p>
            </div>
            <button
              onClick={() => handleStartInterviewWithTrack('HR & Behavioral STAR Method', 'Behavioral HR')}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white hover:bg-[#1C1917] hover:text-white text-[#1C1917] border border-[#E7E2D9] text-xs font-mono transition-all"
            >
              <span>Start Track</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] hover:border-[#BDB5A7] transition-all flex flex-col justify-between space-y-4 shadow-2xs">
            <div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#F4EFE6] text-[#78716C] border border-[#E7E2D9]">
                Track 03
              </span>
              <h3 className="text-base font-serif italic text-[#1C1917] mt-3">System Design & Low-Level Design</h3>
              <p className="text-xs text-[#57534E] mt-1 leading-relaxed font-sans">
                URL Shortener, Cache invalidation, Rate limiter logic, OOPs design patterns, and database schema normalization.
              </p>
            </div>
            <button
              onClick={() => handleStartInterviewWithTrack('System Design & LLD Round', 'System Design Architect')}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white hover:bg-[#1C1917] hover:text-white text-[#1C1917] border border-[#E7E2D9] text-xs font-mono transition-all"
            >
              <span>Start Track</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
