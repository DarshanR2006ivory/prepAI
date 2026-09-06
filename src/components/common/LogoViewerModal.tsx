import React, { useState, useEffect } from 'react';
import {
  X,
  Download,
  Copy,
  Check,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Sparkles,
  Palette,
  Sun,
  Moon,
  Grid,
  Info
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { HireMindLogo } from './HireMindLogo';

export const LogoViewerModal: React.FC = () => {
  const { isLogoViewerOpen, setIsLogoViewerOpen, showToast } = useApp();
  const [activeTab, setActiveTab] = useState<'full' | 'emblem' | 'horizontal'>('full');
  const [bgMode, setBgMode] = useState<'light' | 'dark' | 'cream' | 'grid'>('light');
  const [zoomLevel, setZoomLevel] = useState<number>(320);
  const [copied, setCopied] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isLogoViewerOpen) {
        setIsLogoViewerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLogoViewerOpen, setIsLogoViewerOpen]);

  if (!isLogoViewerOpen) return null;

  const handleDownloadSVG = () => {
    const link = document.createElement('a');
    link.href = '/hiremind-logo.svg';
    link.download = 'hiremind-brand-logo.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Logo Downloaded', 'HireMind vector SVG file saved to your device.', 'success');
  };

  const handleCopySVG = async () => {
    try {
      const response = await fetch('/hiremind-logo.svg');
      const svgText = await response.text();
      await navigator.clipboard.writeText(svgText);
      setCopied(true);
      showToast('SVG Code Copied', 'Vector markup copied to clipboard!', 'success');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast('Copy Failed', 'Unable to copy SVG code to clipboard.', 'warning');
    }
  };

  const colors = [
    { name: 'Royal Blue', hex: '#0066FF', role: 'Left "H" stem & candidate figure' },
    { name: 'Growth Teal', hex: '#00A896', role: 'Right "H" stem, "Mind", & tagline bullets' },
    { name: 'Deep Navy', hex: '#002D6E', role: 'Base anchor & "Hire" typography' },
    { name: 'Neural White', hex: '#FFFFFF', role: 'Branching circuit tree inside mind' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity animate-fade-in"
        onClick={() => setIsLogoViewerOpen(false)}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl bg-white border border-[#E7E2D9] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] z-10 animate-scale-up text-[#1C1917]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E7E2D9] bg-[#FAF8F5]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white border border-[#E7E2D9] flex items-center justify-center shadow-2xs p-0.5">
              <HireMindLogo size={28} showText={false} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-[#1C1917] tracking-tight">HireMind Official Brand Logo</h3>
                <span className="px-2 py-0.5 rounded-full bg-[#00A896]/10 text-[#00A896] text-[10px] font-mono font-semibold uppercase tracking-wider border border-[#00A896]/20">
                  Vector Preview
                </span>
              </div>
              <p className="text-xs text-[#78716C]">High-definition inspection & vector asset preview</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsLogoViewerOpen(false)}
              className="p-2 rounded-lg text-[#78716C] hover:text-[#1C1917] hover:bg-[#EDE7DC] transition-colors"
              title="Close viewer (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Toolbar Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3 border-b border-[#E7E2D9] bg-white text-xs font-mono">
          {/* Format Tabs */}
          <div className="flex items-center p-1 rounded-lg bg-[#FAF5EE] border border-[#E7E2D9]">
            <button
              onClick={() => setActiveTab('full')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                activeTab === 'full'
                  ? 'bg-white text-[#1C1917] font-semibold shadow-2xs'
                  : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              Full Brand
            </button>
            <button
              onClick={() => setActiveTab('emblem')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                activeTab === 'emblem'
                  ? 'bg-white text-[#1C1917] font-semibold shadow-2xs'
                  : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              Emblem Only
            </button>
            <button
              onClick={() => setActiveTab('horizontal')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                activeTab === 'horizontal'
                  ? 'bg-white text-[#1C1917] font-semibold shadow-2xs'
                  : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              Horizontal Lockup
            </button>
          </div>

          {/* Canvas Background Selector */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-[#78716C] hidden sm:inline mr-1">Background:</span>
            <button
              onClick={() => setBgMode('light')}
              className={`p-1.5 rounded-md border flex items-center gap-1 text-[11px] ${
                bgMode === 'light'
                  ? 'bg-white border-[#1C1917] text-[#1C1917] font-semibold shadow-2xs'
                  : 'bg-white border-[#E7E2D9] text-[#78716C] hover:bg-[#FAF8F5]'
              }`}
              title="Light studio backdrop"
            >
              <Sun className="w-3.5 h-3.5 text-amber-500" />
              <span className="hidden md:inline">Light</span>
            </button>

            <button
              onClick={() => setBgMode('dark')}
              className={`p-1.5 rounded-md border flex items-center gap-1 text-[11px] ${
                bgMode === 'dark'
                  ? 'bg-[#1C1917] border-white text-white font-semibold shadow-2xs'
                  : 'bg-[#1C1917] border-[#44403C] text-[#A8A29E] hover:text-white'
              }`}
              title="Dark obsidian backdrop"
            >
              <Moon className="w-3.5 h-3.5 text-sky-400" />
              <span className="hidden md:inline">Dark</span>
            </button>

            <button
              onClick={() => setBgMode('cream')}
              className={`p-1.5 rounded-md border flex items-center gap-1 text-[11px] ${
                bgMode === 'cream'
                  ? 'bg-[#FAF5EE] border-[#1C1917] text-[#1C1917] font-semibold shadow-2xs'
                  : 'bg-[#FAF5EE] border-[#E7E2D9] text-[#78716C] hover:bg-[#EDE7DC]'
              }`}
              title="Warm editorial backdrop"
            >
              <span className="w-3 h-3 rounded-full bg-[#E7E2D9] border border-[#D3CBBE]" />
              <span className="hidden md:inline">Warm</span>
            </button>

            <button
              onClick={() => setBgMode('grid')}
              className={`p-1.5 rounded-md border flex items-center gap-1 text-[11px] ${
                bgMode === 'grid'
                  ? 'bg-white border-[#1C1917] text-[#1C1917] font-semibold shadow-2xs'
                  : 'bg-white border-[#E7E2D9] text-[#78716C] hover:bg-[#FAF8F5]'
              }`}
              title="Transparency checkboard pattern"
            >
              <Grid className="w-3.5 h-3.5 text-indigo-500" />
              <span className="hidden md:inline">Alpha Grid</span>
            </button>
          </div>

          {/* Zoom Buttons */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setZoomLevel((prev) => Math.max(160, prev - 60))}
              className="p-1.5 rounded-md bg-white border border-[#E7E2D9] text-[#78716C] hover:text-[#1C1917] hover:bg-[#FAF8F5]"
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 text-[11px] text-[#78716C] min-w-[50px] text-center">
              {zoomLevel}px
            </span>
            <button
              onClick={() => setZoomLevel((prev) => Math.min(480, prev + 60))}
              className="p-1.5 rounded-md bg-white border border-[#E7E2D9] text-[#78716C] hover:text-[#1C1917] hover:bg-[#FAF8F5]"
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Main Stage / Canvas Preview */}
        <div
          className={`flex-1 min-h-[340px] max-h-[460px] flex items-center justify-center p-8 transition-colors overflow-auto ${
            bgMode === 'light'
              ? 'bg-white'
              : bgMode === 'dark'
              ? 'bg-[#1C1917]'
              : bgMode === 'cream'
              ? 'bg-[#FAF5EE]'
              : 'bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:16px_16px] bg-[#F8FAFC]'
          }`}
        >
          <div className="transition-all duration-300 transform scale-100 flex flex-col items-center justify-center">
            {activeTab === 'full' && (
              <div className="flex flex-col items-center text-center">
                <HireMindLogo
                  size={Math.min(zoomLevel, 280)}
                  showText={true}
                  textPosition="bottom"
                  showTagline={true}
                  variant={bgMode === 'dark' ? 'dark' : 'light'}
                />
              </div>
            )}

            {activeTab === 'emblem' && (
              <div className="flex flex-col items-center">
                <HireMindLogo
                  size={zoomLevel}
                  showText={false}
                  variant={bgMode === 'dark' ? 'dark' : 'light'}
                />
              </div>
            )}

            {activeTab === 'horizontal' && (
              <div className="flex items-center">
                <HireMindLogo
                  size={Math.min(zoomLevel * 0.45, 120)}
                  showText={true}
                  textPosition="right"
                  showTagline={false}
                  variant={bgMode === 'dark' ? 'dark' : 'light'}
                />
              </div>
            )}
          </div>
        </div>

        {/* Brand Details & Color Palette */}
        <div className="px-6 py-4 bg-[#FAF8F5] border-t border-[#E7E2D9] grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Brand Palette */}
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#78716C] mb-2 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-[#0052CC]" />
              <span>Official Brand Colors</span>
            </h4>
            <div className="grid grid-cols-2 gap-2 font-mono">
              {colors.map((c) => (
                <div
                  key={c.hex}
                  onClick={() => {
                    navigator.clipboard.writeText(c.hex);
                    showToast('Color Copied', `Copied ${c.hex} (${c.name}) to clipboard!`, 'info');
                  }}
                  className="cursor-pointer flex items-center gap-2 p-2 rounded-lg bg-white border border-[#E7E2D9] hover:border-[#CBD5E1] transition-all"
                  title="Click to copy HEX code"
                >
                  <span
                    className="w-4 h-4 rounded border border-black/10 shrink-0"
                    style={{ backgroundColor: c.hex }}
                  />
                  <div className="min-w-0">
                    <p className="font-semibold text-[#1C1917] truncate text-[11px]">{c.name}</p>
                    <p className="text-[10px] text-[#78716C]">{c.hex}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Symbolism */}
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#78716C] mb-2 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-[#00A896]" />
              <span>Identity Design Symbolism</span>
            </h4>
            <div className="space-y-1.5 text-[11px] text-[#57534E] leading-relaxed">
              <p>
                <strong className="text-[#0066FF]">Stylized "H" Bridge:</strong> The left stem and sweeping dynamic crossbar represent candidate empowerment and placement bridges.
              </p>
              <p>
                <strong className="text-[#002D6E]">Center Person:</strong> Symbolizes talent, human ambition, and personalized student growth.
              </p>
              <p>
                <strong className="text-[#00A896]">Teal Mind Profile & Neural Tree:</strong> Right profile with branching circuit nodes represents AI-powered learning, technical aptitude, and intellectual readiness.
              </p>
              <p>
                <strong className="text-[#1E293B]">Core Creed:</strong> "SMART HIRING BRIGHTER FUTURES" underpinned by People, Skills, and Opportunities.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-[#E7E2D9] bg-white">
          <span className="text-[11px] font-mono text-[#78716C]">
            Format: SVG Vector • Scalable to any resolution
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopySVG}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E7E2D9] text-[#1C1917] hover:bg-[#FAF8F5] transition-all text-xs font-mono font-medium shadow-2xs"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#78716C]" />}
              <span>{copied ? 'Copied!' : 'Copy SVG Code'}</span>
            </button>

            <button
              onClick={handleDownloadSVG}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0052CC] hover:bg-[#0047BA] text-white transition-all text-xs font-mono font-medium shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Vector (.SVG)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
