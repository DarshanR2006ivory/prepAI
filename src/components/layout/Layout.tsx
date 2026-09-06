import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { CommandSearchModal } from './CommandSearchModal';
import { LogoViewerModal } from '../common/LogoViewerModal';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

interface LayoutProps {
  children?: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { toasts, removeToast } = useApp();
  const location = useLocation();

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  if (isAuthPage) {
    return (
      <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917] relative flex flex-col justify-center selection:bg-[#E7E2D9] selection:text-[#1C1917]">
        <div className="fixed inset-0 bg-editorial-grid opacity-75 pointer-events-none" />
        <div className="fixed top-0 left-1/3 w-[500px] h-[500px] bg-[#EDE7DC]/40 rounded-full blur-[120px] pointer-events-none" />
        <div className="fixed bottom-0 right-1/4 w-[450px] h-[450px] bg-[#E7E2D9]/40 rounded-full blur-[120px] pointer-events-none" />

        <main className="relative z-10 w-full px-4 py-8">
          {children || <Outlet />}
        </main>

        <LogoViewerModal />

        {/* Floating Toast Notification Stack */}
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`pointer-events-auto p-3.5 rounded-xl shadow-lg border flex items-start gap-3 backdrop-blur-xl animate-fade-in transition-all ${
                toast.type === 'success'
                  ? 'bg-[#1C1917] border-emerald-600/40 text-[#FBF9F5]'
                  : toast.type === 'warning'
                  ? 'bg-[#1C1917] border-amber-600/40 text-[#FBF9F5]'
                  : 'bg-[#1C1917] border-[#44403C] text-[#FBF9F5]'
              }`}
            >
              {toast.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              ) : toast.type === 'warning' ? (
                <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              ) : (
                <Info className="w-5 h-5 text-[#D3CBBE] flex-shrink-0 mt-0.5" />
              )}
              <div className="flex-1 min-w-0">
                <h5 className="text-xs font-semibold text-white tracking-wide">{toast.title}</h5>
                <p className="text-xs text-[#D3CBBE] mt-0.5 font-sans">{toast.message}</p>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-[#A8A29E] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917] relative overflow-hidden selection:bg-[#E7E2D9] selection:text-[#1C1917]">
      {/* Subtle Editorial Background Grid & Margin Lines */}
      <div className="fixed inset-0 bg-editorial-grid opacity-75 pointer-events-none" />
      <div className="fixed top-0 left-1/3 w-[500px] h-[500px] bg-[#EDE7DC]/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[450px] h-[450px] bg-[#E7E2D9]/40 rounded-full blur-[120px] pointer-events-none" />

      {/* App Shell */}
      <div className="relative flex min-h-screen z-10">
        {/* Sidebar */}
        <Sidebar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 transition-all duration-300 lg:pl-72">
          <Header onMobileMenuToggle={() => setIsMobileOpen(true)} />

          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {children || <Outlet />}
          </main>
        </div>
      </div>

      {/* Global Command Search Palette */}
      <CommandSearchModal />

      {/* Official Brand Logo Showcase Modal */}
      <LogoViewerModal />

      {/* Floating Toast Notification Stack */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto p-3.5 rounded-xl shadow-lg border flex items-start gap-3 backdrop-blur-xl animate-fade-in transition-all ${
              toast.type === 'success'
                ? 'bg-[#1C1917] border-emerald-600/40 text-[#FBF9F5]'
                : toast.type === 'warning'
                ? 'bg-[#1C1917] border-amber-600/40 text-[#FBF9F5]'
                : 'bg-[#1C1917] border-[#44403C] text-[#FBF9F5]'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            ) : toast.type === 'warning' ? (
              <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            ) : (
              <Info className="w-5 h-5 text-[#D3CBBE] flex-shrink-0 mt-0.5" />
            )}
            <div className="flex-1 min-w-0">
              <h5 className="text-xs font-semibold text-white tracking-wide">{toast.title}</h5>
              <p className="text-xs text-[#D3CBBE] mt-0.5 font-sans">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-[#A8A29E] hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
