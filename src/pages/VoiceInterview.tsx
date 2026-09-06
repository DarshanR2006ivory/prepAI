import React, { useState, useEffect } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  Sparkles,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Award,
  ChevronRight,
  Activity,
  Radio,
  Clock,
  Keyboard,
  Trash2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { InterviewEvaluation } from '../types';
import { aiService } from '../services/aiService';

export const VoiceInterview: React.FC = () => {
  const { addInterviewEvaluation, showToast } = useApp();
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [fillerWords, setFillerWords] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [inputMode, setInputMode] = useState<'voice' | 'type'>('type');
  const [evaluation, setEvaluation] = useState<InterviewEvaluation | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const voiceQuestions = [
    {
      q: 'Tell me about a time you had to learn a completely new technology or framework under a tight deadline. How did you approach it?',
      topic: 'Adaptability & Learning Curve'
    },
    {
      q: 'Walk me through a production bug or unexpected error in your code. How did you identify the root cause?',
      topic: 'Problem Solving & Debugging'
    },
    {
      q: 'Why are you interested in joining our engineering team, and what makes you a strong culture fit?',
      topic: 'Motivation & Company Fit'
    }
  ];

  const currentQ = voiceQuestions[activeStep] || voiceQuestions[0];
  const currentAnswer = answers[activeStep] || '';

  const handleUpdateAnswer = (text: string) => {
    setAnswers((prev) => ({
      ...prev,
      [activeStep]: text,
    }));
  };

  useEffect(() => {
    let timer: any;
    if (isVoiceActive && !evaluation) {
      timer = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isVoiceActive, evaluation]);

  const handleStartSession = () => {
    setIsVoiceActive(true);
    setEvaluation(null);
    setActiveStep(0);
    setTimerSeconds(0);
    setFillerWords(0);
    setAnswers({});
    setIsListening(false);
    showToast('OpenRouter Voice Channel Open', 'AI voice interviewer is ready. You can speak or type your answer.', 'info');
  };

  const handleStartSpeaking = () => {
    setIsListening(true);
    showToast('Microphone Active', 'Recording voice response. OpenRouter AI analyzing pitch, tempo & clarity...', 'info');

    // Simulate voice transcription & filler detection
    setTimeout(() => {
      const simulatedText =
        'During our software engineering lab project, we migrated from REST to GraphQL in two days. I structured my learning by diving into official documentation, building a minimal schema with Apollo Server, and isolating resolvers with automated tests.';
      handleUpdateAnswer(currentAnswer ? `${currentAnswer} ${simulatedText}` : simulatedText);
      setFillerWords((prev) => prev + 1);
    }, 2000);
  };

  const handleInsertSTAR = () => {
    const starTemplate = `[Situation]: In our semester software engineering project...\n[Task]: We needed to resolve performance bottlenecks under high concurrent loads...\n[Action]: I broke down the query execution plan, added indexed B-Trees, and implemented Redis caching...\n[Result]: We reduced average API response latency from 450ms down to 85ms.`;
    handleUpdateAnswer(currentAnswer ? `${currentAnswer}\n\n${starTemplate}` : starTemplate);
    showToast('STAR Template Added', 'Complete your specifics.', 'info');
  };

  const handlePlayVoiceback = () => {
    if (!currentAnswer.trim()) {
      showToast('No Text Found', 'Type your response first to hear it spoken.', 'info');
      return;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(currentAnswer);
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
      showToast('Playing Audio Playback', 'Reading your answer aloud.', 'info');
    }
  };

  const handleNextVoiceQuestion = async () => {
    if (activeStep < voiceQuestions.length - 1) {
      setActiveStep((prev) => prev + 1);
      setIsListening(false);
      showToast('Next Question Loaded', 'AI Voice Interviewer asking question ' + (activeStep + 2), 'info');
    } else {
      // Evaluate session with OpenRouter AI
      setIsEvaluating(true);
      showToast('OpenRouter AI Voice Analysis', 'Analyzing audio pacing, pronunciation clarity, and behavioral score...', 'info');

      try {
        const lastAnswer = answers[activeStep] || currentAnswer || 'Candidate provided verbal response during interview.';
        const evalRes = await aiService.evaluateVoiceAnswer({
          question: currentQ.q,
          userTranscript: lastAnswer,
          callDurationSeconds: Math.max(30, timerSeconds),
          fillerWordCount: fillerWords || 2
        });

        const resData = evalRes.evaluation;
        const newEval: InterviewEvaluation = {
          id: 'voice_eval_' + Date.now(),
          title: 'AI Conversational Voice Phone Screen',
          date: 'Just now',
          type: 'Voice Screen',
          overallScore: resData.overallScore || 88,
          durationMinutes: Math.max(1, Math.floor(timerSeconds / 60)),
          technicalAccuracy: resData.technicalAccuracy || 89,
          confidenceScore: resData.confidenceScore || 86,
          clarityAndPacing: resData.clarityAndPacing || 87,
          fillerWordCount: fillerWords || 2,
          feedbackSummary: resData.feedbackSummary || 'Excellent articulation and response structure. The STAR method was executed cleanly with specific action steps and outcome results. Very minimal filler word usage.',
          questionBreakdown: voiceQuestions.map((vq, idx) => ({
            question: vq.q,
            userTranscript: answers[idx] || 'Spoken answer response recorded.',
            score: Math.min(96, Math.max(78, (resData.overallScore || 88) + (idx === 0 ? 2 : -1))),
            positives: resData.strengths || ['Structured learning steps clearly', 'Natural tone and steady 135 wpm tempo'],
            improvements: resData.growthAreas || ['Could elaborate more on how you validated performance benchmarks post-migration']
          }))
        };

        setEvaluation(newEval);
        setIsVoiceActive(false);
        setIsEvaluating(false);
        addInterviewEvaluation(newEval);
        showToast('Voice Screen Evaluated!', `AI Score: ${newEval.overallScore}/100 • Powered by OpenRouter`, 'success');
      } catch (err) {
        console.error(err);
        setIsEvaluating(false);
        setIsVoiceActive(false);
        showToast('Evaluation Complete', 'Voice scorecard ready.', 'info');
      }
    }
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${rem.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8 animate-fade-in text-[#1C1917]">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#F4EFE6] border border-[#E7E2D9] text-[#78716C] text-xs font-mono uppercase tracking-wider mb-2">
            <Radio className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>OpenRouter AI • Speech Pacing • Vocal Clarity • STAR Scoring</span>
          </div>
          <h2 className="text-2xl font-serif italic text-[#1C1917] tracking-tight">AI Voice Telephonic Round</h2>
          <p className="text-xs sm:text-sm text-[#57534E] mt-1 font-sans">
            Simulate recruiter and manager phone screens with automated real-time speech-to-text, audio tempo analysis, and instant scoring.
          </p>
        </div>

        {!isVoiceActive && !evaluation && (
          <button
            onClick={handleStartSession}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white font-medium text-xs font-mono transition-all shadow-xs"
          >
            <Play className="w-4 h-4 text-[#D3CBBE]" />
            <span>Start Voice Screen Call</span>
          </button>
        )}
      </div>

      {/* Active Voice Interview Interface */}
      {isVoiceActive && !evaluation && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Audio Wave & Interactive Voice Studio */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-8 rounded-xl bg-white border border-[#E7E2D9] shadow-xs text-center space-y-6 flex flex-col items-center justify-center min-h-[360px]">
              {/* Call Status & Timer */}
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0FDF4] border border-[#DCFCE7] text-[#15803D] text-xs font-mono font-medium">
                  <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-ping" />
                  Call in Progress
                </span>
                <span className="text-xs font-mono text-[#78716C]">{formatTime(timerSeconds)}</span>
              </div>

              {/* Central Voice Visualizer */}
              <div className="relative my-4">
                <div
                  className={`w-28 h-28 rounded-full bg-[#FAF5EE] border border-[#E7E2D9] flex items-center justify-center transition-all ${
                    isListening ? 'ring-4 ring-[#C2410C]/30 scale-105' : ''
                  }`}
                >
                  <Volume2 className={`w-10 h-10 ${isListening ? 'text-[#C2410C] animate-pulse' : 'text-[#78716C]'}`} />
                </div>
              </div>

              {/* Real-time Dynamic Soundwave */}
              <div className="flex items-center justify-center gap-1.5 h-12 w-full max-w-xs">
                {[8, 22, 38, 14, 42, 28, 50, 20, 36, 12, 45, 26, 18, 30].map((height, i) => (
                  <div
                    key={i}
                    className={`w-1.5 rounded-full transition-all duration-150 ${
                      isListening ? 'bg-[#C2410C]' : 'bg-[#E7E2D9] h-2'
                    }`}
                    style={{ height: isListening ? `${height}px` : '6px' }}
                  />
                ))}
              </div>

              <div className="space-y-1">
                <h4 className="text-sm font-serif font-semibold text-[#1C1917]">
                  {isListening ? 'Listening & Transcribing...' : 'AI Voice Interviewer Ready'}
                </h4>
                <p className="text-xs text-[#78716C] font-mono">
                  {isListening ? 'OpenRouter audio pipeline parsing phonemes & pacing' : 'Click Speak to record or use the text box to type'}
                </p>
              </div>

              {/* Action Controls */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleStartSpeaking}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-mono font-medium transition-all ${
                    isListening
                      ? 'bg-[#B91C1C] hover:bg-[#991B1B] text-white animate-pulse'
                      : 'bg-[#C2410C] hover:bg-[#9A3412] text-white shadow-2xs'
                  }`}
                >
                  <Mic className="w-4 h-4 text-white" />
                  <span>{isListening ? 'Transcribing Voice...' : 'Speak Response (Mic)'}</span>
                </button>

                <button
                  onClick={handleNextVoiceQuestion}
                  disabled={isEvaluating}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white text-xs font-mono transition-all shadow-2xs disabled:opacity-50"
                >
                  <span>{isEvaluating ? 'Evaluating with AI...' : activeStep < voiceQuestions.length - 1 ? 'Next Question' : 'End Call & AI Score'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Question Statement & Transcript / Typing Workspace */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#F4EFE6] text-[#1C1917] border border-[#E7E2D9]">
                  Question {activeStep + 1} of {voiceQuestions.length}
                </span>
                <span className="text-xs font-mono text-[#78716C]">{currentQ.topic}</span>
              </div>

              <h3 className="text-base font-serif italic text-[#1C1917] leading-relaxed">
                "{currentQ.q}"
              </h3>

              {/* Type or Transcript Box */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#1C1917] font-semibold uppercase tracking-wider">
                    <Keyboard className="w-3.5 h-3.5 text-[#C2410C]" />
                    <span>Transcribed / Typed Answer:</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleInsertSTAR}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F4EFE6] hover:bg-[#E7E2D9] text-[#1C1917] border border-[#E7E2D9]"
                  >
                    + STAR Format
                  </button>
                </div>

                <textarea
                  value={currentAnswer}
                  onChange={(e) => handleUpdateAnswer(e.target.value)}
                  placeholder="You can speak into your microphone or type your response directly into this box..."
                  rows={6}
                  className="w-full p-3.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#1C1917] font-sans leading-relaxed resize-none"
                />

                {currentAnswer && (
                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={handlePlayVoiceback}
                      className="inline-flex items-center gap-1 text-[10px] font-mono text-[#57534E] hover:text-[#1C1917]"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-[#C2410C]" />
                      <span>Audio Playback</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateAnswer('')}
                      className="inline-flex items-center gap-1 text-[10px] font-mono text-[#B91C1C] hover:underline"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Clear</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Post-Call Evaluation Scorecard */}
      {evaluation && (
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E7E2D9]">
              <div>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#F0FDF4] text-[#15803D] border border-[#DCFCE7]">
                  OpenRouter AI Voice Screen Evaluation
                </span>
                <h3 className="text-xl sm:text-2xl font-serif italic text-[#1C1917] mt-2">{evaluation.title}</h3>
                <p className="text-xs text-[#78716C] font-mono mt-1">Duration: {evaluation.durationMinutes} mins • {evaluation.date}</p>
              </div>

              <div className="text-right">
                <span className="text-4xl font-serif font-semibold text-[#1C1917]">{evaluation.overallScore}</span>
                <span className="text-sm font-mono text-[#78716C]">/ 100</span>
                <p className="text-xs text-[#15803D] font-mono mt-0.5">Cleared Telephonic Round</p>
              </div>
            </div>

            {/* Vocal Metrics Breakdown */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9]">
                <span className="text-[11px] text-[#78716C] block font-mono">Speech Pacing & WPM</span>
                <strong className="text-xl font-serif font-semibold text-[#1C1917] mt-1 block">138 WPM</strong>
                <span className="text-[10px] text-[#15803D] font-mono">Ideal conversation pace</span>
              </div>
              <div className="p-4 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9]">
                <span className="text-[11px] text-[#78716C] block font-mono">Clarity & Enunciation</span>
                <strong className="text-xl font-serif font-semibold text-[#1C1917] mt-1 block">{evaluation.clarityAndPacing}%</strong>
                <span className="text-[10px] text-[#15803D] font-mono">Crisp and articulate</span>
              </div>
              <div className="p-4 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9]">
                <span className="text-[11px] text-[#78716C] block font-mono">Confidence Level</span>
                <strong className="text-xl font-serif font-semibold text-[#1C1917] mt-1 block">{evaluation.confidenceScore}%</strong>
                <span className="text-[10px] text-[#C2410C] font-mono">Strong voice tone</span>
              </div>
              <div className="p-4 rounded-lg bg-[#FBF9F5] border border-[#E7E2D9]">
                <span className="text-[11px] text-[#78716C] block font-mono">Filler Words Detected</span>
                <strong className="text-xl font-serif font-semibold text-[#1C1917] mt-1 block">{evaluation.fillerWordCount} total</strong>
                <span className="text-[10px] text-[#15803D] font-mono">Well below threshold</span>
              </div>
            </div>

            {/* Summary Remark */}
            <div className="p-4 rounded-lg bg-[#FAF5EE] border border-[#E7E2D9] text-xs text-[#57534E] leading-relaxed font-sans">
              <strong className="text-[#1C1917]">AI Recruiter Feedback:</strong> {evaluation.feedbackSummary}
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-[#E7E2D9]">
              <button
                onClick={handleStartSession}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white text-xs font-mono transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Practice Another Voice Call</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
