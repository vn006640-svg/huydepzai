import React, { useState } from 'react';
import { PageView, Language } from '../../types/index.ts';
import {
  Zap,
  ArrowRight,
  FlaskConical,
  Layers,
  Wrench,
  HelpCircle,
  BookOpen,
  Cpu,
  Globe,
  Sparkles,
  Gauge,
  Activity,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';

interface HomeViewProps {
  lang: Language;
  onNavigate: (page: PageView) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ lang, onNavigate }) => {
  const [activeStage, setActiveStage] = useState<number>(0);

  const conversionStages = [
    {
      titleVi: 'Giai đoạn 1: Hóa Năng Tích Trữ (Thế Hóa Học)',
      titleEn: 'Stage 1: Stored Chemical Energy (Chemical Potential)',
      descVi: 'Hai vật liệu điện cực có ái lực electron khác nhau (như Kẽm Zn và Đồng Cu). Sự chênh lệch thế khử tạo ra một gradient năng lượng tự do Gibbs (ΔG < 0).',
      descEn: 'Two electrode materials possess differing electron affinities (e.g. Zinc and Copper). This redox potential delta creates spontaneous Gibbs free energy (ΔG < 0).',
      formula: 'ΔG° = -n · F · E°cell',
      badgeVi: 'Năng Lượng Tiềm Tàng',
      badgeEn: 'Potential Energy'
    },
    {
      titleVi: 'Giai đoạn 2: Phản Ứng Tách Đôi (Bán Phản Ứng)',
      titleEn: 'Stage 2: Split Half-Reactions & Directed Flow',
      descVi: 'Anode giải phóng electron vào mạch ngoài qua phản ứng oxy hóa. Chất điện ly ngăn electron chạy tắt bên trong, buộc chúng phải qua tải tiêu thụ.',
      descEn: 'Anode releases electrons via oxidation. The electrolyte blocks internal electron paths, forcing them through the external workload circuit.',
      formula: 'Anode: Zn → Zn²⁺ + 2e⁻  |  Cathode: Cu²⁺ + 2e⁻ → Cu',
      badgeVi: 'Dòng Hạt Mang Điện',
      badgeEn: 'Charge Carrier Stream'
    },
    {
      titleVi: 'Giai đoạn 3: Điện Năng Sinh Công Hữu Ích',
      titleEn: 'Stage 3: Electrical Work Delivered to Loads',
      descVi: 'Dòng electron chạy qua bóng đèn LED, động cơ điện hoặc vi xử lý máy tính để sinh công quang học, cơ học hoặc nhiệt học trước khi trở về cực dương.',
      descEn: 'The electron stream traverses LEDs, DC motors, or microchips to perform optical, mechanical, or computational work before arriving at the cathode.',
      formula: 'P = V · I  |  W = ∫ V(t) · I(t) dt',
      badgeVi: 'Công Điện Học (Joule)',
      badgeEn: 'Useful Electrical Work'
    }
  ];

  const quickJumps = [
    {
      id: 'lab' as PageView,
      titleVi: 'Phòng Thí Nghiệm Ảo',
      titleEn: 'Virtual Daniell Lab',
      descVi: 'Vận hành tế bào Daniell, xem trực quan hạt electron và ion di chuyển thời gian thực.',
      descEn: 'Operate an animated Daniell cell with live electron streams and ion diffusion.',
      icon: FlaskConical,
      accent: 'border-emerald-500/50 hover:border-emerald-500'
    },
    {
      id: 'diy' as PageView,
      titleVi: 'Lắp Ráp Pin DIY',
      titleEn: 'DIY Battery Builder',
      descVi: 'Tự chọn kim loại và dung dịch (chanh, giấm, muối) để thắp sáng đèn LED.',
      descEn: 'Combine metals and household solutions to test LED threshold illumination.',
      icon: Wrench,
      accent: 'border-teal-500/50 hover:border-teal-500'
    },
    {
      id: 'anatomy' as PageView,
      titleVi: 'Cấu Tạo Chi Tiết Pin',
      titleEn: 'Battery Anatomy',
      descVi: 'Khám phá 4 bộ phận cốt lõi: Anode, Cathode, Dung dịch điện ly và Màng ngăn.',
      descEn: 'Inspect the 4 essential parts: Anode, Cathode, Electrolyte, and Separator.',
      icon: Layers,
      accent: 'border-cyan-500/50 hover:border-cyan-500'
    },
    {
      id: 'how-it-works' as PageView,
      titleVi: 'Nguyên Lý Oxy Hóa - Khử',
      titleEn: 'Redox Mechanism',
      descVi: 'Hiểu cặn kẽ đường đi của electron mạch ngoài và ion bên trong dung dịch.',
      descEn: 'Master external electron transport and internal ionic salt bridge balancing.',
      icon: Zap,
      accent: 'border-amber-500/50 hover:border-amber-500'
    },
    {
      id: 'types' as PageView,
      titleVi: 'Phân Loại Pin Toàn Diện',
      titleEn: 'Battery Types & Chemistries',
      descVi: 'So sánh Pin Kiềm, Than Kẽm, Lithium-ion, Ắc quy Axit-Chì và Pin Thể Rắn.',
      descEn: 'Benchmark Alkaline, Zinc-Carbon, Li-ion, Lead-Acid, and Solid-State cells.',
      icon: Cpu,
      accent: 'border-indigo-500/50 hover:border-indigo-500'
    },
    {
      id: 'applications' as PageView,
      titleVi: 'Ứng Dụng Thực Tiễn',
      titleEn: 'Real-World Applications',
      descVi: 'Khám phá pin trong Xe điện thông minh, Lưu trữ lưới điện và Máy tạo nhịp tim.',
      descEn: 'Explore battery engineering in Electric Vehicles, Grid BESS, and Pacemakers.',
      icon: Globe,
      accent: 'border-emerald-500/50 hover:border-emerald-500'
    },
    {
      id: 'quiz' as PageView,
      titleVi: 'Thử Thách Kiến Thức',
      titleEn: 'Knowledge Quiz',
      descVi: '8 câu hỏi trắc nghiệm tương tác với giải thích khoa học chuyên sâu tức thì.',
      descEn: '8 interactive questions with instant feedback and detailed explanations.',
      icon: HelpCircle,
      accent: 'border-blue-500/50 hover:border-blue-500'
    },
    {
      id: 'glossary' as PageView,
      titleVi: 'Từ Điển & Tài Liệu',
      titleEn: 'Glossary & References',
      descVi: 'Tra cứu thuật ngữ điện hóa học chuẩn mực quốc tế kèm công thức chuẩn.',
      descEn: 'Searchable scientific electrochemical terms, equations, and literature citations.',
      icon: BookOpen,
      accent: 'border-slate-400/50 hover:border-slate-400'
    }
  ];

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 text-white border border-teal-900/50 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-12">
          {/* Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>{lang === 'vi' ? 'Nền Tảng Giáo Dục STEM Tương Tác' : 'Interactive STEM Learning Platform'}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-display text-balance">
              {lang === 'vi' ? (
                <>
                  Khám Phá Bản Chất <span className="text-emerald-400">Điện Hóa Học</span> & Nguyên Lý Hoạt Động Của Pin
                </>
              ) : (
                <>
                  Explore the Core of <span className="text-emerald-400">Electrochemistry</span> & Battery Science
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {lang === 'vi'
                ? 'Từ phản ứng tách đôi electron tự phát của pin Daniell thế kỷ 19 đến các khối pin Lithium-ion trên xe điện hiện đại. Học tập trực quan qua mô phỏng phòng lab động học và bộ công cụ tự chế pin tương tác.'
                : 'From the spontaneous half-cell redox reactions of the 19th-century Daniell cell to modern high-voltage EV battery packs. Experience hands-on learning through animated lab simulations and DIY cell assembly.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('lab')}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all duration-200 active:scale-95 hover:scale-[1.02] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <FlaskConical className="w-4 h-4" />
                <span>{lang === 'vi' ? 'Vào Phòng Thí Nghiệm Ảo' : 'Enter Virtual Lab'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('diy')}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 hover:border-teal-500/40 transition-all duration-200 active:scale-95 hover:scale-[1.02] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              >
                <Wrench className="w-4 h-4 text-teal-400" />
                <span>{lang === 'vi' ? 'Lắp Ráp Pin DIY' : 'Build DIY Battery'}</span>
              </button>

              <button
                onClick={() => onNavigate('anatomy')}
                className="flex items-center gap-2 px-4 py-3 rounded-xl text-slate-300 hover:text-white text-sm font-medium transition-all duration-200 active:scale-95 hover:bg-slate-800/60 cursor-pointer"
              >
                <Layers className="w-4 h-4 text-slate-400" />
                <span>{lang === 'vi' ? 'Xem Cấu Tạo Pin' : 'Inspect Anatomy'}</span>
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-4 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-xs">
              <div>
                <span className="text-slate-400 block">{lang === 'vi' ? 'Thế chuẩn pin Daniell' : 'Daniell Standard EMF'}</span>
                <span className="text-emerald-400 font-bold text-base tabular-nums">1.10 V</span>
              </div>
              <div>
                <span className="text-slate-400 block">{lang === 'vi' ? 'Hằng số Faraday (F)' : 'Faraday Constant (F)'}</span>
                <span className="text-teal-300 font-bold text-base tabular-nums">96,485 C/mol</span>
              </div>
              <div>
                <span className="text-slate-400 block">{lang === 'vi' ? 'Nguyên tắc bảo toàn' : 'Core Principle'}</span>
                <span className="text-cyan-300 font-bold text-base">ΔG = -nFE</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden border border-teal-800/50 shadow-2xl group bg-slate-900">
              <img
                src="/images/hero_electrochemical_lab.jpg"
                alt="Modern electrochemical laboratory with Daniell cells and digital multimeter"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src.includes('/images/')) {
                    target.src = '/src/assets/images/hero_electrochemical_lab_1792770489240.jpg';
                  }
                }}
                className="w-full h-72 sm:h-84 object-cover group-hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-5 flex flex-col justify-end">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                  <Activity className="w-4 h-4" />
                  <span>{lang === 'vi' ? 'Tế bào Pin Daniell Thực Nghiệm' : 'Experimental Daniell Voltaic Cell'}</span>
                </div>
                <p className="text-xs text-slate-200 mt-1 leading-snug">
                  {lang === 'vi'
                    ? 'CuSO₄ màu xanh lam (Cathode) + ZnSO₄ trong suốt (Anode) nối qua cầu muối điện hóa.'
                    : 'Blue CuSO₄ solution (Cathode) + clear ZnSO₄ (Anode) coupled via ion salt bridge.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principle: Chemical-to-Electrical Energy Conversion Interactive Stage */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-bold text-teal-700 uppercase tracking-wider">
            {lang === 'vi' ? 'Bản Chất Khoa Học Cốt Lõi' : 'Core Scientific Principle'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {lang === 'vi'
              ? 'Năng Lượng Được Biến Đổi Như Thế Nào Trong Tế Bào Điện Hóa?'
              : 'How Is Energy Transformed Inside an Electrochemical Cell?'}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
            {lang === 'vi'
              ? 'Một quả pin không hề tích trữ sẵn dòng điện! Nó tích trữ năng lượng dưới dạng LIÊN KẾT HÓA HỌC. Khi nối vào tải, phản ứng hóa học tự phát bắt đầu xảy ra và đẩy electron chạy có hướng.'
              : 'A battery does NOT store ready-made electricity! It stores energy in CHEMICAL BONDS. Once connected to a load, spontaneous redox reactions drive directed electron and ion migration.'}
          </p>
        </div>

        {/* 3-Step Interactive Progression */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
          {conversionStages.map((stage, idx) => {
            const isSelected = activeStage === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveStage(idx)}
                className={`p-4 rounded-xl text-left border cursor-pointer active:scale-95 transition-all duration-200 ${
                  isSelected
                    ? 'bg-teal-50/80 border-teal-600 shadow-sm ring-1 ring-teal-600'
                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100/70 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className={`font-mono font-bold ${isSelected ? 'text-teal-800' : 'text-slate-500'}`}>
                    0{idx + 1}.
                  </span>
                  <span
                    className={`px-2 py-0.5 text-[11px] font-semibold rounded ${
                      isSelected ? 'bg-teal-700 text-white' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {lang === 'vi' ? stage.badgeVi : stage.badgeEn}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-slate-900 leading-snug">
                  {lang === 'vi' ? stage.titleVi : stage.titleEn}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detailed Spotlight */}
        <div className="bg-slate-900 text-white rounded-xl p-6 border border-slate-800 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs text-teal-400 font-semibold uppercase tracking-wider">
                {lang === 'vi' ? 'Chi Tiết Giai Đoạn Đang Chọn' : 'Selected Stage Details'}
              </span>
              <h3 className="text-lg font-bold text-white mt-0.5">
                {lang === 'vi' ? conversionStages[activeStage].titleVi : conversionStages[activeStage].titleEn}
              </h3>
            </div>
            <div className="px-3 py-1.5 bg-slate-800 rounded-lg border border-slate-700 font-mono text-xs text-emerald-300">
              {conversionStages[activeStage].formula}
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {lang === 'vi' ? conversionStages[activeStage].descVi : conversionStages[activeStage].descEn}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs text-slate-400">
            <div className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                {lang === 'vi'
                  ? 'Bảo toàn điện tích: Mọi electron mất đi ở Anode đều được Cathode thu nhận.'
                  : 'Conservation of charge: Every electron lost at the anode is accepted at the cathode.'}
              </span>
            </div>
            <div className="flex items-start gap-2">
              <RotateCcw className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <span>
                {lang === 'vi'
                  ? 'Vòng kín mạch điện: Cầu muối giải phóng ion để cân bằng điện tích 2 nửa pin.'
                  : 'Closed-loop circuit: Salt bridge releases ions to neutralize half-cell accumulation.'}
              </span>
            </div>
            <div className="flex items-start gap-2">
              <Gauge className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>
                {lang === 'vi'
                  ? 'Công suất tức thời: Tỷ lệ với hiệu điện thế và cường độ dòng điện (P = U × I).'
                  : 'Instantaneous power: Directly proportional to voltage and current output (P = V × I).'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Navigation Jump Hub */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-bold text-teal-700 uppercase tracking-wider">
            {lang === 'vi' ? 'Học Tập & Thực Hành Toàn Diện' : 'Curriculum Modules'}
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
            {lang === 'vi' ? 'Các Chuyên Mục Trong Pin Điện' : 'Explore Platform Features'}
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            {lang === 'vi'
              ? 'Chọn bất kỳ mô-đun nào để bắt đầu hành trình khám phá thế giới pin điện hóa.'
              : 'Select any module to start diving deep into battery technology and electrochemistry.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickJumps.map((jump) => {
            const Icon = jump.icon;
            return (
              <button
                key={jump.id}
                onClick={() => onNavigate(jump.id)}
                className={`group p-5 rounded-xl bg-white border ${jump.accent} hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer text-left flex flex-col justify-between`}
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800 mb-3 group-hover:bg-slate-900 group-hover:text-emerald-400 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-slate-900 group-hover:text-teal-700 transition-colors">
                    {lang === 'vi' ? jump.titleVi : jump.titleEn}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {lang === 'vi' ? jump.descVi : jump.descEn}
                  </p>
                </div>

                <div className="flex items-center gap-1 text-xs font-semibold text-teal-700 pt-4 mt-2">
                  <span>{lang === 'vi' ? 'Khám phá ngay' : 'Launch view'}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
