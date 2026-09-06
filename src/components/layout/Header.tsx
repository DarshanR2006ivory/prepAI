import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  Search,
  Flame,
  Bell,
  Sparkles,
  Zap,
  CheckCircle2,
  ChevronRight,
  Shield,
  Palette,
  Eye
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { HireMindLogo } from '../common/HireMindLogo';

interface HeaderProps {
  onMobileMenuToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMobileMenuToggle }) => {
  const { user, readinessScore, setIsSearchOpen, setIsLogoViewerOpen, toasts, removeToast } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/':
        return 'Placement Readiness Dashboard';
      case '/profile':
        return 'Candidate Profile & Career Targets';
      case '/doubt-solver':
        return 'AI Doubt Solver & Technical Mentor';
      case '/resume-analyzer':
        return 'AI Resume Analyzer & ATS Score';
      case '/aptitude':
        return 'Aptitude & Reasoning Practice';
      case '/technical':
        return 'Technical Coding & Core CS';
      case '/mock-interview':
        return 'AI Simulated Video Mock Interview';
      case '/voice-interview':
        return 'AI Conversational Voice Interview';
      case '/performance':
        return 'In-Depth Performance Analytics';
      case '/progress':
        return 'Milestones & 30-Day Sprint Roadmap';
      case '/recommendations':
        return 'Personalized AI Recommendations';
      case '/history':
        return 'Test & Mock Interview History';
      case '/admin':
        return 'TPO Placement Cell Admin Portal';
      case '/login':
        return 'Account Sign In';
      case '/register':
        return 'Create Student Account';
      default:
        return 'HireMind';
    }
  };

  const sampleNotifications = [
    {
      id: 'notif_1',
      title: 'Amazon Campus Drive Scheduled',
      time: 'Starts in 12 days',
      desc: 'Tier-1 SDE Online Assessment opens next week. Complete 2 mock tests to qualify.',
      unread: true
    },
    {
      id: 'notif_2',
      title: 'Resume ATS Score Improved (+6 pts)',
      time: '2 hours ago',
      desc: 'Quantified project bullets boosted your impact score to 88/100.',
      unread: false
    },
    {
      id: 'notif_3',
      title: 'Daily Streak Maintained!',
      time: 'Today',
      desc: '14-Day consistent practice streak unlocked the "Disciplined Coder" badge.',
      unread: false
    }
  ];

  return (
    <header className="sticky top-0 z-30 h-18 bg-white/95 backdrop-blur-xl border-b border-[#E7E2D9] px-4 lg:px-8 flex items-center justify-between text-black">
      {/* Left side: Hamburger + Brand Logo on Mobile + Breadcrumb */}
      <div className="flex items-center gap-3 lg:gap-4 min-w-0">
        <button
          onClick={onMobileMenuToggle}
          className="lg:hidden p-2 rounded-lg text-black hover:bg-[#F5F5F4] focus:outline-none"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Mobile HireMind Logo (tap to view logo) */}
        <div
          className="lg:hidden flex items-center cursor-pointer shrink-0"
          onClick={() => setIsLogoViewerOpen(true)}
          title="Tap to view HireMind logo"
        >
          <HireMindLogo size={32} showText={false} variant="light" />
        </div>

        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-black">
            <span className="font-semibold">Vol. 2026</span>
            <ChevronRight className="w-3 h-3 text-black" />
            <span className="text-black font-bold truncate">{getPageTitle()}</span>
          </div>
          <h1 className="text-lg lg:text-xl font-serif italic font-semibold text-black tracking-tight truncate">
            {getPageTitle()}
          </h1>
        </div>
      </div>

      {/* Right side: View Logo, Search, Streak, Level XP, Notifications, Profile button */}
      <div className="flex items-center gap-2 lg:gap-3">
        {/* Quick View Logo Trigger */}
        <button
          onClick={() => setIsLogoViewerOpen(true)}
          className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-[#E7E2D9] text-black hover:text-[#0052CC] hover:border-[#0052CC]/50 transition-all text-xs font-mono font-semibold shadow-2xs"
          title="View full HireMind brand logo"
        >
          <Eye className="w-3.5 h-3.5 text-black" />
          <span className="font-sans">View Logo</span>
        </button>

        {/* Quick Spotlight Search Trigger */}
        <button
          onClick={() => setIsSearchOpen(true)}
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-[#E7E2D9] text-black hover:border-black transition-all text-xs font-semibold shadow-2xs"
        >
          <Search className="w-3.5 h-3.5 text-black" />
          <span className="font-sans">Search dossier...</span>
          <kbd className="px-1.5 py-0.5 rounded bg-[#F1F5F9] border border-[#CBD5E1] text-[10px] text-black font-mono font-bold">
            ⌘K
          </kbd>
        </button>

        {/* Streak Pill */}
        <div
          onClick={() => navigate('/progress')}
          className="cursor-pointer flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF5EE] border border-[#E7E2D9] text-black hover:bg-[#F4EFE6] transition-all text-xs font-mono font-bold"
          title={`${user.streakDays} Day Continuous Practice Streak`}
        >
          <Flame className="w-3.5 h-3.5 fill-[#C2410C] text-[#C2410C]" />
          <span>{user.streakDays}d Streak</span>
        </div>

        {/* Level & XP */}
        <div
          onClick={() => navigate('/progress')}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E7E2D9] text-black hover:bg-[#F5F5F4] transition-all text-xs font-mono cursor-pointer font-semibold"
          title={`${user.experiencePoints} Total XP Earned`}
        >
          <Zap className="w-3.5 h-3.5 text-black" />
          <span className="font-bold">Lvl {user.level}</span>
          <span className="text-[11px] text-[#475569]">({user.experiencePoints} XP)</span>
        </div>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg text-black hover:bg-[#F5F5F4] transition-colors"
            title="Notifications"
          >
            <Bell className="w-4.5 h-4.5 text-black" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C2410C]" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-[#E7E2D9] rounded-xl shadow-xl p-4 z-50 text-[#1C1917] animate-fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-[#E7E2D9]">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#78716C]" />
                  <h4 className="text-sm font-serif italic text-base text-[#1C1917]">Dispatch & Alerts</h4>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F4EFE6] text-[#78716C] border border-[#E7E2D9]">
                  1 Bulletin
                </span>
              </div>

              <div className="mt-3 space-y-2.5 max-h-72 overflow-y-auto">
                {sampleNotifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-3 rounded-lg border transition-colors ${
                      n.unread
                        ? 'bg-[#FAF5EE] border-[#E7E2D9] text-[#1C1917]'
                        : 'bg-[#FBF9F5] border-[#E7E2D9]/70 text-[#57534E]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-xs font-semibold text-[#1C1917] font-sans">{n.title}</p>
                      <span className="text-[10px] font-mono text-[#A8A29E]">{n.time}</span>
                    </div>
                    <p className="text-xs text-[#78716C] leading-relaxed font-sans">{n.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-3 border-t border-[#E7E2D9] flex justify-between items-center text-xs">
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-[#78716C] hover:text-[#1C1917] font-mono"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setShowNotifications(false);
                    navigate('/recommendations');
                  }}
                  className="text-[#1C1917] hover:text-[#C2410C] font-mono font-semibold flex items-center gap-1"
                >
                  View Action Plan <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Avatar Quick Trigger */}
        <button
          onClick={() => navigate('/profile')}
          className="flex items-center gap-2 p-1 rounded-lg hover:bg-[#EDE7DC] transition-colors"
          title="View profile"
        >
          <img
            src={user.avatar}
            alt={user.name}
            className="w-8 h-8 rounded object-cover border border-[#D3CBBE]"
          />
        </button>
      </div>
    </header>
  );
};
