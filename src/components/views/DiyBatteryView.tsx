import React, { useState } from 'react';
import { Language } from '../../types/index.ts';
import {
  ELECTRODE_MATERIALS,
  ELECTROLYTE_SOLUTIONS,
  CIRCUIT_LOADS,
  evaluateDiyCircuit
} from '../../utils/electrochem.ts';
import {
  Wrench,
  Zap,
  Lightbulb,
  Volume2,
  AlertTriangle,
  CheckCircle,
  HelpCircle,
  PlusCircle,
  Layers,
  Sparkles
} from 'lucide-react';

interface DiyBatteryViewProps {
  lang: Language;
}

export const DiyBatteryView: React.FC<DiyBatteryViewProps> = ({ lang }) => {
  const [anodeId, setAnodeId] = useState<string>('zn');
  const [cathodeId, setCathodeId] = useState<string>('cu');
  const [electrolyteId, setElectrolyteId] = useState<string>('lemon');
  const [loadId, setLoadId] = useState<string>('led_red');
  const [numCells, setNumCells] = useState<number>(2);

  const evaluation = evaluateDiyCircuit({
    anodeId,
    cathodeId,
    electrolyteId,
    loadId,
    numCellsInSeries: numCells
  });

  const anodes = ELECTRODE_MATERIALS.filter((m) => m.role === 'anode' || m.role === 'both');
  const cathodes = ELECTRODE_MATERIALS.filter((m) => m.role === 'cathode' || m.role === 'both');

  return (
    <div className="space-y-10 pb-16">
      {/* Header */}
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
          <Wrench className="w-4 h-4 text-teal-600" />
          <span>{lang === 'vi' ? 'Xưởng Thực Hành Chế Tạo' : 'Hands-On DIY Workshop'}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-1 font-display">
          {lang === 'vi' ? 'Tự Lắp Ráp Pin & Thử Nghiệm Thắp Sáng Tải' : 'Build Your Own Battery: DIY Circuit Sandbox'}
        </h1>
        <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
          {lang === 'vi'
            ? 'Kết hợp các cặp kim loại điện cực, dung dịch điện ly gia đình (chanh, giấm, nước muối) và ghép nhiều tế bào nối tiếp để thắp sáng đèn LED đỏ, LED xanh hoặc quay mô tơ!'
            : 'Assemble electrode metal couples with household electrolytes (lemon, vinegar, salt water) and wire cells in series to illuminate LEDs or power DC motors.'}
        </p>
      </div>

      {/* Main Interactive Stage: Selection Controls + Live Circuit Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Component Selection Deck */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              {lang === 'vi' ? '1. Chọn Vật Liệu Điện Cực & Dung Dịch' : '1. Configure Cell Materials'}
            </span>
            <span className="text-xs text-slate-500">
              {lang === 'vi' ? 'Nhấp chọn từng mục' : 'Select items below'}
            </span>
          </div>

          {/* Anode Selection */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" />
                {lang === 'vi' ? 'Vật Liệu Cực Âm (Anode -):' : 'Anode Material (-):'}
              </span>
              <span className="text-slate-500 font-mono text-[11px]">
                {lang === 'vi' ? 'Cần thế khử âm để nhường e-' : 'Needs negative potential'}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {anodes.map((mat) => {
                const isSelected = anodeId === mat.id;
                return (
                  <button
                    key={mat.id}
                    onClick={() => setAnodeId(mat.id)}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer active:scale-95 transition-all duration-200 ${
                      isSelected
                        ? 'bg-emerald-950 text-white border-emerald-500 shadow-sm ring-1 ring-emerald-500'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <div className="font-bold text-xs truncate">
                      {lang === 'vi' ? mat.nameVi.split(' ')[0] : mat.nameEn.split(' ')[0]}
                    </div>
                    <div className={`font-mono text-[11px] font-bold ${isSelected ? 'text-emerald-300' : 'text-emerald-700'}`}>
                      {mat.standardPotential > 0 ? `+${mat.standardPotential}V` : `${mat.standardPotential}V`}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cathode Selection */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-600 inline-block" />
                {lang === 'vi' ? 'Vật Liệu Cực Dương (Cathode +):' : 'Cathode Material (+):'}
              </span>
              <span className="text-slate-500 font-mono text-[11px]">
                {lang === 'vi' ? 'Cần thế khử dương để nhận e-' : 'Needs positive potential'}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {cathodes.map((mat) => {
                const isSelected = cathodeId === mat.id;
                return (
                  <button
                    key={mat.id}
                    onClick={() => setCathodeId(mat.id)}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer active:scale-95 transition-all duration-200 ${
                      isSelected
                        ? 'bg-sky-950 text-white border-sky-400 shadow-sm ring-1 ring-sky-400'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <div className="font-bold text-xs truncate">
                      {lang === 'vi' ? mat.nameVi.split(' ')[0] : mat.nameEn.split(' ')[0]}
                    </div>
                    <div className={`font-mono text-[11px] font-bold ${isSelected ? 'text-sky-300' : 'text-sky-700'}`}>
                      {mat.standardPotential > 0 ? `+${mat.standardPotential}V` : `${mat.standardPotential}V`}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Electrolyte Selection */}
          <div className="space-y-2">
            <span className="font-bold text-xs text-slate-900 block">
              {lang === 'vi' ? 'Dung Dịch Điện Ly (Chứa ion linh động):' : 'Electrolyte Solution Matrix:'}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ELECTROLYTE_SOLUTIONS.map((el) => {
                const isSelected = electrolyteId === el.id;
                return (
                  <button
                    key={el.id}
                    onClick={() => setElectrolyteId(el.id)}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer active:scale-95 transition-all duration-200 ${
                      isSelected
                        ? 'bg-amber-950 text-white border-amber-500 shadow-sm ring-1 ring-amber-500'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold truncate">{lang === 'vi' ? el.nameVi : el.nameEn}</span>
                      <span className="font-mono text-[10px] text-amber-400">{el.chemicalFormula}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      {lang === 'vi' ? `Nội trở: ~${el.internalResistanceOhms} Ω` : `Internal resistance: ~${el.internalResistanceOhms} Ω`}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Number of Cells in Series */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-slate-900">
                {lang === 'vi' ? 'Số Tế Bào Ghép Nối Tiếp (Cells in Series):' : 'Cells Wired in Series:'}
              </span>
              <span className="font-mono font-bold text-teal-700 text-sm">{numCells} Cells</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((count) => (
                <button
                  key={count}
                  onClick={() => setNumCells(count)}
                  className={`py-2 rounded-lg text-xs font-bold cursor-pointer active:scale-95 transition-all duration-200 ${
                    numCells === count
                      ? 'bg-teal-700 text-white shadow-sm ring-2 ring-teal-500 scale-[1.02]'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {count} {lang === 'vi' ? 'Cell' : 'Cell'}
                </button>
              ))}
            </div>
          </div>

          {/* Circuit Load Target */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <span className="font-bold text-xs text-slate-900 block">
              {lang === 'vi' ? 'Thiết Bị Tiêu Thụ Tải (Circuit Load):' : 'Circuit Electrical Load:'}
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CIRCUIT_LOADS.map((ld) => {
                const isSelected = loadId === ld.id;
                return (
                  <button
                    key={ld.id}
                    onClick={() => setLoadId(ld.id)}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer active:scale-95 transition-all duration-200 ${
                      isSelected
                        ? 'bg-slate-900 text-white border-teal-500 shadow-sm ring-1 ring-teal-500 scale-[1.02]'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <div className="font-bold text-xs truncate">{lang === 'vi' ? ld.nameVi : ld.nameEn}</div>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                      V_min: {ld.minVoltage}V
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Interactive Circuit & Output Visualizer */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-950 rounded-2xl border border-teal-900/60 p-6 text-white shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                {lang === 'vi' ? 'Kết Quả Thử Nghiệm Mạch Kín' : 'Closed Circuit Test Output'}
              </span>
              <div className="font-mono text-xs text-slate-400">
                {numCells}S Cell Pack
              </div>
            </div>

            {/* Visual Load Simulation Stage */}
            <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 flex flex-col items-center justify-center text-center space-y-3 min-h-[180px]">
              {loadId === 'led_red' || loadId === 'led_blue' ? (
                <div className="relative">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300"
                    style={{
                      backgroundColor:
                        evaluation.state === 'bright' || evaluation.state === 'dim'
                          ? loadId === 'led_red' ? '#ef4444' : '#3b82f6'
                          : '#334155',
                      boxShadow:
                        evaluation.state === 'bright'
                          ? `0 0 35px ${loadId === 'led_red' ? 'rgba(239, 68, 68, 0.9)' : 'rgba(59, 130, 246, 0.9)'}`
                          : evaluation.state === 'dim'
                          ? `0 0 15px ${loadId === 'led_red' ? 'rgba(239, 68, 68, 0.5)' : 'rgba(59, 130, 246, 0.5)'}`
                          : 'none'
                    }}
                  >
                    <Lightbulb className="w-8 h-8 text-white" />
                  </div>
                </div>
              ) : loadId === 'buzzer' ? (
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center ${
                    evaluation.state === 'bright' || evaluation.state === 'dim'
                      ? 'bg-emerald-500 animate-pulse text-slate-950'
                      : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  <Volume2 className="w-8 h-8" />
                </div>
              ) : (
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center border-2 border-dashed ${
                    evaluation.state === 'bright'
                      ? 'border-emerald-400 text-emerald-400 animate-spin'
                      : evaluation.state === 'dim'
                      ? 'border-amber-400 text-amber-400 animate-spin'
                      : 'border-slate-700 text-slate-600'
                  }`}
                >
                  <Zap className="w-8 h-8" />
                </div>
              )}

              {/* Status Badge */}
              <div className="space-y-1">
                <div className="font-bold text-sm">
                  {evaluation.state === 'bright' && (
                    <span className="text-emerald-400">
                      {lang === 'vi' ? '● ĐÈN PHÁT SÁNG RỰC RỠ' : '● FULL BRIGHT EMISSION'}
                    </span>
                  )}
                  {evaluation.state === 'dim' && (
                    <span className="text-amber-400">
                      {lang === 'vi' ? '▲ PHÁT SÁNG MỜ / YẾU' : '▲ DIM ILLUMINATION'}
                    </span>
                  )}
                  {evaluation.state === 'off' && (
                    <span className="text-slate-400">
                      {lang === 'vi' ? '○ CHƯA ĐỦ ĐIỆN ÁP MỞ DIODE' : '○ BELOW THRESHOLD (OFF)'}
                    </span>
                  )}
                  {evaluation.state === 'burnout' && (
                    <span className="text-red-400 font-bold">
                      {lang === 'vi' ? '✖ QUÁ TẢI CHÁY HỎNG' : '✖ OVERLOAD BURNOUT'}
                    </span>
                  )}
                  {evaluation.state === 'error' && (
                    <span className="text-red-400">
                      {lang === 'vi' ? '✖ CỰC ÂM / DƯƠNG SAI CHIỀU' : '✖ INVERTED POLARITY'}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300 max-w-xs">
                  {lang === 'vi' ? evaluation.messageVi : evaluation.messageEn}
                </p>
              </div>
            </div>

            {/* Telemetry Output Numbers */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-slate-400 block">{lang === 'vi' ? 'Điện Áp Hở Mạch (Voc)' : 'Open Circuit EMF'}</span>
                <span className="font-mono font-bold text-lg text-emerald-400 tabular-nums">
                  {evaluation.totalVoc} V
                </span>
                <span className="text-[10px] text-slate-500 block">
                  ({evaluation.singleCellVoc}V × {numCells})
                </span>
              </div>
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-slate-400 block">{lang === 'vi' ? 'Điện Áp Đóng Mạch (Vload)' : 'Terminal Voltage'}</span>
                <span className="font-mono font-bold text-lg text-cyan-400 tabular-nums">
                  {evaluation.terminalVoltage} V
                </span>
                <span className="text-[10px] text-slate-500 block">
                  {evaluation.currentMa} mA load
                </span>
              </div>
            </div>

            {/* Reaction Half-Cells Breakdown */}
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-slate-300 space-y-1.5 font-mono">
              <div className="text-emerald-400 font-bold">
                E°cell = E°({evaluation.cathode?.symbol}) - E°({evaluation.anode?.symbol}) = {evaluation.singleCellVoc} V
              </div>
              <div className="text-slate-400">
                Anode: {evaluation.anode?.symbol} → {evaluation.anode?.symbol} (aq) + ne-
              </div>
              <div className="text-slate-400">
                Cathode: e- received at {evaluation.cathode?.symbol} surface
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
