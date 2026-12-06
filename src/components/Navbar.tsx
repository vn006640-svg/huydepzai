import React, { useState } from 'react';
import { PageView, Language } from '../types/index.ts';
import { NAV_ITEMS } from '../i18n/translations.ts';
import {
  Zap,
  Menu,
  X,
  Languages,
  Layers,
  FlaskConical,
  Wrench,
  HelpCircle,
  BookOpen,
  Cpu,
  Globe,
  Home
} from 'lucide-react';

interface NavbarProps {
  activePage: PageView;
  onNavigate: (page: PageView) => void;
  lang: Language;
  onToggleLang: () => void;
}

const iconMap: Record<string, React.ElementType> = {
  Home,
  Layers,
  Zap,
  Cpu,
  Globe,
  FlaskConical,
  Wrench,
  HelpCircle,
  BookOpen
};

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  lang,
  onToggleLang
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (pageId: PageView) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-teal-900/40 text-slate-100 transition-all w-full">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3 lg:gap-6">
          {/* Zone 1: Brand Wordmark (Zero-shrink, zero-wrap, spacious) */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-lg p-1 transition-colors shrink-0 whitespace-nowrap"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-lg shadow-emerald-950/50 group-hover:scale-105 transition-transform shrink-0">
              <Zap className="w-5 h-5 fill-emerald-200 text-white" />
            </div>
            <div className="flex flex-col shrink-0 whitespace-nowrap">
              <div className="font-display font-bold text-lg sm:text-xl text-white tracking-tight leading-none whitespace-nowrap">
                Pin <span className="text-emerald-400">Điện</span>
              </div>
              <div className="text-[10px] text-teal-300 font-semibold tracking-wider uppercase mt-1 whitespace-nowrap">
                Charge the Earth
              </div>
            </div>
          </button>

          {/* Zone 2: Navigation Links for Desktop */}
          <nav className="hidden xl:flex items-center gap-1 2xl:gap-2 flex-1 justify-center max-w-4xl mx-auto">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              const Icon = iconMap[item.iconName] || Zap;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs 2xl:text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-all duration-200 active:scale-95 cursor-pointer ${
                    isActive
                      ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-500/40 shadow-sm shadow-emerald-950/40 scale-[1.02]'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900/80 hover:scale-[1.02]'
                  }`}
                  title={lang === 'vi' ? item.descriptionVi : item.descriptionEn}
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${isActive ? 'text-emerald-400 scale-110' : 'text-slate-400'}`} />
                  <span className="whitespace-nowrap">{lang === 'vi' ? item.labelVi : item.labelEn}</span>
                </button>
              );
            })}
          </nav>

          {/* For screens between lg and xl (1024px - 1279px) */}
          <div className="hidden lg:flex xl:hidden items-center gap-1 flex-1 justify-center overflow-x-auto py-1 scrollbar-none">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-2 py-1 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-all duration-200 active:scale-95 cursor-pointer ${
                    isActive
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  {lang === 'vi' ? item.labelVi : item.labelEn}
                </button>
              );
            })}
          </div>

          {/* Zone 3: Language Switcher & Mobile Menu Trigger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0 whitespace-nowrap">
            {/* Prominent Bilingual Toggle */}
            <button
              onClick={onToggleLang}
              aria-label={lang === 'vi' ? 'Chuyển sang tiếng Anh' : 'Switch to Vietnamese'}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-emerald-300 border border-teal-800/60 hover:border-emerald-500/50 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 active:scale-95 hover:shadow-md cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Languages className="w-3.5 h-3.5 text-emerald-400 shrink-0 transition-transform duration-300 group-hover:rotate-12" />
              <span className="tabular-nums whitespace-nowrap">
                {lang === 'vi' ? '🇻🇳 Tiếng Việt' : '🇬🇧 English'}
              </span>
              <span className="text-[10px] text-slate-400 font-normal border-l border-slate-700 pl-1.5 ml-0.5 whitespace-nowrap">
                {lang === 'vi' ? 'EN' : 'VI'}
              </span>
            </button>

            {/* Mobile / Tablet Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 transition-all duration-200 active:scale-95 cursor-pointer shrink-0"
              aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>


      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950 border-b border-teal-900/60 px-4 pt-2 pb-4 space-y-1 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-teal-400/80 px-3 py-1">
            {lang === 'vi' ? 'Mục Lục Khóa Học' : 'Curriculum Views'}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              const Icon = iconMap[item.iconName] || Zap;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-left cursor-pointer active:scale-95 transition-all duration-200 ${
                    isActive
                      ? 'bg-emerald-950 text-emerald-300 font-semibold border border-emerald-500/40'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  <div className={`p-1.5 rounded-md ${isActive ? 'bg-emerald-900/50 text-emerald-400' : 'bg-slate-900 text-slate-400'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="leading-tight">{lang === 'vi' ? item.labelVi : item.labelEn}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1 font-normal">
                      {lang === 'vi' ? item.descriptionVi : item.descriptionEn}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
