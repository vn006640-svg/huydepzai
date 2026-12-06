import React, { useState } from 'react';
import { Language } from '../../types/index.ts';
import {
  Zap,
  Play,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  TrendingUp,
  Table
} from 'lucide-react';

interface HowItWorksViewProps {
  lang: Language;
}

export const HowItWorksView: React.FC<HowItWorksViewProps> = ({ lang }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [filterQuery, setFilterQuery] = useState('');

  const steps = [
    {
      num: 1,
      titleVi: 'Bước 1: Quá Trình Oxy Hóa Tại Cực Âm (Anode)',
      titleEn: 'Step 1: Oxidation at the Anode',
      equationVi: 'Zn(s) → Zn²⁺(aq) + 2e⁻   (E° = -0.76 V)',
      equationEn: 'Zn(s) → Zn²⁺(aq) + 2e⁻   (E° = -0.76 V)',
      descriptionVi: 'Thanh kẽm (Zn) tiếp xúc với dung dịch. Do thế điện cực thấp hơn, các nguyên tử kẽm kim loại từ bỏ 2 electron lớp ngoài cùng. Các electron tích tụ tại cực âm, tạo ra điện thế âm, trong khi ion kẽm Zn²⁺ hòa tan vào dung dịch làm thanh kẽm dần dần bị ăn mòn.',
      descriptionEn: 'The zinc rod is immersed in solution. Possessing a lower reduction potential, neutral zinc atoms readily lose 2 valence electrons. Electrons accumulate on the electrode surface creating a negative charge pool, while Zn²⁺ cations enter the solution, causing the zinc bar to dissolve.',
      particlesVi: 'Nguyên tử Zn → ion Zn²⁺ đi vào dung dịch + 2e⁻ tích tụ tại điện cực',
      particlesEn: 'Zn atoms → Zn²⁺ in solution + 2e⁻ waiting at electrode'
    },
    {
      num: 2,
      titleVi: 'Bước 2: Dòng Electron Chuyển Dời Qua Mạch Ngoài',
      titleEn: 'Step 2: Electron Transit Through the External Wire',
      equationVi: 'Dòng điện quy ước: Từ Cực (+) sang Cực (-)\nDòng Electron: Từ Cực (-) sang Cực (+)',
      equationEn: 'Conventional Current: (+) Terminal to (-) Terminal\nElectron Stream: (-) Terminal to (+) Terminal',
      descriptionVi: 'Do sự chênh lệch điện thế (hiệu điện thế ~1.10V), các electron bị đẩy khỏi cực âm kẽm qua dây dẫn đồng bên ngoài. Khi đi qua bóng đèn hoặc tải tiêu thụ, dòng electron này thực hiện công điện năng (làm dây tóc phát sáng hoặc làm quay mô tơ).',
      descriptionEn: 'Driven by the potential difference (EMF ~1.10V), electrons flow outward through the external copper wiring. Passing through a connected light bulb or resistor, the moving electrons dissipate electrical energy into light and thermal work.',
      particlesVi: 'Dòng e⁻ di chuyển qua dây dẫn mạch ngoài sinh công thắp sáng tải',
      particlesEn: 'e⁻ stream traverses external wire through resistor/bulb'
    },
    {
      num: 3,
      titleVi: 'Bước 3: Quá Trình Khử Tại Cực Dương (Cathode)',
      titleEn: 'Step 3: Reduction at the Cathode',
      equationVi: 'Cu²⁺(aq) + 2e⁻ → Cu(s)   (E° = +0.34 V)',
      equationEn: 'Cu²⁺(aq) + 2e⁻ → Cu(s)   (E° = +0.34 V)',
      descriptionVi: 'Các electron sau khi sinh công ở mạch ngoài đến thanh đồng (Cu). Tại bề mặt này, các ion đồng Cu²⁺ trong dung dịch hấp thu 2 electron, bị khử thành kim loại đồng nguyên chất Cu(s) và bám chặt vào thanh đồng, làm nó dày lên theo thời gian.',
      descriptionEn: 'Electrons arriving at the copper cathode attract dissolved Cu²⁺ ions from the surrounding blue solution. Cu²⁺ cations consume 2 incoming electrons, reducing into solid copper atoms that deposit onto the electrode surface.',
      particlesVi: 'Ion Cu²⁺ trong dung dịch + 2e⁻ → Kết tủa kim loại đồng Cu bám vào điện cực',
      particlesEn: 'Cu²⁺ ions in solution + 2e⁻ → Solid copper layer deposited'
    },
    {
      num: 4,
      titleVi: 'Bước 4: Cân Bằng Điện Tích Bằng Cầu Muối (Khép Kín Mạch)',
      titleEn: 'Step 4: Charge Neutrality via the Salt Bridge',
      equationVi: 'Anode: NO₃⁻ di chuyển vào để khử bớt Zn²⁺\nCathode: K⁺ di chuyển vào bù lượng Cu²⁺ mất đi',
      equationEn: 'Anode: NO₃⁻ anions migrate in to neutralize excess Zn²⁺\nCathode: K⁺ cations migrate in to balance consumed Cu²⁺',
      descriptionVi: 'Nếu không có cầu muối, ion Zn²⁺ tích tụ ở anode và ion SO₄²⁻ dư ở cathode sẽ lập tức ngăn cản dòng điện chỉ sau vài micro-giây. Cầu muối giải phóng ion K⁺ và NO₃⁻ để trung hòa điện tích cả hai cốc, duy trì mạch điện hoạt động liên tục.',
      descriptionEn: 'Without a salt bridge, accumulating Zn²⁺ at the anode and excess SO₄²⁻ at the cathode would generate opposing electrostatic potentials, killing current in microseconds. Inert ions (K⁺, NO₃⁻) diffuse inward, keeping both solutions electrically neutral.',
      particlesVi: 'Cầu muối: NO₃⁻ dịch chuyển sang Anode, K⁺ dịch chuyển sang Cathode',
      particlesEn: 'Salt bridge: NO₃⁻ flows to Anode, K⁺ flows to Cathode'
    }
  ];

  const standardPotentials = [
    { couple: 'Li⁺ / Li', potential: -3.04, descVi: 'Kim loại kiềm mạnh nhất, dùng làm pin Lithium', descEn: 'Strongest reducing metal, basis of Li batteries' },
    { couple: 'K⁺ / K', potential: -2.93, descVi: 'Tính khử rất mạnh', descEn: 'Extremely strong reducing agent' },
    { couple: 'Na⁺ / Na', potential: -2.71, descVi: 'Kim loại natri, công nghệ pin Sodium-ion', descEn: 'Sodium metal, Sodium-ion battery tech' },
    { couple: 'Mg²⁺ / Mg', potential: -2.37, descVi: 'Điện cực âm tiềm năng cao trong pin nước biển', descEn: 'High-potential anode for seawater cells' },
    { couple: 'Al³⁺ / Al', potential: -1.66, descVi: 'Nhôm kim loại, pin Al-air mật độ năng lượng cao', descEn: 'Aluminum metal, high-capacity Al-air' },
    { couple: 'Zn²⁺ / Zn', potential: -0.76, descVi: 'Anode kinh điển trong pin Daniell & pin kiềm', descEn: 'Classic anode in Daniell & alkaline cells' },
    { couple: 'Fe²⁺ / Fe', potential: -0.44, descVi: 'Sắt kim loại, giá rẻ, pin dòng chảy Fe-Cr', descEn: 'Iron metal, low cost flow battery' },
    { couple: '2H⁺ / H₂', potential: 0.00, descVi: 'Mốc điện cực hydro chuẩn (SHE) quy ước = 0.00V', descEn: 'Standard Hydrogen Electrode (SHE) reference = 0.00V' },
    { couple: 'Cu²⁺ / Cu', potential: 0.34, descVi: 'Cathode kinh điển trong pin Daniell', descEn: 'Classic cathode in Daniell cells' },
    { couple: 'Ag⁺ / Ag', potential: 0.80, descVi: 'Bạc kim loại, pin cúc áo Ag2O-Zn bền bỉ', descEn: 'Silver metal, high-reliability silver-oxide' },
    { couple: 'Au³⁺ / Au', potential: 1.50, descVi: 'Vàng kim loại, cực kỳ trơ và thế khử rất cao', descEn: 'Gold metal, highly noble and inert' }
  ];

  const filteredPotentials = standardPotentials.filter(
    (p) =>
      p.couple.toLowerCase().includes(filterQuery.toLowerCase()) ||
      p.descVi.toLowerCase().includes(filterQuery.toLowerCase()) ||
      p.descEn.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="space-y-10 pb-16">
      {/* Header */}
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
          <Zap className="w-4 h-4 text-teal-600" />
          <span>{lang === 'vi' ? 'Nguyên Lý Hóa Học & Điện Học' : 'Electrochemistry & Electrical Physics'}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-1 font-display">
          {lang === 'vi' ? 'Pin Hoạt Động Như Thế Nào?' : 'How Batteries Work: Step-by-Step'}
        </h1>
        <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
          {lang === 'vi'
            ? 'Cơ chế hoạt động của pin dựa trên nguyên lý tách rời không gian giữa quá trình Oxy hóa (nhường electron) và quá trình Khử (nhận electron), buộc electron phải đi qua dây dẫn bên ngoài.'
            : 'Battery operation fundamentally relies on spatially separating Oxidation (electron loss) and Reduction (electron gain), compelling electrons to traverse an external workload.'}
        </p>
      </div>

      {/* Step Navigator Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {steps.map((st, idx) => {
          const isActive = currentStep === idx;
          const isDone = currentStep > idx;
          const label = lang === 'vi' ? st.titleVi.split(':')[1] || st.titleVi : st.titleEn.split(':')[1] || st.titleEn;
          return (
            <button
              key={idx}
              onClick={() => setCurrentStep(idx)}
              className={`p-3 rounded-xl border text-left cursor-pointer active:scale-95 transition-all duration-200 ${
                isActive
                  ? 'bg-teal-950 text-white border-emerald-500 shadow-md ring-1 ring-emerald-500 scale-[1.02]'
                  : isDone
                  ? 'bg-slate-100 border-teal-200 text-slate-800'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-1 font-semibold">
                <span className={isActive ? 'text-emerald-400 font-mono' : 'text-slate-500 font-mono'}>
                  {lang === 'vi' ? `Bước 0${st.num}` : `Step 0${st.num}`}
                </span>
                {isDone && <CheckCircle className="w-3.5 h-3.5 text-teal-600" />}
              </div>
              <div className="text-xs font-bold truncate">
                {label.trim()}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Step Presentation Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <span className="text-xs font-bold text-teal-700 uppercase tracking-wider">
              {lang === 'vi' ? `Giai đoạn ${currentStep + 1} / 4` : `Phase ${currentStep + 1} of 4`}
            </span>
            <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
              {lang === 'vi' ? steps[currentStep].titleVi : steps[currentStep].titleEn}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              disabled={currentStep === 0}
              onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
              className="p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-30 disabled:pointer-events-none cursor-pointer active:scale-95 transition-all duration-200"
              aria-label="Previous step"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              disabled={currentStep === steps.length - 1}
              onClick={() => setCurrentStep((prev) => Math.min(steps.length - 1, prev + 1))}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-sm disabled:opacity-30 disabled:pointer-events-none cursor-pointer active:scale-95 transition-all duration-200"
            >
              <span>{lang === 'vi' ? 'Bước Tiếp Theo' : 'Next Step'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Chemical Equation Box */}
        <div className="bg-slate-950 rounded-xl p-5 border border-slate-800 text-white space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-teal-400">
            {lang === 'vi' ? 'Phương Trình Điện Hóa' : 'Electrochemical Half-Equation'}
          </div>
          <div className="font-mono text-sm sm:text-base text-emerald-300 font-bold whitespace-pre-line">
            {lang === 'vi' ? steps[currentStep].equationVi : steps[currentStep].equationEn}
          </div>
        </div>

        {/* Deep Explanation Prose */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            {lang === 'vi' ? 'Diễn Biến Vi Mô' : 'Microscopic Mechanics'}
          </h3>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            {lang === 'vi' ? steps[currentStep].descriptionVi : steps[currentStep].descriptionEn}
          </p>
        </div>

        {/* Particle Dynamics Summary */}
        <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-teal-700 text-white flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold block">{lang === 'vi' ? 'Dòng Hạt Vi Mô:' : 'Microscopic Particle Shift:'}</span>
            <span className="font-mono text-teal-950 font-semibold">
              {lang === 'vi' ? steps[currentStep].particlesVi : steps[currentStep].particlesEn}
            </span>
          </div>
        </div>
      </div>

      {/* Standard Reduction Potentials Table (Dãy Thế Điện Cực Chuẩn) */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-teal-700 uppercase tracking-wider">
              <Table className="w-4 h-4" />
              <span>{lang === 'vi' ? 'Dữ Liệu Nhiệt Động Học' : 'Thermodynamic Benchmark'}</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mt-0.5">
              {lang === 'vi' ? 'Dãy Thế Điện Cực Chuẩn (E° ở 25°C, 1 atm, 1.0 M)' : 'Standard Reduction Potentials Series (E° vs SHE)'}
            </h2>
          </div>

          <input
            type="text"
            placeholder={lang === 'vi' ? 'Tìm nguyên tố (Zn, Cu, Li, Mg...)' : 'Search pair (Zn, Cu, Li, Mg...)'}
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            className="px-3.5 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 w-full sm:w-64"
          />
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          {lang === 'vi'
            ? 'Quy tắc chọn cặp điện cực: Kim loại nào có E° CÀNG ÂM thì CÀNG DỄ OXY HÓA (làm Anode cực âm). Kim loại nào có E° CÀNG DƯƠNG thì CÀNG DỄ KHỬ (làm Cathode cực dương). Hiệu điện thế của pin là hiệu số: E°cell = E°(Cathode) - E°(Anode).'
            : 'Rule of thumb: The more negative the E°, the stronger the reducing capability (acts as Anode). The more positive the E°, the greater the reduction affinity (acts as Cathode). Total cell EMF: E°cell = E°(Cathode) - E°(Anode).'}
        </p>

        <div className="overflow-x-auto border border-slate-100 rounded-xl">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                <th className="p-3">{lang === 'vi' ? 'Cặp Oxy Hóa / Khử' : 'Redox Couple (Ox / Red)'}</th>
                <th className="p-3">{lang === 'vi' ? 'Thế chuẩn E° (Volt)' : 'Standard Potential E° (V)'}</th>
                <th className="p-3">{lang === 'vi' ? 'Xu hướng điện hóa' : 'Electrochemical Tendency'}</th>
                <th className="p-3">{lang === 'vi' ? 'Ứng dụng trong pin' : 'Industrial & Practical Context'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredPotentials.map((row, i) => {
                const isNegative = row.potential < 0;
                return (
                  <tr key={i} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3 font-mono font-bold text-slate-900">{row.couple}</td>
                    <td className="p-3 font-mono font-bold tabular-nums">
                      <span className={isNegative ? 'text-amber-700' : 'text-emerald-700'}>
                        {row.potential > 0 ? `+${row.potential.toFixed(2)}` : row.potential.toFixed(2)} V
                      </span>
                    </td>
                    <td className="p-3">
                      {isNegative ? (
                        <span className="text-amber-800 font-medium">
                          {lang === 'vi' ? 'Dễ nhường e⁻ (Tính khử mạnh)' : 'Readily oxidized (Strong Reductant)'}
                        </span>
                      ) : (
                        <span className="text-emerald-800 font-medium">
                          {lang === 'vi' ? 'Dễ nhận e⁻ (Tính oxy hóa mạnh)' : 'Readily reduced (Strong Oxidant)'}
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-slate-600">
                      {lang === 'vi' ? row.descVi : row.descEn}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
