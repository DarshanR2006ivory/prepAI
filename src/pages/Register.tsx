import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Lock,
  Mail,
  User,
  GraduationCap,
  Briefcase,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Eye,
  EyeOff,
  Calendar,
  ChevronDown
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HireMindLogo } from '../components/common/HireMindLogo';
import { TECHNICAL_AND_DEGREE_COURSES, POPULAR_COURSE_SHORTCUTS } from '../data/courses';

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const { updateUserProfile, showToast, setIsAuthenticated, setIsLogoViewerOpen } = useApp();
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    course: 'B.Tech CSE',
    dob: '',
    password: '',
    college: '',
    semester: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.course.trim() ||
      !formData.dob.trim() ||
      !formData.college.trim() ||
      !formData.semester.trim() ||
      !formData.password.trim()
    ) {
      showToast('Missing Fields', 'Please complete all required fields (including Course & Date of Birth).', 'warning');
      return;
    }

    updateUserProfile({
      name: formData.name,
      email: formData.email,
      course: formData.course.trim(),
      dob: formData.dob,
      college: formData.college,
      branch: formData.course.trim(),
      semester: formData.semester
    });

    setIsAuthenticated(true);
    sessionStorage.setItem('hiremind_auth', 'true');
    localStorage.setItem('hiremind_auth', 'true');
    showToast('Account Created!', `Welcome to HireMind, ${formData.name}!`, 'success');
    navigate('/');
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 text-[#1C1917]">
      <div className="w-full max-w-lg bg-white border border-[#E7E2D9] rounded-xl p-8 shadow-xs space-y-6 relative overflow-hidden">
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

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-[#78716C] mb-1">Full Name *</label>
              <div className="relative">
                <User className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="e.g. Aarav Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#1C1917] font-sans"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-[#78716C] mb-1">Email ID *</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="email"
                  placeholder="student@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#1C1917] font-sans"
                  required
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-[#78716C] mb-1">Date of Birth (DOB) *</label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                <input
                  id="register-dob-input"
                  type="date"
                  max={new Date().toISOString().split('T')[0]}
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#1C1917] font-sans"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-[#78716C] mb-1">College / University *</label>
              <div className="relative">
                <GraduationCap className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="e.g. NIET / State University"
                  value={formData.college}
                  onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#1C1917] font-sans"
                  required
                />
              </div>
            </div>
          </div>

          {/* Course Dropdown Menu */}
          <div className="space-y-2">
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="register-course-select" className="block text-xs font-mono text-[#78716C]">
                Course / Degree Program <span className="text-[#0052CC]">*</span>
              </label>
              <span className="text-[10px] font-mono text-[#0052CC]">Dropdown Menu</span>
            </div>
            <div className="relative">
              <GraduationCap className="w-4 h-4 text-[#0052CC] absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              <select
                id="register-course-select"
                value={
                  TECHNICAL_AND_DEGREE_COURSES.some((c) => c.label === formData.course || c.fullName === formData.course)
                    ? (TECHNICAL_AND_DEGREE_COURSES.find((c) => c.label === formData.course || c.fullName === formData.course)?.label || formData.course)
                    : 'custom'
                }
                onChange={(e) => {
                  const val = e.target.value;
                  if (val !== 'custom') {
                    setFormData({ ...formData, course: val });
                  }
                }}
                className="w-full pl-9 pr-9 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#BFDBFE] text-xs text-[#1C1917] focus:outline-none focus:border-[#0052CC] font-sans font-medium appearance-none cursor-pointer"
                required
              >
                <option value="" disabled>Select your course from dropdown...</option>
                {Array.from(new Set(TECHNICAL_AND_DEGREE_COURSES.map((c) => c.category))).map((category) => (
                  <optgroup key={category} label={category}>
                    {TECHNICAL_AND_DEGREE_COURSES.filter((c) => c.category === category).map((item) => (
                      <option key={item.label} value={item.label}>
                        {item.label} — {item.fullName}
                      </option>
                    ))}
                  </optgroup>
                ))}
                <option value="custom">✏️ Other / Custom Course</option>
              </select>
              <ChevronDown className="w-4 h-4 text-[#78716C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Quick course options */}
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              <span className="text-[10px] font-mono text-[#78716C]">Quick pick:</span>
              {POPULAR_COURSE_SHORTCUTS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFormData({ ...formData, course: c })}
                  className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-all ${
                    formData.course === c
                      ? 'bg-[#0052CC] text-white border-[#0052CC] font-bold'
                      : 'bg-white text-[#334155] border-[#E7E2D9] hover:border-[#0052CC] hover:text-[#0052CC]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Manual text input to customize specialization if needed */}
            <div className="relative">
              <input
                type="text"
                placeholder="Or type custom e.g. BCA Cloud & DevOps, B.Tech CSE..."
                value={formData.course}
                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                className="w-full px-3.5 py-2 rounded-lg bg-white border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#0052CC] font-sans"
                required
              />
            </div>
          </div>

          {/* Semester / Year */}
          <div>
            <label className="block text-xs font-mono text-[#78716C] mb-1">Semester / Year *</label>
            <select
              id="register-semester-select"
              value={formData.semester}
              onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
              className="w-full px-3 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#0052CC] font-sans cursor-pointer"
              required
            >
              <option value="" disabled>Select Current Semester / Academic Standing</option>
              <option value="1st Semester">1st Semester</option>
              <option value="2nd Semester">2nd Semester</option>
              <option value="3rd Semester">3rd Semester</option>
              <option value="4th Semester">4th Semester</option>
              <option value="5th Semester">5th Semester</option>
              <option value="6th Semester">6th Semester</option>
              <option value="7th Semester">7th Semester</option>
              <option value="8th Semester">8th Semester</option>
              <option value="Graduated">Graduated / Alum</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-mono text-[#78716C] mb-1">Password *</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                id="register-password-input"
                type={showPassword ? 'text' : 'password'}
                placeholder="Choose a strong password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-9 pr-10 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#1C1917] font-mono"
                required
              />
              <button
                id="toggle-register-password-visibility-btn"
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
            <span>Complete Registration & Open Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center text-xs text-[#78716C] font-sans">
          Already registered?{' '}
          <Link to="/login" className="text-[#C2410C] hover:underline font-medium">
            Sign In Here
          </Link>
        </div>
      </div>
    </div>
  );
};
