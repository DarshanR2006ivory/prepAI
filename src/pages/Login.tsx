import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Lock,
  Mail,
  ArrowRight,
  ShieldCheck,
  User,
  Eye,
  EyeOff
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HireMindLogo } from '../components/common/HireMindLogo';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { user, showToast, setIsAuthenticated, updateUserProfile, setIsLogoViewerOpen } = useApp();
  const [email, setEmail] = useState(user.email || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<'student' | 'admin'>('student');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      showToast('Validation Error', 'Please enter your email address.', 'warning');
      return;
    }
    if (!password.trim()) {
      showToast('Validation Error', 'Please enter your password.', 'warning');
      return;
    }

    setIsAuthenticated(true);
    sessionStorage.setItem('hiremind_auth', 'true');
    localStorage.setItem('hiremind_auth', 'true');

    if (role === 'student') {
      if (email.trim() !== user.email) {
        updateUserProfile({ email: email.trim() });
      }
      showToast('Signed In Successfully', `Welcome back to HireMind, ${user.name || 'Candidate'}!`, 'success');
      navigate('/');
    } else {
      showToast('Signed In Successfully', `Welcome to HireMind Placement Admin Portal!`, 'success');
      navigate('/admin');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 text-[#1C1917]">
      <div className="w-full max-w-md bg-white border border-[#E7E2D9] rounded-xl p-8 shadow-xs space-y-6 relative overflow-hidden">
        {/* Brand */}
        <div className="text-center flex flex-col items-center space-y-2">
          <div
            className="cursor-pointer group flex flex-col items-center"
            onClick={() => setIsLogoViewerOpen(true)}
            title="Click to view logo in high resolution"
          >
            <HireMindLogo
              size={64}
              showText={true}
              textPosition="bottom"
              showTagline={true}
              variant="light"
            />
          </div>
          <p className="text-xs text-black font-semibold uppercase tracking-wider font-sans pt-1">Smart Hiring Brighter Futures</p>
          <button
            type="button"
            onClick={() => setIsLogoViewerOpen(true)}
            className="text-[11px] font-mono font-semibold text-[#0052CC] hover:text-[#0047BA] hover:underline flex items-center gap-1 mt-0.5"
          >
            <Eye className="w-3 h-3" />
            <span>View Full Logo</span>
          </button>
        </div>

        {/* Role Switcher Pills */}
        <div className="grid grid-cols-2 p-1 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9]">
          <button
            type="button"
            onClick={() => setRole('student')}
            className={`py-2 rounded-md text-xs font-mono transition-all flex items-center justify-center gap-1.5 ${
              role === 'student'
                ? 'bg-[#1C1917] text-white shadow-xs'
                : 'text-[#78716C] hover:text-[#1C1917]'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Student Portal</span>
          </button>

          <button
            type="button"
            onClick={() => setRole('admin')}
            className={`py-2 rounded-md text-xs font-mono transition-all flex items-center justify-center gap-1.5 ${
              role === 'admin'
                ? 'bg-[#1C1917] text-white shadow-xs'
                : 'text-[#78716C] hover:text-[#1C1917]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>TPO Placement Admin</span>
          </button>
        </div>

        {/* Form - Only Email ID and Password */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-[#78716C] mb-1">
              Email ID <span className="text-[#C2410C]">*</span>
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                id="login-email-input"
                type="email"
                placeholder="e.g. student@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#0052CC] font-sans"
                required
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-mono text-[#78716C]">
                Password <span className="text-[#C2410C]">*</span>
              </label>
              <a href="#" className="text-[11px] font-mono text-[#C2410C] hover:underline">Forgot?</a>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                id="login-password-input"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your account password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-10 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#0052CC] font-mono"
                required
              />
              <button
                id="toggle-password-visibility-btn"
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#78716C] hover:text-[#1C1917] transition-colors p-1 focus:outline-none"
                title={showPassword ? 'Hide password' : 'Show password'}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white font-medium text-xs font-mono shadow-xs transition-all"
          >
            <span>Sign In to Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center text-xs text-[#78716C] font-sans pt-2 border-t border-[#E7E2D9]">
          New campus applicant?{' '}
          <Link to="/register" className="text-[#C2410C] hover:underline font-medium">
            Create Student Account
          </Link>
        </div>
      </div>
    </div>
  );
};
