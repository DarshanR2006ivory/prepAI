import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Calculator,
  Code2,
  Video,
  Mic,
  BarChart3,
  TrendingUp,
  Sparkles,
  History,
  ShieldCheck,
  User,
  LogIn,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Flame,
  Award,
  BookOpen,
  MessageSquare,
  Eye
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { HireMindLogo } from '../common/HireMindLogo';

interface SidebarProps {
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, setIsMobileOpen }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, readinessScore, logout, setIsLogoViewerOpen } = useApp();

  const navSections = [
    {
      title: 'Core System',
      items: [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard, badge: `${readinessScore.overall}% Ready` },
        { name: 'Profile & Goals', path: '/profile', icon: User },
        { name: 'AI Resume Analyzer', path: '/resume-analyzer', icon: FileText, highlight: true }
      ]
    },
    {
      title: 'Practice & Prep',
      items: [
        { name: 'AI Doubt Solver', path: '/doubt-solver', icon: MessageSquare, badge: 'Live AI', highlight: true },
        { name: 'Aptitude Practice', path: '/aptitude', icon: Calculator },
        { name: 'Technical & Coding', path: '/technical', icon: Code2 }
      ]
    },
    {
      title: 'AI Mock Rounds',
      items: [
        { name: 'AI Mock Interview', path: '/mock-interview', icon: Video, badge: 'Live AI' },
        { name: 'Voice Interview', path: '/voice-interview', icon: Mic, badge: 'Speech' }
      ]
    },
    {
      title: 'Analytics & Insights',
      items: [
        { name: 'Performance Analysis', path: '/performance', icon: BarChart3 },
        { name: 'Progress & Streaks', path: '/progress', icon: TrendingUp },
        { name: 'AI Recommendations', path: '/recommendations', icon: Sparkles },
        { name: 'Test History', path: '/history', icon: History }
      ]
    },
    {
      title: 'Institution & Auth',
      items: [
        { name: 'Admin Dashboard', path: '/admin', icon: ShieldCheck, role: 'TPO Portal' },
        { name: 'Login / Switch', path: '/login', icon: LogIn }
      ]
    }
  ];

  const handleUserClick = () => {
    setIsMobileOpen(false);
    navigate('/profile');
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside
        id="app-sidebar"
        className={`fixed top-0 bottom-0 left-0 z-40 flex flex-col bg-white text-black border-r border-[#E7E2D9] shadow-xs transition-all duration-300 ${
          isCollapsed ? 'w-20' : 'w-64 lg:w-72'
        } ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Sidebar Header / Brand */}
        <div className={`border-b border-[#E7E2D9] bg-white transition-all ${
          isCollapsed ? 'py-3 px-2 flex flex-col items-center gap-2.5' : 'p-3.5 flex flex-col gap-2.5'
        }`}>
          {!isCollapsed ? (
            <>
              <div className="flex items-center justify-between gap-2">
                <div
                  className="cursor-pointer group min-w-0"
                  onClick={() => navigate('/')}
                  title="Go to Dashboard"
                >
                  <HireMindLogo
                    size={38}
                    showText={true}
                    variant="light"
                  />
                </div>

                {/* Desktop collapse button */}
                <button
                  onClick={() => setIsCollapsed(true)}
                  className="hidden lg:flex items-center justify-center w-7 h-7 rounded text-black hover:bg-[#F5F5F4] transition-colors shrink-0"
                  title="Collapse sidebar"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>

              {/* View Logo Option directly BELOW the logo */}
              <button
                type="button"
                onClick={() => setIsLogoViewerOpen(true)}
                className="w-full flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#F1F5F9] border border-[#E7E2D9] text-xs font-mono font-bold text-black hover:text-[#0052CC] hover:border-[#0052CC]/50 transition-all shadow-2xs group"
                title="View full brand logo in high definition"
              >
                <Eye className="w-3.5 h-3.5 text-black group-hover:text-[#0052CC] transition-colors" />
                <span>View Full Logo</span>
              </button>
            </>
          ) : (
            <>
              <div
                className="w-full flex justify-center cursor-pointer group"
                onClick={() => setIsLogoViewerOpen(true)}
                title="Click to view full logo"
              >
                <HireMindLogo
                  size={34}
                  showText={false}
                  variant="light"
                />
              </div>

              {/* Collapsed View Logo button directly below emblem */}
              <button
                type="button"
                onClick={() => setIsLogoViewerOpen(true)}
                className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#FAF8F5] hover:bg-[#F1F5F9] border border-[#E7E2D9] text-black hover:text-[#0052CC] transition-all shadow-2xs"
                title="View Full Logo"
                aria-label="View Full Logo"
              >
                <Eye className="w-4 h-4" />
              </button>

              {/* Desktop expand button */}
              <button
                onClick={() => setIsCollapsed(false)}
                className="hidden lg:flex items-center justify-center w-7 h-7 rounded text-black hover:bg-[#F5F5F4] transition-colors mt-1"
                title="Expand sidebar"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {navSections.map((section, idx) => (
            <div key={idx} className="space-y-1">
              {!isCollapsed && (
                <p className="px-3 text-[11px] font-mono font-bold text-black uppercase tracking-wider mb-2">
                  {section.title}
                </p>
              )}
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileOpen(false)}
                    title={isCollapsed ? item.name : undefined}
                    className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                      isActive
                        ? 'bg-[#F1F5F9] text-black font-bold border border-[#CBD5E1] shadow-2xs'
                        : 'text-black font-semibold hover:text-black hover:bg-[#F5F5F4]'
                    } ${isCollapsed ? 'justify-center px-0' : ''}`}
                  >
                    <Icon
                      className={`w-4.5 h-4.5 flex-shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                        isActive ? 'text-[#0052CC]' : 'text-black'
                      }`}
                    />

                    {!isCollapsed && (
                      <span className="truncate flex-1 text-left font-sans text-black font-semibold">{item.name}</span>
                    )}

                    {!isCollapsed && item.badge && (
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                          isActive
                            ? 'bg-white text-black border border-[#CBD5E1]'
                            : 'bg-[#F1F5F9] text-black border border-[#E2E8F0]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}

                    {!isCollapsed && item.role && (
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
                        {item.role}
                      </span>
                    )}

                    {/* Active left indicator rule */}
                    {isActive && (
                      <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r bg-[#0052CC]" />
                    )}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </div>

        {/* Sidebar Footer User Card - Clicking navigates to Profile */}
        <div className="p-3 border-t border-[#E7E2D9] bg-[#FAF8F5] flex flex-col gap-2">
          {!isCollapsed ? (
            <div
              onClick={handleUserClick}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleUserClick(); }}
              className="flex items-center gap-3 p-2.5 rounded-lg bg-white border border-[#E7E2D9] hover:border-[#CBD5E1] hover:bg-[#F5F5F4] cursor-pointer transition-all group shadow-2xs"
              title="Click to view and edit Profile"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-9 h-9 rounded object-cover border border-[#E7E2D9] group-hover:border-[#0052CC] transition-colors"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-black group-hover:text-[#0052CC] transition-colors truncate leading-tight">
                  {user.name}
                </p>
                {user.course && (
                  <p className="text-[10px] text-[#0052CC] font-mono truncate font-medium">
                    {user.course}
                  </p>
                )}
                <div className="flex items-center gap-2 text-[11px] text-[#475569] font-mono mt-0.5">
                  <span className="flex items-center gap-1 text-[#C2410C] font-semibold">
                    <Flame className="w-3 h-3 fill-[#C2410C]" /> {user.streakDays}d
                  </span>
                  <span>/</span>
                  <span className="text-black font-semibold">Lvl {user.level}</span>
                </div>
              </div>
            </div>
          ) : (
            <div
              onClick={handleUserClick}
              role="button"
              tabIndex={0}
              className="flex justify-center cursor-pointer p-1 rounded hover:bg-[#F5F5F4]"
              title={`${user.name} (Click to open profile)`}
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded object-cover border border-[#E7E2D9] hover:border-[#0052CC]"
              />
            </div>
          )}

          {!isCollapsed && (
            <button
              onClick={logout}
              className="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded text-[11px] font-mono font-semibold text-black hover:text-rose-700 hover:bg-rose-50 border border-[#E7E2D9] hover:border-rose-300 transition-colors bg-white shadow-2xs"
            >
              <LogOut className="w-3.5 h-3.5 text-black" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </aside>
    </>
  );
};
