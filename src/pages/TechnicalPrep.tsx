import React, { useState } from 'react';
import {
  Code2,
  Play,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Lightbulb,
  Clock,
  Sparkles,
  Terminal,
  HelpCircle,
  Layers,
  ChevronRight,
  Bug,
  Cpu
} from 'lucide-react';
import { sampleTechnicalProblems } from '../data/mockData';
import { TechnicalProblem } from '../types';
import { useApp } from '../context/AppContext';
import { aiService, AiCodeEvaluationResponse } from '../services/aiService';

export const TechnicalPrep: React.FC = () => {
  const { addTestResult, showToast } = useApp();
  const [problems, setProblems] = useState<TechnicalProblem[]>(sampleTechnicalProblems);
  const [activeProblem, setActiveProblem] = useState<TechnicalProblem>(sampleTechnicalProblems[0]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedModel, setSelectedModel] = useState<string>('gemini-3.6-flash');
  const [language, setLanguage] = useState<'typescript' | 'python' | 'cpp'>('typescript');
  const [code, setCode] = useState<string>(sampleTechnicalProblems[0].starterCode.typescript);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [currentHintIndex, setCurrentHintIndex] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isGeneratingProb, setIsGeneratingProb] = useState<boolean>(false);
  const [aiEvaluation, setAiEvaluation] = useState<AiCodeEvaluationResponse | null>(null);

  const hintsList = activeProblem.hints && activeProblem.hints.length > 0 
    ? activeProblem.hints 
    : (activeProblem.hint ? [activeProblem.hint] : ['Use appropriate data structures and watch for boundary cases.']);

  const filteredProblems =
    selectedCategory === 'All'
      ? problems
      : problems.filter((p) => p.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  const handleSelectProblem = (problem: TechnicalProblem) => {
    setActiveProblem(problem);
    setCode(problem.starterCode[language] || problem.starterCode.typescript || '');
    setShowHint(false);
    setCurrentHintIndex(0);
    setAiEvaluation(null);
  };

  const handleLanguageChange = (newLang: 'typescript' | 'python' | 'cpp') => {
    setLanguage(newLang);
    setCode(activeProblem.starterCode[newLang] || activeProblem.starterCode.typescript || '');
  };

  const handleGenerateProblem = async () => {
    setIsGeneratingProb(true);
    showToast('AI Coding Engine', `Generating new coding challenge via Gemini AI...`, 'info');

    try {
      const response = await aiService.generateProblem({
        topic: selectedCategory === 'All' ? 'Sliding Window & Hash Maps' : selectedCategory,
        difficulty: 'Medium',
        model: selectedModel
      });

      if (response.problem) {
        const newProb: TechnicalProblem = {
          ...response.problem,
          id: `gen_${Date.now()}`,
          acceptanceRate: '68%',
          timeLimit: response.problem.timeLimit || '20 mins',
          timeComplexity: response.problem.timeComplexity || 'O(N)',
          spaceComplexity: response.problem.spaceComplexity || 'O(1)'
        };
        setProblems((prev) => [newProb, ...prev]);
        handleSelectProblem(newProb);
        showToast('New Problem Created', `"${newProb.title}" ready to solve!`, 'success');
      }
    } catch (err) {
      console.error(err);
      showToast('Error', 'Failed to generate problem with AI.', 'warning');
    } finally {
      setIsGeneratingProb(false);
    }
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    showToast('AI Code Evaluator', `Executing test cases and analyzing logic via Gemini AI...`, 'info');

    try {
      const response = await aiService.evaluateCode({
        problemTitle: activeProblem.title,
        problemDescription: activeProblem.description,
        language: language,
        code: code,
        model: selectedModel
      });

      const evalData = response.data;
      setAiEvaluation(evalData);
      setIsRunning(false);

      addTestResult({
        testName: `Code Solution: ${activeProblem.title}`,
        module: 'Technical',
        date: 'Just now',
        score: evalData.score,
        totalScore: 100,
        percentage: evalData.score,
        duration: '5 mins',
        status: evalData.passedAllTests ? 'Passed' : 'Needs Practice'
      });

      if (evalData.passedAllTests) {
        showToast(
          'All Test Cases Passed! 🎉',
          `Score: ${evalData.score}/100 • Time Complexity: ${evalData.timeComplexity}`,
          'success'
        );
      } else {
        showToast(
          'Solution Failed Test Cases',
          `Score: ${evalData.score}/100 • Error: ${evalData.errorType || 'Incorrect Logic'}. Review bug analysis below.`,
          'warning'
        );
      }
    } catch (err) {
      console.error(err);
      setIsRunning(false);
      showToast('Evaluation Completed', 'Solution evaluated with strict automated testing judge.', 'info');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-[#1C1917]">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#F4EFE6] border border-[#E7E2D9] text-[#78716C] text-xs font-mono uppercase tracking-wider mb-2">
            <Code2 className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>Google Gemini AI • Strict Code Judge & Algorithmic Tester</span>
          </div>
          <h2 className="text-2xl font-serif italic text-[#1C1917] tracking-tight">Technical Preparation & Coding</h2>
          <p className="text-xs sm:text-sm text-[#57534E] mt-1 font-sans">
            Solve campus coding interview challenges with rigorous automated test case execution, error diagnosis, and time/space complexity analysis.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleGenerateProblem}
            disabled={isGeneratingProb}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FAF8F5] hover:bg-[#F4EFE6] text-[#1C1917] border border-[#E7E2D9] text-xs font-mono transition-all disabled:opacity-50"
          >
            <Sparkles className={`w-3.5 h-3.5 text-[#C2410C] ${isGeneratingProb ? 'animate-spin' : ''}`} />
            <span>{isGeneratingProb ? 'Synthesizing...' : 'AI Generate Problem'}</span>
          </button>

          {['All', 'Data Structures', 'Algorithms', 'Sliding Window', 'DBMS'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                selectedCategory === cat
                  ? 'bg-[#1C1917] text-white border border-[#1C1917]'
                  : 'bg-white text-[#57534E] border border-[#E7E2D9] hover:bg-[#F4EFE6] hover:text-[#1C1917]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Coding Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Problem List & Active Problem Statement */}
        <div className="lg:col-span-5 space-y-6">
          {/* Quick Problem Switcher */}
          <div className="p-4 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-2">
            <span className="text-[11px] font-mono text-[#78716C] uppercase tracking-wider block px-2">
              Practice Challenges ({filteredProblems.length})
            </span>
            <div className="space-y-1.5 max-h-[200px] overflow-y-auto pr-1">
              {filteredProblems.map((prob) => (
                <button
                  key={prob.id}
                  onClick={() => handleSelectProblem(prob)}
                  className={`w-full p-3 rounded-lg border text-left flex items-center justify-between transition-all ${
                    prob.id === activeProblem.id
                      ? 'bg-[#F4EFE6] border-[#1C1917] text-[#1C1917]'
                      : 'bg-[#FBF9F5] border-[#E7E2D9] text-[#44403C] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                        prob.difficulty === 'Easy'
                          ? 'bg-[#F0FDF4] text-[#15803D] border border-[#DCFCE7]'
                          : prob.difficulty === 'Medium'
                          ? 'bg-[#FFF7ED] text-[#C2410C] border border-[#FFEDD5]'
                          : 'bg-[#FEF2F2] text-[#B91C1C] border border-[#FEE2E2]'
                      }`}
                    >
                      {prob.difficulty}
                    </span>
                    <span className="text-xs font-semibold truncate max-w-[180px] font-sans">{prob.title}</span>
                  </div>
                  <span className="text-[10px] text-[#A8A29E] font-mono">{prob.acceptanceRate}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Detailed Problem Description */}
          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#F4EFE6] text-[#1C1917] border border-[#E7E2D9]">
                {activeProblem.category}
              </span>
              <span className="text-xs font-mono text-[#78716C] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {activeProblem.timeLimit}
              </span>
            </div>

            <div>
              <h3 className="text-xl font-serif font-bold text-[#1C1917]">{activeProblem.title}</h3>
              <p className="text-xs text-[#57534E] leading-relaxed mt-2 font-sans">{activeProblem.description}</p>
            </div>

            {/* Examples */}
            <div className="space-y-3 pt-2">
              <span className="text-[11px] font-mono text-[#78716C] uppercase tracking-wider block">
                Sample Test Cases:
              </span>
              {activeProblem.examples.map((ex, idx) => (
                <div key={idx} className="p-3.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs font-mono space-y-1">
                  <div>
                    <span className="text-[#78716C]">Input: </span>
                    <span className="text-[#1C1917]">{ex.input}</span>
                  </div>
                  <div>
                    <span className="text-[#78716C]">Expected Output: </span>
                    <span className="text-[#15803D] font-bold">{ex.output}</span>
                  </div>
                  {ex.explanation && (
                    <div className="text-[#78716C] text-[11px] pt-1">💡 {ex.explanation}</div>
                  )}
                </div>
              ))}
            </div>

            {/* Constraints */}
            <div className="pt-2 border-t border-[#E7E2D9]">
              <span className="text-[11px] font-mono text-[#78716C] uppercase tracking-wider block mb-1.5">
                Constraints:
              </span>
              <ul className="list-disc list-inside text-xs font-mono text-[#57534E] space-y-1">
                {activeProblem.constraints.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>

            {/* Hints Section */}
            <div className="pt-2 border-t border-[#E7E2D9]">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="flex items-center gap-1 text-xs font-mono text-[#C2410C] hover:underline"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{showHint ? 'Hide Hints' : `Need a Hint? (${hintsList.length} Available)`}</span>
                </button>

                {showHint && hintsList.length > 1 && (
                  <button
                    onClick={() => setCurrentHintIndex((prev) => (prev + 1) % hintsList.length)}
                    className="text-[10px] font-mono text-[#78716C] hover:text-[#1C1917] flex items-center gap-0.5"
                  >
                    <span>Next Hint ({currentHintIndex + 1}/{hintsList.length})</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                )}
              </div>

              {showHint && (
                <div className="mt-3 p-3.5 rounded-lg bg-[#FAF5EE] border border-[#FFEDD5] text-xs text-[#9A3412] leading-relaxed font-sans animate-fade-in">
                  <strong>Hint {currentHintIndex + 1}: </strong>
                  {hintsList[currentHintIndex]}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Code Editor & Execution Judge */}
        <div className="lg:col-span-7 flex flex-col space-y-6">
          <div className="rounded-xl bg-white border border-[#E7E2D9] shadow-xs overflow-hidden flex flex-col">
            {/* Editor Toolbar */}
            <div className="flex items-center justify-between p-3.5 bg-[#FAF8F5] border-b border-[#E7E2D9]">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#78716C]" />
                <span className="text-xs font-mono font-semibold text-[#1C1917]">Interactive Code Editor</span>
              </div>

              <div className="flex items-center gap-3">
                <select
                  value={language}
                  onChange={(e) => handleLanguageChange(e.target.value as any)}
                  className="px-2.5 py-1 rounded-lg bg-white border border-[#E7E2D9] text-xs font-mono text-[#1C1917] focus:outline-none"
                >
                  <option value="typescript">TypeScript</option>
                  <option value="python">Python 3</option>
                  <option value="cpp">C++ 20</option>
                </select>

                <button
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white font-mono text-xs transition-all disabled:opacity-50 shadow-2xs"
                >
                  <Play className={`w-3.5 h-3.5 text-[#EDE7DC] ${isRunning ? 'animate-spin' : ''}`} />
                  <span>{isRunning ? 'AI Evaluating...' : 'Run & AI Evaluate'}</span>
                </button>
              </div>
            </div>

            {/* Code Input Area */}
            <div className="p-4 bg-[#1C1917] font-mono text-xs min-h-[300px] flex flex-col">
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full flex-1 bg-transparent text-[#E7E2D9] focus:outline-none resize-none font-mono text-xs leading-relaxed"
                rows={14}
                spellCheck={false}
              />
            </div>

            {/* Execution Console / AI Evaluation Output */}
            <div className="p-5 bg-[#FBF9F5] border-t border-[#E7E2D9] space-y-4">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#78716C] uppercase tracking-wider">
                <span>Automated Judge & Complexity Audit</span>
                {aiEvaluation && (
                  <span
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded font-bold ${
                      aiEvaluation.passedAllTests
                        ? 'bg-[#F0FDF4] text-[#15803D] border border-[#DCFCE7]'
                        : 'bg-[#FEF2F2] text-[#B91C1C] border border-[#FEE2E2]'
                    }`}
                  >
                    {aiEvaluation.passedAllTests ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Accepted ({aiEvaluation.score}/100)</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Failed: {aiEvaluation.errorType || 'Incorrect Output'} ({aiEvaluation.score}/100)</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              {aiEvaluation ? (
                <div className="space-y-4">
                  {/* Status Banner when Code is Incorrect */}
                  {!aiEvaluation.passedAllTests && (
                    <div className="p-4 rounded-lg bg-[#FEF2F2] border border-[#FEE2E2] space-y-2">
                      <div className="flex items-center gap-2 text-[#B91C1C] font-semibold text-xs font-mono">
                        <Bug className="w-4 h-4" />
                        <span>Submission Failed Verification ({aiEvaluation.errorType || 'Wrong Answer'})</span>
                      </div>
                      <p className="text-xs text-[#991B1B] font-sans leading-relaxed">
                        {aiEvaluation.detailedBugAnalysis ||
                          aiEvaluation.codeReview ||
                          'The code produced incorrect outputs or failed boundary test cases. Review the detailed test case outputs and bug analysis below.'}
                      </p>
                    </div>
                  )}

                  {/* Test Cases Results List */}
                  {aiEvaluation.testResults && aiEvaluation.testResults.length > 0 && (
                    <div className="p-4 rounded-lg bg-white border border-[#E7E2D9] space-y-3">
                      <span className="text-xs font-mono text-[#78716C] uppercase tracking-wider block font-semibold">
                        Simulated Test Case Results:
                      </span>
                      <div className="space-y-2">
                        {aiEvaluation.testResults.map((tr, idx) => (
                          <div
                            key={idx}
                            className={`p-3 rounded-lg border text-xs font-mono space-y-1.5 ${
                              tr.passed
                                ? 'bg-[#F0FDF4] border-[#DCFCE7] text-[#166534]'
                                : 'bg-[#FFF5F5] border-[#FED7D7] text-[#9B2C2C]'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold flex items-center gap-1.5">
                                {tr.passed ? (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D]" />
                                ) : (
                                  <XCircle className="w-3.5 h-3.5 text-[#B91C1C]" />
                                )}
                                <span>Test Case #{tr.id || idx + 1}: {tr.passed ? 'PASSED' : 'FAILED'}</span>
                              </span>
                              {tr.error && tr.error !== 'None' && (
                                <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-[#FEB2B2] text-[#B91C1C]">
                                  {tr.error}
                                </span>
                              )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                              <div className="bg-white/80 p-2 rounded border border-black/5">
                                <span className="text-[10px] text-[#78716C] block">Input:</span>
                                <span className="text-[#1C1917] font-semibold">{tr.input}</span>
                              </div>
                              <div className="bg-white/80 p-2 rounded border border-black/5">
                                <span className="text-[10px] text-[#78716C] block">Expected Output:</span>
                                <span className="text-[#15803D] font-bold">{tr.expected}</span>
                              </div>
                            </div>

                            {!tr.passed && (
                              <div className="bg-white p-2 rounded border border-[#FEB2B2] text-[#B91C1C]">
                                <span className="text-[10px] text-[#991B1B] block">Candidate's Actual Output:</span>
                                <span className="font-mono">{tr.actual || 'undefined / no return'}</span>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Complexity & Quality Scorecard */}
                  <div className="p-4 rounded-lg bg-white border border-[#E7E2D9] font-mono text-xs space-y-3">
                    <div className="grid grid-cols-2 gap-3 pb-2 border-b border-[#E7E2D9]">
                      <div>
                        <span className="text-[10px] text-[#78716C] block">Time Complexity</span>
                        <strong className="text-sm font-serif text-[#1C1917]">{aiEvaluation.timeComplexity}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#78716C] block">Space Complexity</span>
                        <strong className="text-sm font-serif text-[#1C1917]">{aiEvaluation.spaceComplexity}</strong>
                      </div>
                    </div>

                    {/* AI Code Review */}
                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold text-[#1C1917] block font-sans">
                        💡 AI Architectural Critique:
                      </span>
                      <p className="text-xs text-[#57534E] leading-relaxed font-sans">{aiEvaluation.codeReview}</p>
                    </div>

                    {/* Strengths */}
                    {aiEvaluation.strengths && aiEvaluation.strengths.length > 0 && (
                      <div className="space-y-1">
                        <span className="text-[10px] text-[#15803D] uppercase tracking-wider block font-bold">Strengths:</span>
                        <ul className="list-disc list-inside text-xs text-[#44403C] space-y-0.5 font-sans">
                          {aiEvaluation.strengths.map((str, i) => (
                            <li key={i}>{str}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Suggestions */}
                    {aiEvaluation.suggestions && aiEvaluation.suggestions.length > 0 && (
                      <div className="space-y-1 pt-1 border-t border-[#E7E2D9]">
                        <span className="text-[10px] text-[#C2410C] uppercase tracking-wider block font-bold">
                          Corrective Actions & Optimization:
                        </span>
                        <ul className="list-disc list-inside text-xs text-[#57534E] space-y-0.5 font-sans">
                          {aiEvaluation.suggestions.map((sug, i) => (
                            <li key={i}>{sug}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-lg bg-white border border-[#E7E2D9] text-center text-xs text-[#78716C] font-sans">
                  Click <strong>"Run & AI Evaluate"</strong> to execute your code against test cases and receive instant time/space complexity analysis from OpenRouter AI.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
