import React, { useState, useRef, useEffect } from 'react';
import {
  User,
  GraduationCap,
  Briefcase,
  Code2,
  Globe,
  Save,
  CheckCircle2,
  Sparkles,
  Link,
  Plus,
  X,
  Target,
  Flame,
  Award,
  Upload,
  Camera,
  RotateCcw,
  Loader2,
  Eye,
  ChevronDown
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { initialUserProfile } from '../data/mockData';
import { HireMindLogo } from '../components/common/HireMindLogo';
import { TECHNICAL_AND_DEGREE_COURSES, POPULAR_COURSE_SHORTCUTS } from '../data/courses';

// Helper to validate and optimize image file to avoid exceeding localStorage limits
const processImageFile = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please upload a valid image file (PNG, JPG, JPEG, WEBP, GIF, or SVG).'));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      reject(new Error('Image file is too large. Maximum size is 5MB.'));
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (!result) {
        reject(new Error('Failed to read image file.'));
        return;
      }

      // Preserve vector SVGs and animated GIFs directly
      if (file.type === 'image/svg+xml' || file.type === 'image/gif') {
        resolve(result);
        return;
      }

      // Resize photos/PNGs to compact dimensions (max 400x400) to keep localStorage fast & lean
      const img = new window.Image();
      img.onload = () => {
        const maxDim = 400;
        let width = img.width;
        let height = img.height;

        if (width <= maxDim && height <= maxDim && file.size < 300 * 1024) {
          resolve(result);
          return;
        }

        if (width > height) {
          if (width > maxDim) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          }
        } else {
          if (height > maxDim) {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const outputFormat = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(outputFormat, 0.88));
      };

      img.onerror = () => resolve(result);
      img.src = result;
    };

    reader.onerror = () => reject(new Error('Error reading image file.'));
    reader.readAsDataURL(file);
  });
};

export const Profile: React.FC = () => {
  const { user, updateUserProfile, readinessScore, showToast, setIsLogoViewerOpen } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessingImage, setIsProcessingImage] = useState(false);

  const courseCategories = Array.from(new Set(TECHNICAL_AND_DEGREE_COURSES.map((c) => c.category)));

  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    course: user.course || 'B.Tech Computer Science & Engineering',
    dob: user.dob || '',
    college: user.college,
    branch: user.branch,
    semester: user.semester,
    cgpa: user.cgpa,
    targetRole: user.targetRole,
    targetCompanyTier: user.targetCompanyTier,
    githubUrl: user.githubUrl,
    linkedinUrl: user.linkedinUrl
  });

  const [skills, setSkills] = useState<string[]>(user.skills);
  const [newSkill, setNewSkill] = useState('');

  // Keep form data synchronized if user profile updates
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      name: user.name,
      email: user.email,
      course: user.course || prev.course || 'B.Tech Computer Science & Engineering',
      dob: user.dob || prev.dob || '',
      college: user.college,
      branch: user.branch,
      semester: user.semester,
      cgpa: user.cgpa,
      targetRole: user.targetRole,
      targetCompanyTier: user.targetCompanyTier,
      githubUrl: user.githubUrl,
      linkedinUrl: user.linkedinUrl
    }));
    setSkills(user.skills);
  }, [user]);

  const handleImageFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      showToast('Invalid File Format', 'Please upload a valid image file (PNG, JPG, JPEG, WEBP, GIF, SVG).', 'warning');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast('File Too Large', 'Image size exceeds 5MB limit. Please choose a smaller image.', 'warning');
      return;
    }

    setIsProcessingImage(true);
    try {
      const optimizedDataUrl = await processImageFile(file);
      updateUserProfile({ avatar: optimizedDataUrl });
      showToast('Profile Photo Updated', 'Your profile picture has been updated from your file.', 'success');
    } catch (err: any) {
      showToast('Upload Failed', err?.message || 'Could not process the selected image.', 'warning');
    } finally {
      setIsProcessingImage(false);
    }
  };

  const handleResetAvatar = () => {
    updateUserProfile({ avatar: initialUserProfile.avatar });
    showToast('Avatar Reset', 'Profile picture restored to default avatar.', 'info');
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleImageFile(files[0]);
    }
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      ...formData,
      skills
    });
  };

  return (
    <div className="space-y-8 animate-fade-in text-[#1C1917]">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#F4EFE6] border border-[#E7E2D9] text-[#78716C] text-xs font-mono uppercase tracking-wider mb-2">
            <User className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>Candidate Institutional Profile & Placement Preferences</span>
          </div>
          <h2 className="text-2xl font-serif italic text-[#1C1917] tracking-tight">Candidate Profile & Target Goals</h2>
          <p className="text-xs sm:text-sm text-[#57534E] mt-1 font-sans">
            Configure your target company tier, technical skillset, CGPA, and interview aspirations.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FAF5EE] border border-[#E7E2D9] text-xs font-mono">
            <Flame className="w-4 h-4 text-[#C2410C]" />
            <span className="text-[#57534E]">Level {user.level} Candidate</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Card & Avatar with File Upload & Drag-and-Drop */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`p-6 sm:p-8 rounded-xl bg-white border transition-all shadow-xs flex flex-col md:flex-row items-center md:items-start gap-6 relative ${
            isDragging
              ? 'border-[#C2410C] ring-2 ring-[#C2410C]/20 bg-[#FAF5EE]'
              : 'border-[#E7E2D9]'
          }`}
        >
          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            id="profile-avatar-file-input"
            type="file"
            accept="image/png, image/jpeg, image/jpg, image/webp, image/gif, image/svg+xml"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                handleImageFile(file);
              }
              e.target.value = '';
            }}
          />

          {/* Interactive Avatar with Overlay */}
          <div className="relative group shrink-0">
            <div
              id="profile-avatar-clickable-box"
              onClick={() => fileInputRef.current?.click()}
              className="relative w-28 h-28 rounded-2xl overflow-hidden cursor-pointer border border-[#E7E2D9] shadow-xs group-hover:border-[#1C1917] transition-all bg-[#FAF8F5]"
              title="Click or drag and drop an image file here to change profile photo"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-full h-full object-cover"
              />

              {/* Hover / Drag Overlay */}
              <div
                className={`absolute inset-0 bg-black/50 backdrop-blur-[2px] flex flex-col items-center justify-center text-white transition-opacity ${
                  isDragging || isProcessingImage ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}
              >
                {isProcessingImage ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin text-[#F4EFE6]" />
                    <span className="text-[10px] font-mono mt-1">Uploading...</span>
                  </>
                ) : (
                  <>
                    <Camera className="w-6 h-6 mb-1 text-white" />
                    <span className="text-[10px] font-mono font-medium tracking-wide">
                      {isDragging ? 'Drop File Here' : 'Change Photo'}
                    </span>
                  </>
                )}
              </div>
            </div>

            <span
              className="absolute -bottom-1 -right-1 p-1.5 rounded-md bg-[#15803D] text-white shadow-xs"
              title="Verified Candidate Profile"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Details and Upload Actions */}
          <div className="space-y-3 text-center md:text-left flex-1">
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1C1917] tracking-tight">{formData.name}</h3>

              {/* Course name given by the user at login time & Dropdown Menu */}
              <div className="flex flex-col items-center md:items-start gap-2.5">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                  {/* Current Active Course Badge */}
                  <div
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F0F7FF] border border-[#BFDBFE] text-xs font-mono font-bold text-[#0052CC] shadow-2xs"
                    title="Current enrolled course displayed across your candidate profile"
                  >
                    <GraduationCap className="w-4 h-4 text-[#0052CC] shrink-0" />
                    <span className="font-semibold text-black">Course:</span>
                    <span className="text-[#0052CC]">{formData.course || user.course || 'B.Tech CSE'}</span>
                  </div>

                  {/* Course Dropdown Menu in Profile Header */}
                  <div className="relative inline-block">
                    <select
                      id="profile-header-course-select"
                      value={
                        TECHNICAL_AND_DEGREE_COURSES.some((c) => c.label === formData.course || c.fullName === formData.course)
                          ? (TECHNICAL_AND_DEGREE_COURSES.find((c) => c.label === formData.course || c.fullName === formData.course)?.label || formData.course)
                          : 'custom'
                      }
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val !== 'custom') {
                          setFormData((prev) => ({ ...prev, course: val }));
                          updateUserProfile({ course: val });
                          showToast('Course Updated', `Your profile course was updated to ${val}.`, 'success');
                        }
                      }}
                      className="pl-2.5 pr-7 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#F1F5F9] border border-[#BFDBFE] text-xs font-mono font-bold text-[#1C1917] focus:outline-none focus:border-[#0052CC] appearance-none cursor-pointer shadow-2xs transition-colors"
                      title="Select or switch your course from the dropdown menu"
                    >
                      <option value="" disabled>Change Course (Dropdown)...</option>
                      {courseCategories.map((category) => (
                        <optgroup key={category} label={category}>
                          {TECHNICAL_AND_DEGREE_COURSES.filter((c) => c.category === category).map((item) => (
                            <option key={item.label} value={item.label}>
                              {item.label} — {item.fullName}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                      <option value="custom">✏️ Custom / Other Course</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[#0052CC] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Quick Course Options Shortcuts */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 pt-0.5">
                  <span className="text-[10px] font-mono text-[#78716C] font-semibold">Quick Switch:</span>
                  {POPULAR_COURSE_SHORTCUTS.map((shortcut) => {
                    const isSelected =
                      formData.course === shortcut ||
                      formData.course.toLowerCase().startsWith(shortcut.toLowerCase());

                    return (
                      <button
                        key={shortcut}
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, course: shortcut }));
                          updateUserProfile({ course: shortcut });
                          showToast('Course Updated', `Course updated to ${shortcut}`, 'info');
                        }}
                        className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-all ${
                          isSelected
                            ? 'bg-[#0052CC] text-white border-[#0052CC] font-bold shadow-2xs'
                            : 'bg-[#FAF8F5] text-[#475569] border-[#E7E2D9] hover:border-[#0052CC] hover:text-[#0052CC]'
                        }`}
                        title={`Switch course to ${shortcut}`}
                      >
                        {shortcut}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="text-xs text-[#C2410C] font-mono font-semibold pt-0.5">{formData.targetRole}</p>
              <p className="text-xs text-[#78716C] font-sans">
                {formData.college ? `${formData.college} • ` : ''}{formData.branch}
              </p>
            </div>

            {/* Upload Buttons & Status */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1">
              <button
                type="button"
                id="upload-profile-image-btn"
                onClick={() => fileInputRef.current?.click()}
                disabled={isProcessingImage}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white text-xs font-mono font-medium transition-all shadow-xs disabled:opacity-50"
              >
                {isProcessingImage ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Upload className="w-3.5 h-3.5" />
                )}
                <span>Upload From File</span>
              </button>

              {user.avatar !== initialUserProfile.avatar && (
                <button
                  type="button"
                  id="reset-profile-image-btn"
                  onClick={handleResetAvatar}
                  disabled={isProcessingImage}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FAF8F5] hover:bg-[#F4EFE6] text-[#78716C] hover:text-[#B91C1C] text-xs font-mono border border-[#E7E2D9] transition-colors"
                  title="Reset to default placeholder avatar"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Default</span>
                </button>
              )}
            </div>

            <p className="text-[11px] font-mono text-[#78716C]">
              Supported: PNG, JPG, WEBP, GIF, SVG (Max 5MB) • Drag & drop image onto photo or click to browse
            </p>

            <div className="pt-1 flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span className="px-2.5 py-1 rounded bg-[#FAF5EE] text-[#57534E] text-xs font-mono border border-[#E7E2D9]">
                CGPA: {formData.cgpa}/10.0
              </span>
            </div>
          </div>
        </div>

        {/* Academic & Target Career Form Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Academic Information */}
          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
            <h3 className="text-base font-serif italic text-[#1C1917] flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#C2410C]" />
              Academic & Institutional Info
            </h3>

            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-[#78716C] mb-1">Full Candidate Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#1C1917] font-sans"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#78716C] mb-1">Date of Birth (DOB)</label>
                  <input
                    type="date"
                    max={new Date().toISOString().split('T')[0]}
                    value={formData.dob}
                    onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#1C1917] font-sans"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-mono text-[#1C1917] font-semibold">
                    Course / Degree Program (Captured at Login)
                  </label>
                  <span className="text-[10px] font-mono text-[#0052CC] font-bold">Displays Under Name</span>
                </div>

                {/* Course Selection Dropdown with categorized technical courses */}
                <div className="space-y-2">
                  <div className="relative">
                    <GraduationCap className="w-4 h-4 text-[#0052CC] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="profile-form-course-select"
                      value={
                        TECHNICAL_AND_DEGREE_COURSES.some((p) => p.label === formData.course || p.fullName === formData.course)
                          ? (TECHNICAL_AND_DEGREE_COURSES.find((p) => p.label === formData.course || p.fullName === formData.course)?.label || formData.course)
                          : 'custom'
                      }
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val !== 'custom') {
                          setFormData({ ...formData, course: val });
                        }
                      }}
                      className="w-full pl-9 pr-9 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#BFDBFE] text-xs text-[#1C1917] focus:outline-none focus:border-[#0052CC] font-sans font-medium appearance-none cursor-pointer"
                    >
                      <option value="" disabled>Select Course / Degree Option</option>
                      {courseCategories.map((cat) => (
                        <optgroup key={cat} label={cat}>
                          {TECHNICAL_AND_DEGREE_COURSES.filter((c) => c.category === cat).map((p) => (
                            <option key={p.label} value={p.label}>
                              {p.label} — {p.fullName}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                      <option value="custom">✏️ Other / Custom Course</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#78716C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>

                  {/* Quick Select Option Pills */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-mono text-[#78716C] font-semibold">Quick Options:</span>
                    {POPULAR_COURSE_SHORTCUTS.map((shortcut) => (
                      <button
                        key={shortcut}
                        type="button"
                        onClick={() => setFormData({ ...formData, course: shortcut })}
                        className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-all ${
                          formData.course === shortcut
                            ? 'bg-[#0052CC] text-white border-[#0052CC] font-bold'
                            : 'bg-white text-[#334155] border-[#E7E2D9] hover:border-[#0052CC] hover:text-[#0052CC]'
                        }`}
                      >
                        {shortcut}
                      </button>
                    ))}
                  </div>

                  {/* Precise course name input */}
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.course}
                      onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                      placeholder="e.g. BCA, BCOM, BBA, BCA AIML, B.Tech CSE..."
                      className="w-full px-3.5 py-2 rounded-lg bg-white border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#0052CC] font-sans"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#78716C] mb-1">College / University</label>
                <input
                  type="text"
                  value={formData.college}
                  onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#1C1917] font-sans"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-[#78716C] mb-1">Branch / Major</label>
                  <input
                    type="text"
                    value={formData.branch}
                    onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#1C1917] font-sans"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#78716C] mb-1">Cumulative CGPA</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="10"
                    value={formData.cgpa}
                    onChange={(e) => setFormData({ ...formData, cgpa: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#1C1917] font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Career & Placement Targets */}
          <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
            <h3 className="text-base font-serif italic text-[#1C1917] flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#C2410C]" />
              Placement Aspirations & Target Roles
            </h3>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-mono text-[#78716C] mb-1">Primary Target Job Role</label>
                <input
                  type="text"
                  value={formData.targetRole}
                  onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#1C1917] font-sans"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-[#78716C] mb-1">GitHub Profile Link</label>
                  <input
                    type="url"
                    value={formData.githubUrl}
                    onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#1C1917] font-sans"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#78716C] mb-1">LinkedIn Profile Link</label>
                  <input
                    type="url"
                    value={formData.linkedinUrl}
                    onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#1C1917] font-sans"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Skills Matrix */}
        <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
          <h3 className="text-base font-serif italic text-[#1C1917] flex items-center gap-2">
            <Code2 className="w-4 h-4 text-[#15803D]" />
            Verified Technical Skills Matrix
          </h3>

          <div className="flex flex-wrap gap-2 pt-1">
            {skills.map((skill, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FAF5EE] border border-[#E7E2D9] text-[#1C1917] text-xs font-mono"
              >
                <span>{skill}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(skill)}
                  className="text-[#78716C] hover:text-[#B91C1C] transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 pt-2 max-w-md">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add skill (e.g., Redis, Docker, System Design)..."
              className="flex-1 px-3.5 py-2 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#1C1917] font-sans"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddSkill();
                }
              }}
            />
            <button
              type="button"
              onClick={handleAddSkill}
              className="flex items-center gap-1 px-4 py-2 rounded-lg bg-white hover:bg-[#F4EFE6] text-[#1C1917] text-xs font-mono border border-[#E7E2D9] transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>

        {/* HireMind System Brand & Asset Viewer */}
        <div className="p-4 rounded-xl bg-white border border-[#E7E2D9] shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] flex items-center justify-center p-1 shrink-0">
              <HireMindLogo size={32} showText={false} />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-[#1C1917] flex items-center gap-2">
                <span>HireMind Brand Identity & Logo</span>
                <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-mono border border-blue-200">Official</span>
              </h4>
              <p className="text-[11px] text-[#78716C]">Inspect high-resolution vector emblem, color codes, and export SVG</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsLogoViewerOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-[#FAF8F5] border border-[#E7E2D9] text-xs font-mono font-medium text-[#1C1917] hover:border-[#CBD5E1] transition-all shadow-2xs shrink-0"
          >
            <Eye className="w-3.5 h-3.5 text-[#0052CC]" />
            <span>View Full Logo</span>
          </button>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white font-medium text-xs font-mono shadow-xs transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Save Profile Preferences</span>
          </button>
        </div>
      </form>
    </div>
  );
};
