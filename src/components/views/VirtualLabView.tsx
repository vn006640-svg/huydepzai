import React, { useState, useEffect, useRef } from 'react';
import { Language } from '../../types/index.ts';
import {
  calculateDaniellPotential,
  calculateMassChanges
} from '../../utils/electrochem.ts';
import {
  Play,
  Pause,
  RotateCcw,
  FlaskConical,
  Gauge,
  Activity,
  Zap,
  Info,
  Scale
} from 'lucide-react';

interface VirtualLabViewProps {
  lang: Language;
}

export const VirtualLabView: React.FC<VirtualLabViewProps> = ({ lang }) => {
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  // Simulation controls
  const [znConc, setZnConc] = useState<number>(1.0); // Molar
  const [cuConc, setCuConc] = useState<number>(1.0); // Molar
  const [tempC, setTempC] = useState<number>(25); // Celsius
  const [currentMa, setCurrentMa] = useState<number>(50); // mA (circuit load)

  // Initial electrode masses in grams
  const initialZnMassG = 20.0;
  const initialCuMassG = 20.0;

  // Animation frame loop ticker
  const animFrameRef = useRef<number | null>(null);
  const lastTickRef = useRef<number>(Date.now());
  const [electronOffset, setElectronOffset] = useState<number>(0);

  useEffect(() => {
    if (!isRunning) {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      return;
    }

    lastTickRef.current = Date.now();

    const loop = () => {
      const now = Date.now();
      const dt = (now - lastTickRef.current) / 1000;
      lastTickRef.current = now;

      setElapsedSeconds((prev) => prev + dt);
      setElectronOffset((prev) => (prev + dt * (currentMa / 8)) % 40);

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isRunning, currentMa]);

  const handleReset = () => {
    setIsRunning(false);
    setElapsedSeconds(0);
    setElectronOffset(0);
  };

  // Live electrochemical calculations
  const cellVoltage = calculateDaniellPotential(znConc, cuConc, tempC);
  const currentAmps = currentMa / 1000;
  const massResults = calculateMassChanges(currentAmps, elapsedSeconds);

  // Dynamic electrode masses
  const currentZnMassG = Math.max(0, initialZnMassG - massResults.zincLostMg / 1000);
  const currentCuMassG = initialCuMassG + massResults.copperGainedMg / 1000;

  // Bulb glow intensity percentage
  const bulbGlow = Math.min(100, Math.max(10, Math.round((cellVoltage / 1.10) * 100)));

  return (
    <div className="space-y-10 pb-16">
      {/* Header */}
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
          <FlaskConical className="w-4 h-4 text-teal-600" />
          <span>{lang === 'vi' ? 'Phòng Thí Nghiệm Động Học' : 'Dynamic Kinetic Simulator'}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-1 font-display">
          {lang === 'vi' ? 'Phòng Thí Nghiệm Ảo: Pin Daniell (Zinc - Copper)' : 'Virtual Battery Lab: Daniell Cell Simulator'}
        </h1>
        <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
          {lang === 'vi'
            ? 'Khám phá trực tiếp quá trình phóng điện của tế bào Volta Daniell kinh điển. Quan sát dòng electron di chuyển trên dây dẫn, sự dịch chuyển ion qua cầu muối, và biến thiên khối lượng điện cực theo định luật Faraday.'
            : 'Witness live galvanic discharge of the classic Daniell voltaic cell. Observe electron motion along the wire, ion diffusion across the salt bridge, and Faraday mass changes in real time.'}
        </p>
      </div>

      {/* Main Simulation Arena: SVG Canvas + Telemetry & Controls Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: SVG Animated Interactive Simulator Stage */}
        <div className="lg:col-span-8 bg-slate-950 rounded-2xl border border-teal-900/60 p-6 shadow-xl space-y-4">
          {/* Top Stage Header / Status */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full ${isRunning ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}
              />
              <span className="font-semibold text-white">
                {isRunning
                  ? (lang === 'vi' ? 'ĐANG PHÓNG ĐIỆN LIÊN TỤC' : 'DISCHARGING IN PROGRESS')
                  : (lang === 'vi' ? 'TẠM DỪNG / ĐANG ĐỢI' : 'PAUSED / IDLE')}
              </span>
            </div>
            <div className="font-mono text-emerald-400 font-bold tabular-nums">
              t = {elapsedSeconds.toFixed(1)}s
            </div>
          </div>

          {/* SVG Canvas */}
          <div className="relative rounded-xl overflow-hidden bg-slate-900/80 border border-slate-800 p-2">
            <svg
              viewBox="0 0 640 400"
              className="w-full h-auto select-none"
              aria-label="Daniell Cell Animated Simulation"
            >
              <defs>
                <linearGradient id="znSolGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#64748b" stopOpacity="0.45" />
                </linearGradient>
                <linearGradient id="cuSolGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0284c7" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#0369a1" stopOpacity="0.75" />
                </linearGradient>
                <linearGradient id="saltBridgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#fef9c3" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#fef08a" stopOpacity="0.85" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Wire Circuit Top */}
              <path
                d="M 120 160 L 120 50 L 320 50 L 520 50 L 520 160"
                fill="none"
                stroke="#64748b"
                strokeWidth="4"
              />

              {/* Animated Electron Dots along wire when running */}
              {isRunning && (
                <path
                  d="M 120 160 L 120 50 L 320 50 L 520 50 L 520 160"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="3"
                  strokeDasharray="6 14"
                  strokeDashoffset={-electronOffset}
                  filter="url(#glow)"
                />
              )}

              {/* Electron flow direction labels */}
              <text x="210" y="42" fill="#34d399" fontSize="11" fontWeight="bold" textAnchor="middle">
                e⁻ ➔ ➔
              </text>
              <text x="430" y="42" fill="#34d399" fontSize="11" fontWeight="bold" textAnchor="middle">
                e⁻ ➔ ➔
              </text>

              {/* Light Bulb & Voltmeter Center Console */}
              <g transform="translate(280, 20)">
                {/* Voltmeter / Bulb Base */}
                <rect x="0" y="0" width="80" height="60" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="2" />
                {/* Glowing Bulb Element */}
                <circle
                  cx="40"
                  cy="22"
                  r="14"
                  fill={isRunning ? '#fef08a' : '#475569'}
                  filter={isRunning ? 'url(#glow)' : undefined}
                  opacity={isRunning ? bulbGlow / 100 : 0.4}
                />
                <circle cx="40" cy="22" r="14" fill="none" stroke="#e2e8f0" strokeWidth="1.5" />
                {/* Digital Voltage Display */}
                <rect x="10" y="40" width="60" height="15" rx="3" fill="#020617" />
                <text
                  x="40"
                  y="52"
                  fill="#10b981"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  {cellVoltage.toFixed(3)} V
                </text>
              </g>

              {/* Left Beaker (Anode - Zn / ZnSO4) */}
              <g transform="translate(60, 160)">
                {/* Glass Beaker Body */}
                <rect x="0" y="0" width="160" height="180" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="2.5" />
                {/* Liquid Level */}
                <rect x="5" y="40" width="150" height="135" rx="6" fill="url(#znSolGrad)" />
                <path d="M 5 40 Q 80 45 155 40" fill="none" stroke="#94a3b8" strokeWidth="1.5" opacity="0.6" />

                {/* Zinc Electrode Bar (Eats away/thins slightly over time) */}
                <rect
                  x="45"
                  y="-10"
                  width={Math.max(16, 26 - (massResults.zincLostMg / 200))}
                  height="160"
                  rx="3"
                  fill="#94a3b8"
                  stroke="#cbd5e1"
                  strokeWidth="1.5"
                />

                {/* Dissolving Zn2+ ions floating */}
                {isRunning && (
                  <g className="animate-pulse">
                    <circle cx="95" cy="90" r="8" fill="#10b981" opacity="0.7" />
                    <text x="95" y="93" fill="#ffffff" fontSize="8" fontWeight="bold" textAnchor="middle">Zn²⁺</text>
                    <circle cx="120" cy="125" r="7" fill="#10b981" opacity="0.6" />
                    <text x="120" y="128" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle">Zn²⁺</text>
                  </g>
                )}

                <text x="80" y="200" fill="#cbd5e1" fontSize="12" fontWeight="bold" textAnchor="middle">
                  ANODE (-) : Zn / Zn2+
                </text>
                <text x="80" y="215" fill="#94a3b8" fontSize="10" textAnchor="middle">
                  {znConc.toFixed(2)} M ZnSO4
                </text>
              </g>

              {/* Right Beaker (Cathode - Cu / CuSO4) */}
              <g transform="translate(420, 160)">
                {/* Glass Beaker Body */}
                <rect x="0" y="0" width="160" height="180" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="2.5" />
                {/* Blue Liquid Level */}
                <rect x="5" y="40" width="150" height="135" rx="6" fill="url(#cuSolGrad)" />
                <path d="M 5 40 Q 80 45 155 40" fill="none" stroke="#38bdf8" strokeWidth="1.5" opacity="0.6" />

                {/* Copper Electrode Bar (Thickens over time with deposit) */}
                <rect
                  x="85"
                  y="-10"
                  width={Math.min(36, 24 + (massResults.copperGainedMg / 200))}
                  height="160"
                  rx="3"
                  fill="#b45309"
                  stroke="#d97706"
                  strokeWidth="1.5"
                />

                {/* Incoming Cu2+ ions depositing */}
                {isRunning && (
                  <g className="animate-pulse">
                    <circle cx="55" cy="95" r="8" fill="#0284c7" opacity="0.8" />
                    <text x="55" y="98" fill="#ffffff" fontSize="8" fontWeight="bold" textAnchor="middle">Cu2+</text>
                    <circle cx="45" cy="130" r="7" fill="#0284c7" opacity="0.7" />
                    <text x="45" y="133" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle">Cu2+</text>
                  </g>
                )}

                <text x="80" y="200" fill="#f59e0b" fontSize="12" fontWeight="bold" textAnchor="middle">
                  CATHODE (+) : Cu / Cu2+
                </text>
                <text x="80" y="215" fill="#38bdf8" fontSize="10" textAnchor="middle">
                  {cuConc.toFixed(2)} M CuSO4
                </text>
              </g>

              {/* Inverted U-Tube Salt Bridge */}
              <g>
                {/* Bridge Shape */}
                <path
                  d="M 180 230 L 180 140 Q 180 110 210 110 L 430 110 Q 460 110 460 140 L 460 230"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="24"
                  strokeLinecap="round"
                />
                <path
                  d="M 180 230 L 180 140 Q 180 110 210 110 L 430 110 Q 460 110 460 140 L 460 230"
                  fill="none"
                  stroke="url(#saltBridgeGrad)"
                  strokeWidth="18"
                  strokeLinecap="round"
                />

                {/* Salt Bridge Label */}
                <rect x="250" y="96" width="140" height="20" rx="4" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1" />
                <text x="320" y="110" fill="#fef08a" fontSize="10" fontWeight="bold" textAnchor="middle">
                  {lang === 'vi' ? 'CẦU MUỐI (KNO3)' : 'SALT BRIDGE (KNO3)'}
                </text>

                {/* Ion Migration Arrows inside bridge */}
                {isRunning && (
                  <g>
                    {/* NO3- moves Left towards Anode */}
                    <text x="210" y="130" fill="#f87171" fontSize="9" fontWeight="bold" textAnchor="middle">
                      ◀ NO3-
                    </text>
                    {/* K+ moves Right towards Cathode */}
                    <text x="430" y="130" fill="#60a5fa" fontSize="9" fontWeight="bold" textAnchor="middle">
                      K+ ▶
                    </text>
                  </g>
                )}
              </g>
            </svg>
          </div>

          {/* Simulation Action Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs transition-all duration-200 cursor-pointer active:scale-95 shadow-md ${
                  isRunning
                    ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                }`}
              >
                {isRunning ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                <span>
                  {isRunning
                    ? (lang === 'vi' ? 'Tạm Dừng Thí Nghiệm' : 'Pause Discharge')
                    : (lang === 'vi' ? 'Bắt Đầu Phóng Điện' : 'Start Discharging')}
                </span>
              </button>

              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-semibold cursor-pointer active:scale-95 transition-all duration-200"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === 'vi' ? 'Đặt Lại Ban Đầu' : 'Reset'}</span>
              </button>
            </div>

            <div className="text-xs text-slate-400 flex items-center gap-2">
              <span>{lang === 'vi' ? 'Trạng thái bóng đèn:' : 'Bulb status:'}</span>
              <span className={`font-bold ${isRunning ? 'text-emerald-400' : 'text-slate-500'}`}>
                {isRunning ? (lang === 'vi' ? `Phát sáng (${bulbGlow}%)` : `Illuminated (${bulbGlow}%)`) : (lang === 'vi' ? 'Tắt' : 'Off')}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Parameter Sliders & Live Faraday Telemetry Deck */}
        <div className="lg:col-span-4 space-y-6">
          {/* Live Telemetry Display */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-1.5 text-xs font-bold text-teal-700 uppercase tracking-wider">
              <Gauge className="w-4 h-4" />
              <span>{lang === 'vi' ? 'Bảng Đo Điện Hóa Trực Tuyến' : 'Live Electrochemical Telemetry'}</span>
            </div>

            <div className="space-y-3">
              {/* Voltage Readout */}
              <div className="p-3.5 rounded-xl bg-slate-950 text-white border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 block">{lang === 'vi' ? 'Hiệu điện thế tức thời (E)' : 'Cell EMF (Nernst)'}</span>
                  <span className="font-mono text-2xl font-extrabold text-emerald-400 tabular-nums">
                    {cellVoltage.toFixed(3)} V
                  </span>
                </div>
                <div className="text-right text-[11px] text-slate-400 font-mono">
                  E° = 1.100 V
                </div>
              </div>

              {/* Current & Charge */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-500 block">{lang === 'vi' ? 'Cường độ dòng tải' : 'Current Load'}</span>
                  <span className="font-bold text-slate-900 font-mono text-base tabular-nums">{currentMa} mA</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-500 block">{lang === 'vi' ? 'Điện lượng phóng (Q)' : 'Total Charge (Q)'}</span>
                  <span className="font-bold text-slate-900 font-mono text-base tabular-nums">
                    {massResults.chargeCoulombs} C
                  </span>
                </div>
              </div>

              {/* Mass Changes (Faraday) */}
              <div className="p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 text-xs space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-teal-900">
                  <Scale className="w-4 h-4 text-teal-700" />
                  <span>{lang === 'vi' ? 'Biến Thiên Khối Lượng (Định Luật Faraday)' : 'Faraday Mass Variation'}</span>
                </div>
                <div className="flex justify-between items-center text-slate-700">
                  <span>{lang === 'vi' ? 'Kẽm Anode bị ăn mòn:' : 'Zinc dissolved (Anode):'}</span>
                  <span className="font-mono font-bold text-red-600 tabular-nums">-{massResults.zincLostMg} mg</span>
                </div>
                <div className="flex justify-between items-center text-slate-700">
                  <span>{lang === 'vi' ? 'Đồng Cathode bồi tụ thêm:' : 'Copper deposited (Cathode):'}</span>
                  <span className="font-mono font-bold text-emerald-700 tabular-nums">+{massResults.copperGainedMg} mg</span>
                </div>
                <div className="border-t border-teal-200/60 pt-1.5 text-[11px] text-slate-600 flex justify-between">
                  <span>Khối lượng thanh Zn còn lại:</span>
                  <span className="font-mono font-bold">{currentZnMassG.toFixed(3)} g</span>
                </div>
              </div>
            </div>
          </div>

          {/* Parameter Sliders Panel */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
              {lang === 'vi' ? 'Điều Chỉnh Tham Số Dung Dịch' : 'Electrochemical Parameter Controls'}
            </span>

            {/* Zn2+ Concentration Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  {lang === 'vi' ? 'Nồng độ ion [Zn²⁺] (Anode):' : '[Zn²⁺] Concentration (Anode):'}
                </span>
                <span className="font-mono font-bold text-teal-700 tabular-nums">{znConc.toFixed(2)} M</span>
              </div>
              <input
                type="range"
                min="0.01"
                max="2.0"
                step="0.05"
                value={znConc}
                onChange={(e) => setZnConc(parseFloat(e.target.value))}
                className="w-full accent-teal-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>0.01 M (Loãng)</span>
                <span>1.00 M (Chuẩn)</span>
                <span>2.00 M (Đặc)</span>
              </div>
            </div>

            {/* Cu2+ Concentration Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  {lang === 'vi' ? 'Nồng độ ion [Cu²⁺] (Cathode):' : '[Cu²⁺] Concentration (Cathode):'}
                </span>
                <span className="font-mono font-bold text-teal-700 tabular-nums">{cuConc.toFixed(2)} M</span>
              </div>
              <input
                type="range"
                min="0.01"
                max="2.0"
                step="0.05"
                value={cuConc}
                onChange={(e) => setCuConc(parseFloat(e.target.value))}
                className="w-full accent-teal-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>0.01 M (Loãng)</span>
                <span>1.00 M (Chuẩn)</span>
                <span>2.00 M (Đặc)</span>
              </div>
            </div>

            {/* Current Draw Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  {lang === 'vi' ? 'Cường độ dòng phóng (Tải):' : 'Discharge Current Load:'}
                </span>
                <span className="font-mono font-bold text-teal-700 tabular-nums">{currentMa} mA</span>
              </div>
              <input
                type="range"
                min="10"
                max="200"
                step="10"
                value={currentMa}
                onChange={(e) => setCurrentMa(parseInt(e.target.value, 10))}
                className="w-full accent-teal-600 cursor-pointer"
              />
            </div>

            {/* Temperature Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  {lang === 'vi' ? 'Nhiệt độ phòng thí nghiệm:' : 'Lab Temperature:'}
                </span>
                <span className="font-mono font-bold text-teal-700 tabular-nums">{tempC} °C</span>
              </div>
              <input
                type="range"
                min="10"
                max="60"
                step="1"
                value={tempC}
                onChange={(e) => setTempC(parseInt(e.target.value, 10))}
                className="w-full accent-teal-600 cursor-pointer"
              />
            </div>

            {/* Nernst Formula Insight */}
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1">
              <span className="font-bold text-slate-800 block">
                {lang === 'vi' ? 'Quy luật Nernst:' : 'Nernst Relation:'}
              </span>
              <p>
                {lang === 'vi'
                  ? 'Khi tăng [Cu²⁺] hoặc giảm [Zn²⁺], tỉ số Q giảm làm điện áp pin tăng lên vượt 1.10V!'
                  : 'Increasing [Cu²⁺] or lowering [Zn²⁺] reduces reaction quotient Q, pushing cell EMF above 1.10V!'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
