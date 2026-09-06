import React, { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  Sparkles,
  Send,
  Bot,
  User,
  Copy,
  Check,
  RotateCcw,
  Mic,
  MicOff,
  Code2,
  BrainCircuit,
  Zap,
  HelpCircle,
  BookOpen,
  ArrowRight,
  Terminal,
  Cpu,
  Layers,
  ChevronDown,
  Download,
  Trash2
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useApp } from '../context/AppContext';
import { aiService } from '../services/aiService';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  model?: string;
  mode?: string;
}

const AVAILABLE_MODELS = [
  { id: 'gemini-3.6-flash', name: 'Gemini 3.6 Flash', desc: 'Ultra-fast, high-precision placement mentor', tag: 'Fast Default' },
  { id: 'gemini-flash-latest', name: 'Gemini Flash Latest', desc: 'Deep mathematical proofs, logic & step-by-step derivations', tag: 'Math & Logic' },
  { id: 'gemini-3.7-flash', name: 'Gemini 3.7 Flash', desc: 'Superior DSA logic, system design & complex reasoning', tag: 'Top Reasoning' }
];

const DOUBT_STARTERS = [
  {
    topic: 'DSA & Coding',
    title: 'Sliding Window vs Two Pointers',
    prompt: 'Explain the exact difference between Sliding Window and Two Pointers. When should I use each in coding rounds with examples and Big-O?',
    mode: 'solve'
  },
  {
    topic: 'Aptitude & Math',
    title: 'Time & Work 10-Second Shortcut',
    prompt: 'Show me the fastest ratio shortcut for solving: "A can do a work in 12 days, B in 18 days. A leaves after 4 days. How many more days for B?" without huge fractions.',
    mode: 'aptitude_trick'
  },
  {
    topic: 'System Design & DBMS',
    title: 'PostgreSQL B-Tree vs Hash Index',
    prompt: 'Why does PostgreSQL default to B-Tree indexes instead of Hash indexes for database columns? Explain range queries and disk block lookups.',
    mode: 'solve'
  },
  {
    topic: 'Create Tricky Doubt',
    title: 'Generate 3 Tricky SQL Concurrency Questions',
    prompt: 'Create 3 tricky campus interview questions on SQL Transaction Isolation Levels (Dirty Read vs Phantom Read vs Non-repeatable Read) with hidden hints and master answers.',
    mode: 'create_doubt'
  },
  {
    topic: 'Code Debugging',
    title: 'Fix Binary Search Integer Overflow',
    prompt: 'Why does `mid = (low + high) / 2` cause bugs in C++/Java? How does `low + (high - low) / 2` prevent integer overflow and what is the bitwise equivalent?',
    mode: 'debug_code'
  }
];

export const DoubtSolverChat: React.FC = () => {
  const { user, showToast } = useApp();
  const [selectedModel, setSelectedModel] = useState<string>('gemini-3.6-flash');
  const [activeMode, setActiveMode] = useState<'solve' | 'create_doubt' | 'debug_code' | 'aptitude_trick'>('solve');
  const [selectedTopic, setSelectedTopic] = useState<string>('General Placement Prep');
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome_msg',
      role: 'assistant',
      content: `### 👋 Hello ${user.name || 'Engineer'}! Welcome to your AI Technical Doubt Mentor.\n\nI am powered by **Google Gemini AI** to help you crack technical and aptitude placement rounds:\n\n- 🔍 **Solve Any Doubt:** Ask about Data Structures, Algorithms, Mathematics, Aptitude Shortcuts, DBMS, OS, or System Design.\n- 🧠 **Create Tricky Practice Doubts:** Generate high-yield campus interview questions with hidden hints and master solutions.\n- 🛠️ **Debug Code & Complexity:** Paste any code snippet to diagnose edge-case failures, runtime bugs, or Big-O bounds.\n\n*Type your doubt or select a prompt starter below to get started!*`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      model: 'gemini-3.6-flash',
      mode: 'solve'
    }
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputMessage).trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: 'usr_' + Date.now(),
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mode: activeMode
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Build conversation history excluding the welcome message
      const historyPayload = messages
        .filter((m) => m.id !== 'welcome_msg')
        .map((m) => ({ role: m.role, content: m.content }));

      const response = await aiService.doubtChat({
        message: query,
        mode: activeMode,
        topic: selectedTopic,
        history: historyPayload,
        model: selectedModel
      });

      const assistantMsg: ChatMessage = {
        id: 'ai_' + Date.now(),
        role: 'assistant',
        content: response.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        model: response.model || selectedModel,
        mode: activeMode
      };

      setMessages((prev) => [...prev, assistantMsg]);
      showToast('Doubt Solved', `Answer generated via ${AVAILABLE_MODELS.find(m => m.id === (response.model || selectedModel))?.name || 'OpenRouter AI'}.`, 'success');
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: 'ai_err_' + Date.now(),
        role: 'assistant',
        content: `⚠️ **Unable to reach OpenRouter model at this moment.**\n\nPlease check your network or select a different model like **GPT-4o Mini** or **DeepSeek V3** from the top selector.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        model: selectedModel
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (content: string, id: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    showToast('Copied to Clipboard', 'Text copied successfully.', 'info');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearChat = () => {
    if (window.confirm('Are you sure you want to reset the doubt chat history?')) {
      setMessages([
        {
          id: 'welcome_msg_reset',
          role: 'assistant',
          content: `### 🔄 Chat Reset\n\nYour doubt solving session has been refreshed. What topic or problem would you like to master next?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          model: selectedModel,
          mode: activeMode
        }
      ]);
      showToast('Chat Cleared', 'Conversation history reset.', 'info');
    }
  };

  const handleExportChat = () => {
    const textData = messages.map(m => `[${m.timestamp}] ${m.role === 'user' ? 'STUDENT' : 'AI MENTOR (' + (m.model || selectedModel) + ')'}:\n${m.content}\n\n-------------------------\n`).join('\n');
    const blob = new Blob([textData], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Placement_Doubt_Notes_${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported', 'Saved doubt notes as Markdown document.', 'success');
  };

  // Speech to text via Web Speech API
  const handleToggleVoice = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      showToast('Speech Not Supported', 'Your browser does not support Web Speech recognition.', 'warning');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        showToast('Listening...', 'Speak your placement doubt clearly.', 'info');
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputMessage((prev) => prev ? `${prev} ${transcript}` : transcript);
        setIsListening(false);
        showToast('Speech Captured', transcript.slice(0, 40) + '...', 'success');
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (e) {
      setIsListening(false);
    }
  };

  return (
    <div className="space-y-6 text-[#1C1917] animate-fade-in max-w-6xl mx-auto">
      {/* Top Header Card */}
      <div className="p-6 rounded-2xl bg-white border border-[#E7E2D9] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#F4EFE6] border border-[#E7E2D9] text-[#78716C] text-xs font-mono uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#C2410C]" />
              <span>Direct OpenRouter AI Connection</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif italic text-[#1C1917] tracking-tight">
              AI Doubt Solver & Technical Mentor
            </h1>
            <p className="text-xs sm:text-sm text-[#57534E] mt-1">
              Clear your doubts on DSA, Math & Aptitude shortcuts, Core CS, and System Design with step-by-step mathematical proofs and live code derivations.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportChat}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FBF9F5] hover:bg-[#F4EFE6] border border-[#E7E2D9] text-xs font-medium text-[#57534E] transition-all"
              title="Download chat as Markdown"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Notes</span>
            </button>
            <button
              onClick={handleClearChat}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FBF9F5] hover:bg-rose-50 hover:text-rose-700 border border-[#E7E2D9] text-xs font-medium text-[#78716C] transition-all"
              title="Clear conversation"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Model & Mode Selection Bar */}
        <div className="mt-6 pt-5 border-t border-[#E7E2D9] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Model Selector */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono font-medium text-[#78716C] uppercase tracking-wider">Model:</span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {AVAILABLE_MODELS.map((m) => {
                const isSelected = selectedModel === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => {
                      setSelectedModel(m.id);
                      showToast('Model Switched', `Switched to ${m.name}`, 'info');
                    }}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-[#1C1917] text-white shadow-xs font-semibold'
                        : 'bg-[#FBF9F5] hover:bg-[#F4EFE6] text-[#57534E] border border-[#E7E2D9]'
                    }`}
                  >
                    <span>{m.name}</span>
                    <span className={`text-[10px] px-1 py-0.2 rounded font-mono ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-[#E7E2D9] text-[#78716C]'
                    }`}>
                      {m.tag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mode Tabs */}
          <div className="flex items-center gap-1.5 bg-[#F4EFE6] p-1 rounded-xl border border-[#E7E2D9] self-start lg:self-auto">
            <button
              onClick={() => setActiveMode('solve')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeMode === 'solve'
                  ? 'bg-white text-[#1C1917] shadow-xs font-semibold'
                  : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5 text-[#C2410C]" />
              <span>Solve Doubt</span>
            </button>
            <button
              onClick={() => setActiveMode('create_doubt')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeMode === 'create_doubt'
                  ? 'bg-white text-[#1C1917] shadow-xs font-semibold'
                  : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              <BrainCircuit className="w-3.5 h-3.5 text-blue-600" />
              <span>Create Doubts</span>
            </button>
            <button
              onClick={() => setActiveMode('debug_code')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeMode === 'debug_code'
                  ? 'bg-white text-[#1C1917] shadow-xs font-semibold'
                  : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              <Code2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Debug Code</span>
            </button>
            <button
              onClick={() => setActiveMode('aptitude_trick')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeMode === 'aptitude_trick'
                  ? 'bg-white text-[#1C1917] shadow-xs font-semibold'
                  : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-amber-600" />
              <span>Math Tricks</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chat Feed */}
        <div className="lg:col-span-8 flex flex-col h-[650px] bg-white rounded-2xl border border-[#E7E2D9] shadow-xs overflow-hidden">
          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 sm:gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="w-8 h-8 rounded-lg bg-[#1C1917] text-white flex items-center justify-center shrink-0 mt-1 shadow-xs">
                      <Bot className="w-4 h-4 text-[#D3CBBE]" />
                    </div>
                  )}

                  <div className={`flex flex-col max-w-[88%] sm:max-w-[82%] ${isUser ? 'items-end' : 'items-start'}`}>
                    {/* Role & Model Header */}
                    <div className="flex items-center gap-2 mb-1 text-[11px] font-mono text-[#78716C]">
                      <span>{isUser ? (user.name || 'You') : 'OpenRouter Mentor'}</span>
                      {!isUser && msg.model && (
                        <span className="px-1.5 py-0.5 rounded bg-[#F4EFE6] border border-[#E7E2D9] text-[#78716C] text-[10px]">
                          {AVAILABLE_MODELS.find(m => m.id === msg.model)?.name || msg.model}
                        </span>
                      )}
                      <span>• {msg.timestamp}</span>
                    </div>

                    {/* Message Bubble */}
                    <div
                      className={`relative p-4 rounded-2xl text-xs sm:text-sm leading-relaxed transition-all shadow-2xs ${
                        isUser
                          ? 'bg-[#1C1917] text-[#FBF9F5] rounded-tr-xs'
                          : 'bg-[#FBF9F5] text-[#1C1917] border border-[#E7E2D9] rounded-tl-xs'
                      }`}
                    >
                      {isUser ? (
                        <p className="whitespace-pre-wrap font-sans">{msg.content}</p>
                      ) : (
                        <div className="space-y-3 prose prose-stone max-w-none text-xs sm:text-sm">
                          <ReactMarkdown
                            components={{
                              h1: ({ children }) => <h1 className="text-base font-bold text-[#1C1917] mt-2 mb-1">{children}</h1>,
                              h2: ({ children }) => <h2 className="text-sm font-bold text-[#1C1917] mt-2 mb-1">{children}</h2>,
                              h3: ({ children }) => <h3 className="text-xs font-bold text-[#1C1917] uppercase tracking-wide mt-2 mb-1">{children}</h3>,
                              p: ({ children }) => <p className="mb-2 leading-relaxed text-[#292524]">{children}</p>,
                              ul: ({ children }) => <ul className="list-disc pl-4 space-y-1 my-1 text-[#292524]">{children}</ul>,
                              ol: ({ children }) => <ol className="list-decimal pl-4 space-y-1 my-1 text-[#292524]">{children}</ol>,
                              li: ({ children }) => <li className="text-[#292524]">{children}</li>,
                              code: ({ inline, className, children, ...props }: any) => {
                                const match = /language-(\w+)/.exec(className || '');
                                if (!inline) {
                                  return (
                                    <div className="my-2 rounded-lg bg-[#1C1917] text-[#FBF9F5] p-3 text-xs font-mono overflow-x-auto border border-[#2E2A27]">
                                      <code>{children}</code>
                                    </div>
                                  );
                                }
                                return (
                                  <code className="px-1.5 py-0.5 rounded bg-[#E7E2D9] text-[#1C1917] font-mono text-[11px]" {...props}>
                                    {children}
                                  </code>
                                );
                              }
                            }}
                          >
                            {msg.content}
                          </ReactMarkdown>
                        </div>
                      )}

                      {/* Copy Button */}
                      {!isUser && (
                        <div className="mt-3 pt-2 border-t border-[#E7E2D9]/70 flex items-center justify-between text-[11px] font-mono text-[#78716C]">
                          <span>Placement Verified</span>
                          <button
                            onClick={() => handleCopy(msg.content, msg.id)}
                            className="flex items-center gap-1 hover:text-[#1C1917] transition-all"
                            title="Copy reply"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-600" />
                                <span className="text-emerald-700">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy Answer</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {isUser && (
                    <div className="w-8 h-8 rounded-lg bg-[#F4EFE6] border border-[#E7E2D9] text-[#1C1917] flex items-center justify-center shrink-0 mt-1 shadow-xs">
                      <User className="w-4 h-4 text-[#78716C]" />
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex gap-3 items-start animate-pulse">
                <div className="w-8 h-8 rounded-lg bg-[#1C1917] text-white flex items-center justify-center shrink-0 mt-1">
                  <Bot className="w-4 h-4 text-[#D3CBBE]" />
                </div>
                <div className="p-4 rounded-2xl rounded-tl-xs bg-[#FBF9F5] border border-[#E7E2D9] space-y-2 max-w-sm">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#78716C]">
                    <Sparkles className="w-3.5 h-3.5 text-[#C2410C] animate-spin" />
                    <span>Inference running on {AVAILABLE_MODELS.find(m => m.id === selectedModel)?.name}...</span>
                  </div>
                  <div className="h-2 bg-[#E7E2D9] rounded w-3/4"></div>
                  <div className="h-2 bg-[#E7E2D9] rounded w-1/2"></div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Box */}
          <div className="p-4 bg-white border-t border-[#E7E2D9]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex flex-col gap-2"
            >
              <div className="relative flex items-center bg-[#FBF9F5] rounded-xl border border-[#E7E2D9] focus-within:border-[#1C1917] focus-within:ring-1 focus-within:ring-[#1C1917] transition-all">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder={
                    activeMode === 'create_doubt'
                      ? 'e.g., Generate 3 tricky binary tree recursion questions with hidden answers...'
                      : activeMode === 'debug_code'
                      ? 'Paste your code and describe the failing test case or bug...'
                      : activeMode === 'aptitude_trick'
                      ? 'Type any math/aptitude topic or problem for a 10-second shortcut...'
                      : 'Ask any technical placement doubt or conceptual question...'
                  }
                  rows={2}
                  className="w-full px-4 py-3 bg-transparent text-xs sm:text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-hidden resize-none"
                />

                <div className="flex items-center gap-1.5 pr-3">
                  <button
                    type="button"
                    onClick={handleToggleVoice}
                    className={`p-2 rounded-lg transition-all ${
                      isListening
                        ? 'bg-rose-500 text-white animate-pulse'
                        : 'bg-white hover:bg-[#F4EFE6] text-[#78716C] border border-[#E7E2D9]'
                    }`}
                    title={isListening ? 'Stop listening' : 'Voice speech input'}
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </button>

                  <button
                    type="submit"
                    disabled={!inputMessage.trim() || isLoading}
                    className={`p-2.5 rounded-lg font-medium text-xs transition-all flex items-center gap-1 ${
                      inputMessage.trim() && !isLoading
                        ? 'bg-[#1C1917] hover:bg-[#2E2A27] text-white shadow-xs'
                        : 'bg-[#E7E2D9] text-[#A8A29E] cursor-not-allowed'
                    }`}
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-[#78716C] px-1">
                <span>Press <kbd className="px-1 py-0.5 rounded bg-[#E7E2D9] text-[#1C1917] text-[10px]">Enter</kbd> to send • <kbd className="px-1 py-0.5 rounded bg-[#E7E2D9] text-[#1C1917] text-[10px]">Shift+Enter</kbd> for new line</span>
                <span>Active Model: {AVAILABLE_MODELS.find(m => m.id === selectedModel)?.name}</span>
              </div>
            </form>
          </div>
        </div>

        {/* Sidebar: High-Yield Starter Prompts & Concept Cards */}
        <div className="lg:col-span-4 space-y-6">
          {/* Quick Doubt Starters */}
          <div className="p-5 rounded-2xl bg-white border border-[#E7E2D9] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1C1917] flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#C2410C]" />
                <span>High-Yield Placement Doubts</span>
              </h3>
            </div>
            <p className="text-xs text-[#78716C]">
              Click any high-frequency campus interview query to load into the AI solver:
            </p>

            <div className="space-y-2 pt-1">
              {DOUBT_STARTERS.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveMode(s.mode as any);
                    setSelectedTopic(s.topic);
                    handleSendMessage(s.prompt);
                  }}
                  className="w-full text-left p-3 rounded-xl bg-[#FBF9F5] hover:bg-[#F4EFE6] border border-[#E7E2D9] transition-all group"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#78716C] mb-1">
                    <span className="px-1.5 py-0.5 rounded bg-white border border-[#E7E2D9] text-[#C2410C]">
                      {s.topic}
                    </span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <h4 className="text-xs font-semibold text-[#1C1917] group-hover:text-[#C2410C] transition-colors">
                    {s.title}
                  </h4>
                  <p className="text-[11px] text-[#78716C] line-clamp-2 mt-0.5">
                    {s.prompt}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Model Intelligence Guide */}
          <div className="p-5 rounded-2xl bg-[#FBF9F5] border border-[#E7E2D9] space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1C1917] flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-[#C2410C]" />
              <span>Recommended Models by Round</span>
            </h3>

            <div className="space-y-2.5 text-xs text-[#57534E]">
              <div className="p-2.5 rounded-lg bg-white border border-[#E7E2D9]">
                <span className="font-semibold text-[#1C1917] block">DeepSeek R1 / DeepSeek V3</span>
                <span className="text-[11px] text-[#78716C]">Best for: Mathematical proofs, rigorous logic, DSA edge cases, DP state transitions.</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-[#E7E2D9]">
                <span className="font-semibold text-[#1C1917] block">GPT-4o Mini / Gemini 2.0</span>
                <span className="text-[11px] text-[#78716C]">Best for: Fast conversational doubt clearing, rapid coding syntax, and full-stack explanations.</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-[#E7E2D9]">
                <span className="font-semibold text-[#1C1917] block">Claude 3.5 Haiku</span>
                <span className="text-[11px] text-[#78716C]">Best for: System Design architecture, concise trade-off tables, and resume project explanations.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
