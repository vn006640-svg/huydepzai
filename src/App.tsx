import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageView, Language } from './types/index.ts';
import { Navbar } from './components/Navbar.tsx';
import { HomeView } from './components/views/HomeView.tsx';
import { AnatomyView } from './components/views/AnatomyView.tsx';
import { HowItWorksView } from './components/views/HowItWorksView.tsx';
import { TypesView } from './components/views/TypesView.tsx';
import { ApplicationsView } from './components/views/ApplicationsView.tsx';
import { VirtualLabView } from './components/views/VirtualLabView.tsx';
import { DiyBatteryView } from './components/views/DiyBatteryView.tsx';
import { QuizView } from './components/views/QuizView.tsx';
import { GlossaryView } from './components/views/GlossaryView.tsx';
import { Zap } from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState<PageView>('home');
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('voltclass_lang');
    return saved === 'en' ? 'en' : 'vi';
  });

  const handleToggleLang = () => {
    const newLang: Language = lang === 'vi' ? 'en' : 'vi';
    setLang(newLang);
    localStorage.setItem('voltclass_lang', newLang);
  };

  const handleNavigate = (page: PageView) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900 selection:bg-emerald-500 selection:text-slate-950 font-sans">
      {/* Sticky Top Navigation */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        lang={lang}
        onToggleLang={handleToggleLang}
      />

      {/* Main Content Area: Smooth Animated View Router */}
      <main className="flex-1 max-w-[1536px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {activePage === 'home' && <HomeView lang={lang} onNavigate={handleNavigate} />}
            {activePage === 'anatomy' && <AnatomyView lang={lang} />}
            {activePage === 'how-it-works' && <HowItWorksView lang={lang} />}
            {activePage === 'types' && <TypesView lang={lang} />}
            {activePage === 'applications' && <ApplicationsView lang={lang} />}
            {activePage === 'lab' && <VirtualLabView lang={lang} />}
            {activePage === 'diy' && <DiyBatteryView lang={lang} />}
            {activePage === 'quiz' && <QuizView lang={lang} />}
            {activePage === 'glossary' && <GlossaryView lang={lang} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Clean Scientific Footer */}
      <footer className="bg-slate-950 text-slate-400 border-t border-teal-900/40 py-10 mt-16 text-xs">
        <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white">
                <Zap className="w-4 h-4 fill-emerald-200 text-white" />
              </div>
              <span className="font-display font-bold text-white text-base tracking-tight">
                Pin <span className="text-emerald-400">Điện</span>
              </span>
              <span className="text-slate-500 font-normal ml-1">
                · Charge the Earth
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs font-medium text-slate-300">
              <button onClick={() => handleNavigate('home')} className="hover:text-emerald-400 cursor-pointer active:scale-95 transition-all duration-200">
                {lang === 'vi' ? 'Trang chủ' : 'Home'}
              </button>
              <button onClick={() => handleNavigate('lab')} className="hover:text-emerald-400 cursor-pointer active:scale-95 transition-all duration-200">
                {lang === 'vi' ? 'Phòng Lab ảo' : 'Virtual Lab'}
              </button>
              <button onClick={() => handleNavigate('diy')} className="hover:text-emerald-400 cursor-pointer active:scale-95 transition-all duration-200">
                {lang === 'vi' ? 'Lắp pin DIY' : 'DIY Builder'}
              </button>
              <button onClick={() => handleNavigate('quiz')} className="hover:text-emerald-400 cursor-pointer active:scale-95 transition-all duration-200">
                {lang === 'vi' ? 'Kiểm tra' : 'Quiz'}
              </button>
              <button onClick={() => handleNavigate('glossary')} className="hover:text-emerald-400 cursor-pointer active:scale-95 transition-all duration-200">
                {lang === 'vi' ? 'Thuật ngữ' : 'Glossary'}
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[11px]">
            <div>
              © 2026 Pin Điện · Charge the Earth. {lang === 'vi' ? 'Mô hình giáo dục STEM tương tác trực quan.' : 'Interactive STEM educational platform.'}
            </div>
            <div className="flex items-center gap-3">
              <span>Standard IUPAC Electrochemistry</span>
              <span>·</span>
              <span>Faraday Constant: 96,485 C/mol</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
