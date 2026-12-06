import React, { useState } from 'react';
import { Language } from '../../types/index.ts';
import { BATTERY_COMPONENTS } from '../../i18n/translations.ts';
import {
  Layers,
  ShieldAlert,
  CheckCircle2,
  Atom
} from 'lucide-react';

interface AnatomyViewProps {
  lang: Language;
}

export const AnatomyView: React.FC<AnatomyViewProps> = ({ lang }) => {
  const [selectedCompId, setSelectedCompId] = useState<'anode' | 'cathode' | 'electrolyte' | 'separator'>('anode');

  const activeComp = BATTERY_COMPONENTS.find((c) => c.id === selectedCompId) || BATTERY_COMPONENTS[0];

  const shortLabels: Record<'anode' | 'cathode' | 'electrolyte' | 'separator', { vi: string; en: string }> = {
    anode: { vi: 'Cực Âm (Zn)', en: 'Anode (Zn)' },
    cathode: { vi: 'Cực Dương (Cu)', en: 'Cathode (Cu)' },
    electrolyte: { vi: 'Điện Ly (ZnSO₄/CuSO₄)', en: 'Electrolyte' },
    separator: { vi: 'Cầu Muối / Ngăn', en: 'Salt Bridge' }
  };

  return (
    <div className="space-y-10 pb-16">
      {/* Header */}
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
          <Layers className="w-4 h-4 text-teal-600" />
          <span>{lang === 'vi' ? 'Cấu Trúc Pin Zn-Cu Cơ Bản (Pin Daniell)' : 'Basic Zn-Cu Battery Architecture (Daniell Cell)'}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-1 font-display">
          {lang === 'vi' ? 'Cấu Tạo Pin Zn-Cu Cơ Bản (4 Bộ Phận Cốt Lõi)' : 'Basic Zn-Cu Battery Anatomy (4 Core Components)'}
        </h1>
        <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
          {lang === 'vi'
            ? 'Mọi pin điện hóa đều được xây dựng dựa trên mô hình pin Zn-Cu cơ bản (pin Daniell 1.10 V), gồm 4 thành phần cốt lõi: cực âm Kẽm (Zn), cực dương Đồng (Cu), dung dịch điện ly và cầu muối / màng ngăn.'
            : 'Every electrochemical battery builds upon the basic Zn-Cu cell (1.10 V Daniell cell), consisting of 4 core components: Zinc Anode (Zn), Copper Cathode (Cu), aqueous electrolyte solutions, and a salt bridge / separator.'}
        </p>
      </div>

      {/* Main Interactive Stage: SVG Interactive Zn-Cu Cell + Component Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Visual Zn-Cu Cell Diagram */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              {lang === 'vi' ? 'Sơ Đồ Cấu Tạo Pin Zn-Cu Cơ Bản' : 'Interactive Basic Zn-Cu Cell Diagram'}
            </span>
            <span className="text-xs text-slate-500">
              {lang === 'vi' ? 'Nhấp vào từng bộ phận để xem chi tiết' : 'Click any part to inspect'}
            </span>
          </div>

          {/* SVG Visual of Basic Zn-Cu (Daniell) Battery */}
          <div className="relative p-2 bg-slate-950 rounded-xl overflow-hidden border border-slate-800">
            <svg
              viewBox="0 0 500 340"
              className="w-full h-auto select-none"
              aria-label="Interactive Basic Zn-Cu Battery Diagram"
            >
              <defs>
                <linearGradient id="znRodGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#64748b" />
                  <stop offset="50%" stopColor="#cbd5e1" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>
                <linearGradient id="cuRodGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#9a3412" />
                  <stop offset="50%" stopColor="#fb923c" />
                  <stop offset="100%" stopColor="#c2410c" />
                </linearGradient>
                <linearGradient id="znSolGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#475569" stopOpacity="0.45" />
                </linearGradient>
                <linearGradient id="cuSolGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0284c7" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#0369a1" stopOpacity="0.72" />
                </linearGradient>
                <linearGradient id="saltBridgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.88" />
                  <stop offset="50%" stopColor="#818cf8" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.88" />
                </linearGradient>
              </defs>

              {/* Title Tag inside Canvas */}
              <text x="20" y="24" fill="#94a3b8" fontSize="11" fontWeight="bold" letterSpacing="1">
                {lang === 'vi' ? 'PIN Zn-Cu CƠ BẢN (DANIELL CELL · 1.10 V)' : 'BASIC Zn-Cu CELL (DANIELL CELL · 1.10 V)'}
              </text>

              {/* External Circuit Wire + Voltmeter */}
              <path
                d="M 96 76 L 96 42 L 214 42 M 286 42 L 404 42 L 404 76"
                fill="none"
                stroke="#34d399"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Electron Flow Arrows on Wire */}
              <text x="155" y="36" fill="#6ee7b7" fontSize="11" fontWeight="bold" textAnchor="middle">
                e⁻ ➔
              </text>
              <text x="345" y="36" fill="#6ee7b7" fontSize="11" fontWeight="bold" textAnchor="middle">
                e⁻ ➔
              </text>

              {/* Voltmeter Circle */}
              <circle cx="250" cy="42" r="22" fill="#0f172a" stroke="#10b981" strokeWidth="2.5" />
              <text x="250" y="40" fill="#34d399" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                1.10 V
              </text>
              <text x="250" y="52" fill="#94a3b8" fontSize="8" fontWeight="bold" textAnchor="middle">
                VOLT
              </text>

              {/* Layer 4: Electrolytes (Both Solutions Clickable Together) */}
              <g
                onClick={() => setSelectedCompId('electrolyte')}
                className="cursor-pointer transition-opacity hover:opacity-90"
              >
                {/* Left Solution: ZnSO4 */}
                <rect
                  x="42"
                  y="175"
                  width="176"
                  height="112"
                  rx="6"
                  fill="url(#znSolGrad)"
                  stroke={selectedCompId === 'electrolyte' ? '#fcd34d' : 'transparent'}
                  strokeWidth={selectedCompId === 'electrolyte' ? 3 : 0}
                />
                {/* Right Solution: CuSO4 */}
                <rect
                  x="282"
                  y="175"
                  width="176"
                  height="112"
                  rx="6"
                  fill="url(#cuSolGrad)"
                  stroke={selectedCompId === 'electrolyte' ? '#fcd34d' : 'transparent'}
                  strokeWidth={selectedCompId === 'electrolyte' ? 3 : 0}
                />

                {/* Electrolyte Labels & Ions */}
                <text x="150" y="268" fill="#fef3c7" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  ZnSO₄(aq)
                </text>
                <text x="150" y="281" fill="#cbd5e1" fontSize="9" textAnchor="middle">
                  Zn²⁺ · SO₄²⁻
                </text>

                <text x="350" y="268" fill="#fef3c7" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  CuSO₄(aq)
                </text>
                <text x="350" y="281" fill="#bae6fd" fontSize="9" textAnchor="middle">
                  Cu²⁺ · SO₄²⁻
                </text>

                {/* Electrolyte Center Badge */}
                <rect
                  x="162"
                  y="302"
                  width="176"
                  height="24"
                  rx="6"
                  fill={selectedCompId === 'electrolyte' ? '#d97706' : '#1e293b'}
                  stroke={selectedCompId === 'electrolyte' ? '#fcd34d' : '#475569'}
                  strokeWidth="1.5"
                />
                <text x="250" y="318" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">
                  {lang === 'vi' ? 'ĐIỆN LY: ZnSO₄ & CuSO₄' : 'ELECTROLYTES: ZnSO₄ & CuSO₄'}
                </text>
              </g>

              {/* Beaker Glass Outlines (Non-blocking pointer-events) */}
              <path
                d="M 40 142 L 40 282 Q 40 290 48 290 L 212 290 Q 220 290 220 282 L 220 142"
                fill="none"
                stroke="#64748b"
                strokeWidth="2.5"
                pointerEvents="none"
              />
              <path
                d="M 280 142 L 280 282 Q 280 290 288 290 L 452 290 Q 460 290 460 282 L 460 142"
                fill="none"
                stroke="#64748b"
                strokeWidth="2.5"
                pointerEvents="none"
              />

              {/* Layer 1: Anode - Zinc Rod (Left) */}
              <g
                onClick={() => setSelectedCompId('anode')}
                className="cursor-pointer transition-opacity hover:opacity-90"
              >
                {/* Terminal Cap */}
                <rect x="76" y="70" width="40" height="14" rx="3" fill="#059669" />
                <text x="96" y="81" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">
                  - ANODE
                </text>

                {/* Zinc Metal Bar */}
                <rect
                  x="76"
                  y="84"
                  width="40"
                  height="168"
                  rx="4"
                  fill="url(#znRodGrad)"
                  stroke={selectedCompId === 'anode' ? '#34d399' : '#64748b'}
                  strokeWidth={selectedCompId === 'anode' ? 3.5 : 1.5}
                />
                <text x="96" y="130" fill="#0f172a" fontSize="14" fontWeight="extrabold" textAnchor="middle">
                  Zn
                </text>
                <text x="96" y="212" fill="#0f172a" fontSize="9.5" fontWeight="bold" textAnchor="middle">
                  {lang === 'vi' ? 'Kẽm' : 'Zinc'}
                </text>
                <text x="96" y="226" fill="#065f46" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                  -0.76V
                </text>

                {/* Oxidation Callout */}
                <text x="96" y="106" fill="#34d399" fontSize="9.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                  Zn→Zn²⁺+2e⁻
                </text>
              </g>

              {/* Layer 3: Cathode - Copper Rod (Right) */}
              <g
                onClick={() => setSelectedCompId('cathode')}
                className="cursor-pointer transition-opacity hover:opacity-90"
              >
                {/* Terminal Cap */}
                <rect x="384" y="70" width="40" height="14" rx="3" fill="#0284c7" />
                <text x="404" y="81" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">
                  + CATHODE
                </text>

                {/* Copper Metal Bar */}
                <rect
                  x="384"
                  y="84"
                  width="40"
                  height="168"
                  rx="4"
                  fill="url(#cuRodGrad)"
                  stroke={selectedCompId === 'cathode' ? '#38bdf8' : '#ea580c'}
                  strokeWidth={selectedCompId === 'cathode' ? 3.5 : 1.5}
                />
                <text x="404" y="130" fill="#ffffff" fontSize="14" fontWeight="extrabold" textAnchor="middle">
                  Cu
                </text>
                <text x="404" y="212" fill="#fff7ed" fontSize="9.5" fontWeight="bold" textAnchor="middle">
                  {lang === 'vi' ? 'Đồng' : 'Copper'}
                </text>
                <text x="404" y="226" fill="#fef3c7" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                  +0.34V
                </text>

                {/* Reduction Callout */}
                <text x="404" y="106" fill="#38bdf8" fontSize="9.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                  Cu²⁺+2e⁻→Cu
                </text>
              </g>

              {/* Layer 2: Salt Bridge / Separator (U-Tube Center) */}
              <g
                onClick={() => setSelectedCompId('separator')}
                className="cursor-pointer transition-opacity hover:opacity-90"
              >
                {/* Inverted U-tube */}
                <path
                  d="M 182 232 L 182 124 Q 182 104 202 104 L 298 104 Q 318 104 318 124 L 318 232"
                  fill="none"
                  stroke={selectedCompId === 'separator' ? '#a5b4fc' : '#6366f1'}
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                <path
                  d="M 182 232 L 182 124 Q 182 104 202 104 L 298 104 Q 318 104 318 124 L 318 232"
                  fill="none"
                  stroke="url(#saltBridgeGrad)"
                  strokeWidth="16"
                  strokeLinecap="round"
                />

                {/* Salt Bridge Label Pill */}
                <rect
                  x="202"
                  y="93"
                  width="96"
                  height="22"
                  rx="6"
                  fill="#312e81"
                  stroke={selectedCompId === 'separator' ? '#c7d2fe' : '#6366f1'}
                  strokeWidth="1.5"
                />
                <text x="250" y="108" fill="#ffffff" fontSize="9.5" fontWeight="bold" textAnchor="middle">
                  {lang === 'vi' ? 'CẦU MUỐI KNO₃' : 'SALT BRIDGE'}
                </text>

                {/* Ion Migration Directions */}
                <text x="182" y="160" fill="#e0e7ff" fontSize="9" fontWeight="bold" textAnchor="middle">
                  NO₃⁻
                </text>
                <text x="182" y="172" fill="#e0e7ff" fontSize="10" fontWeight="bold" textAnchor="middle">
                  ↓
                </text>
                <text x="318" y="160" fill="#e0e7ff" fontSize="9" fontWeight="bold" textAnchor="middle">
                  K⁺
                </text>
                <text x="318" y="172" fill="#e0e7ff" fontSize="10" fontWeight="bold" textAnchor="middle">
                  ↓
                </text>
              </g>
            </svg>
          </div>

          {/* Quick Select Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
            {BATTERY_COMPONENTS.map((comp) => {
              const isSelected = selectedCompId === comp.id;
              return (
                <button
                  key={comp.id}
                  onClick={() => setSelectedCompId(comp.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold text-center cursor-pointer active:scale-95 transition-all duration-200 ${
                    isSelected
                      ? 'bg-slate-900 text-white shadow-sm ring-2 ring-emerald-500 scale-[1.02]'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {lang === 'vi' ? shortLabels[comp.id].vi : shortLabels[comp.id].en}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Detailed Component Breakdown Inspector */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold text-teal-700 uppercase tracking-wider">
                  {lang === 'vi' ? 'Bản Mô Tả Thành Phần Pin Zn-Cu' : 'Zn-Cu Component Inspection'}
                </span>
                <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
                  {lang === 'vi' ? activeComp.nameVi : activeComp.nameEn}
                </h2>
              </div>
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg text-white shadow-sm shrink-0"
                style={{ backgroundColor: activeComp.colorCode }}
              >
                {activeComp.sign === 'barrier' ? '||' : activeComp.sign === 'neutral' ? '±' : activeComp.sign}
              </div>
            </div>

            {/* Core Definition */}
            <p className="text-sm text-slate-700 leading-relaxed">
              {lang === 'vi' ? activeComp.fullDescVi : activeComp.fullDescEn}
            </p>

            {/* Representative Reaction / Property */}
            <div className="bg-slate-900 rounded-xl p-4 text-white space-y-1">
              <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider block">
                {lang === 'vi' ? 'Phương Trình / Quá Trình Điện Hóa' : 'Electrochemical Reaction / Process'}
              </span>
              <div className="font-mono text-sm text-emerald-300 font-bold">
                {activeComp.reactionExample}
              </div>
            </div>

            {/* Key Materials Used */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 uppercase tracking-wider">
                <Atom className="w-4 h-4 text-teal-600" />
                <span>{lang === 'vi' ? 'Vật Liệu & Thành Phần Trong Pin Zn-Cu' : 'Materials & Parts in Zn-Cu Cell'}</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                {(lang === 'vi' ? activeComp.keyMaterialsVi : activeComp.keyMaterialsEn).map((mat, i) => (
                  <li key={i} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>{mat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Operational Notes / Common Issues */}
            <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-amber-800">
                <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{lang === 'vi' ? 'Hiện Tượng & Lưu Ý Khi Vận Hành' : 'Operational Behavior & Common Issues'}</span>
              </div>
              <p className="leading-relaxed">
                {lang === 'vi' ? activeComp.commonIssuesVi : activeComp.commonIssuesEn}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Matrix of 4 Components in Basic Zn-Cu Battery */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <h3 className="text-lg font-bold text-slate-900">
          {lang === 'vi' ? 'Bảng Đối Chiếu 4 Thành Phần Trong Pin Zn-Cu Cơ Bản' : 'Comparison Matrix of the 4 Pillars in a Basic Zn-Cu Cell'}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 font-semibold">
                <th className="p-3">{lang === 'vi' ? 'Thành phần' : 'Component'}</th>
                <th className="p-3">{lang === 'vi' ? 'Dẫn Electron (e⁻)' : 'Electronic Conduction'}</th>
                <th className="p-3">{lang === 'vi' ? 'Dẫn Ion (Zn²⁺/Cu²⁺/K⁺)' : 'Ionic Conduction'}</th>
                <th className="p-3">{lang === 'vi' ? 'Vai trò điện hóa' : 'Electrochemical Role'}</th>
                <th className="p-3">{lang === 'vi' ? 'Yêu cầu cốt lõi' : 'Critical Requirement'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              <tr>
                <td className="p-3 font-bold text-slate-900">{lang === 'vi' ? 'Anode (-): Thanh Kẽm (Zn)' : 'Anode (-): Zinc Rod (Zn)'}</td>
                <td className="p-3 text-emerald-700 font-semibold">{lang === 'vi' ? 'Rất cao (Kim loại)' : 'Very High (Metal)'}</td>
                <td className="p-3 text-slate-500">{lang === 'vi' ? 'Không (chỉ tiếp xúc bề mặt)' : 'None (surface reaction)'}</td>
                <td className="p-3 font-mono">Zn → Zn²⁺ + 2e⁻</td>
                <td className="p-3">{lang === 'vi' ? 'Thế điện cực âm (-0.76 V), dễ nhường electron' : 'Negative potential (-0.76 V), ready oxidation'}</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900">{lang === 'vi' ? 'Cathode (+): Thanh Đồng (Cu)' : 'Cathode (+): Copper Rod (Cu)'}</td>
                <td className="p-3 text-emerald-700 font-semibold">{lang === 'vi' ? 'Rất cao (Kim loại)' : 'Very High (Metal)'}</td>
                <td className="p-3 text-slate-500">{lang === 'vi' ? 'Không (chỉ tiếp xúc bề mặt)' : 'None (surface reaction)'}</td>
                <td className="p-3 font-mono">Cu²⁺ + 2e⁻ → Cu</td>
                <td className="p-3">{lang === 'vi' ? 'Thế điện cực dương (+0.34 V), nhận electron tốt' : 'Positive potential (+0.34 V), ready reduction'}</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900">{lang === 'vi' ? 'Điện ly: ZnSO₄ & CuSO₄' : 'Electrolyte: ZnSO₄ & CuSO₄'}</td>
                <td className="p-3 text-red-600 font-bold">{lang === 'vi' ? 'BẰNG 0 (Cách điện)' : 'ZERO (Insulator)'}</td>
                <td className="p-3 text-emerald-700 font-semibold">{lang === 'vi' ? 'RẤT CAO (Zn²⁺, Cu²⁺, SO₄²⁻)' : 'VERY HIGH (Zn²⁺, Cu²⁺, SO₄²⁻)'}</td>
                <td className="p-3">{lang === 'vi' ? 'Môi trường ion của 2 nửa pin' : 'Ionic medium for both half-cells'}</td>
                <td className="p-3">{lang === 'vi' ? 'Tách riêng 2 cốc, không để trộn lẫn trực tiếp' : 'Keep half-cells separated to prevent self-discharge'}</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900">{lang === 'vi' ? 'Cầu muối / Màng ngăn' : 'Salt Bridge / Separator'}</td>
                <td className="p-3 text-red-600 font-bold">{lang === 'vi' ? 'BẰNG 0 (Cách ly)' : 'ZERO (Insulator)'}</td>
                <td className="p-3 text-emerald-700 font-semibold">{lang === 'vi' ? 'Cho K⁺, NO₃⁻ đi qua' : 'Permeable to K⁺, NO₃⁻'}</td>
                <td className="p-3">{lang === 'vi' ? 'Cân bằng điện tích 2 cốc' : 'Charge balance across beakers'}</td>
                <td className="p-3">{lang === 'vi' ? 'Giữ ẩm liên tục, ngăn Cu²⁺ chạm vào thanh Zn' : 'Stay hydrated, block Cu²⁺ from reaching Zn'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
