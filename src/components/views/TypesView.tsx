import React, { useState } from 'react';
import { Language } from '../../types/index.ts';
import { BATTERY_TYPES } from '../../i18n/translations.ts';
import {
  Cpu,
  Check,
  X,
  Recycle,
  Sparkles,
  Info,
  BatteryCharging,
  Battery
} from 'lucide-react';

interface TypesViewProps {
  lang: Language;
}

export const TypesView: React.FC<TypesViewProps> = ({ lang }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'primary' | 'secondary'>('all');
  const [prioritySelector, setPrioritySelector] = useState<string>('energy');

  const filteredTypes = BATTERY_TYPES.filter((b) => {
    if (activeFilter === 'all') return true;
    return b.category === activeFilter;
  });

  const recommendation = (() => {
    switch (prioritySelector) {
      case 'energy':
        return {
          id: 'li_ion',
          titleVi: 'Pin Lithium-ion (NMC / LFP)',
          titleEn: 'Lithium-ion (NMC / LFP)',
          reasonVi: 'Mật độ năng lượng cao nhất (180 - 280 Wh/kg), trọng lượng nhẹ, tối ưu cho thiết bị di động và xe điện.',
          reasonEn: 'Highest commercial energy density (180 - 280 Wh/kg) and light mass, optimal for portable tech and EVs.'
        };
      case 'cost':
        return {
          id: 'alkaline',
          titleVi: 'Pin Kiềm (Alkaline Zn-MnO2)',
          titleEn: 'Alkaline (Zn-MnO2)',
          reasonVi: 'Chi phí sản xuất cực thấp, thời gian lưu kho 7-10 năm, hoàn hảo cho thiết bị tiêu thụ dòng nhỏ ngắt quãng.',
          reasonEn: 'Lowest initial cost, 7-10 year shelf-life, ideal for low-drain intermittent household devices.'
        };
      case 'power':
        return {
          id: 'lead_acid',
          titleVi: 'Ắc quy Axit-Chì (Lead-Acid)',
          titleEn: 'Lead-Acid (Automotive SLI)',
          reasonVi: 'Cung cấp dòng xả đột biến hàng trăm Ampe trong vài giây để đề nổ động cơ đốt trong với giá thành rẻ.',
          reasonEn: 'Delivers instantaneous cold-cranking bursts of several hundred Amps at minimal cost per kW.'
        };
      case 'safety':
        return {
          id: 'solid_state',
          titleVi: 'Pin Thể Rắn (All-Solid-State)',
          titleEn: 'All-Solid-State Battery',
          reasonVi: 'Không chứa dung môi hữu cơ dễ bay hơi, loại bỏ 100% nguy cơ thoát nhiệt và bắt lửa cháy nổ.',
          reasonEn: 'Zero volatile flammable solvents, eliminating catastrophic thermal runaway and fire hazards.'
        };
      default:
        return {
          id: 'li_ion',
          titleVi: 'Pin Lithium-ion',
          titleEn: 'Lithium-ion',
          reasonVi: 'Lựa chọn cân bằng hiện đại.',
          reasonEn: 'Modern balanced standard.'
        };
    }
  })();

  return (
    <div className="space-y-10 pb-16">
      {/* Header */}
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
          <Cpu className="w-4 h-4 text-teal-600" />
          <span>{lang === 'vi' ? 'Phân Loại & Hóa Học Pin' : 'Taxonomy & Battery Chemistries'}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-1 font-display">
          {lang === 'vi' ? 'Các Loại Pin: Pin Sơ Cấp (Dùng 1 Lần) & Thứ Cấp (Sạc Lại)' : 'Battery Types: Primary vs Secondary Cells'}
        </h1>
        <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
          {lang === 'vi'
            ? 'Khám phá sự khác biệt cốt lõi giữa pin sơ cấp (phản ứng hóa học 1 chiều) và pin thứ cấp (phản ứng thuận nghịch có thể tái tạo điện cực), cùng các thông số kỹ thuật thực tế.'
            : 'Explore the fundamental difference between irreversible primary cells and reversible secondary rechargeable batteries, alongside real-world engineering benchmarks.'}
        </p>
      </div>

      {/* Interactive Recommendation Assistant */}
      <div className="bg-gradient-to-r from-slate-950 to-teal-950 text-white rounded-2xl p-6 border border-teal-900/60 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>{lang === 'vi' ? 'Công Cụ Gợi Ý Hóa Học Pin Tối Ưu' : 'Smart Battery Chemistry Matcher'}</span>
          </div>
          <span className="text-xs text-slate-400">
            {lang === 'vi' ? 'Chọn tiêu chí ưu tiên hàng đầu:' : 'Select primary priority:'}
          </span>
        </div>

        {/* Priority Filter Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { id: 'energy', labelVi: 'Mật Độ Năng Lượng Cao', labelEn: 'Max Energy Density' },
            { id: 'cost', labelVi: 'Chi Phí Thấp & Dễ Mua', labelEn: 'Lowest Cost & Shelf Life' },
            { id: 'power', labelVi: 'Dòng Xả Khởi Động Lớn', labelEn: 'Surge Cranking Power' },
            { id: 'safety', labelVi: 'An Toàn Chống Cháy Tuyệt Đối', labelEn: 'Zero Fire Risk / Safety' }
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setPrioritySelector(btn.id)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold text-center cursor-pointer active:scale-95 transition-all duration-200 ${
                prioritySelector === btn.id
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-md scale-[1.02]'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {lang === 'vi' ? btn.labelVi : btn.labelEn}
            </button>
          ))}
        </div>

        {/* Recommendation Output */}
        <div className="p-4 rounded-xl bg-slate-900/90 border border-teal-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] text-teal-300 font-semibold uppercase tracking-wider block">
              {lang === 'vi' ? 'Khuyến nghị công nghệ:' : 'Recommended Chemistry:'}
            </span>
            <div className="text-base font-bold text-white mt-0.5">
              {lang === 'vi' ? recommendation.titleVi : recommendation.titleEn}
            </div>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              {lang === 'vi' ? recommendation.reasonVi : recommendation.reasonEn}
            </p>
          </div>
        </div>
      </div>

      {/* Filter Tabs for Main Cards */}
      <div className="flex items-center justify-between flex-wrap gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-md cursor-pointer active:scale-95 transition-all duration-200 ${
              activeFilter === 'all'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {lang === 'vi' ? 'Tất Cả Các Loại (6)' : 'All Types (6)'}
          </button>
          <button
            onClick={() => setActiveFilter('primary')}
            className={`flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-md cursor-pointer active:scale-95 transition-all duration-200 ${
              activeFilter === 'primary'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Battery className="w-3.5 h-3.5 text-amber-600" />
            <span>{lang === 'vi' ? 'Pin Sơ Cấp (1 Lần)' : 'Primary (Single-Use)'}</span>
          </button>
          <button
            onClick={() => setActiveFilter('secondary')}
            className={`flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-md cursor-pointer active:scale-95 transition-all duration-200 ${
              activeFilter === 'secondary'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BatteryCharging className="w-3.5 h-3.5 text-emerald-600" />
            <span>{lang === 'vi' ? 'Pin Thứ Cấp (Sạc Lại)' : 'Secondary (Rechargeable)'}</span>
          </button>
        </div>

        <span className="text-xs text-slate-500">
          {lang === 'vi' ? `Hiển thị ${filteredTypes.length} loại pin` : `Showing ${filteredTypes.length} chemistries`}
        </span>
      </div>

      {/* Detailed Battery Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredTypes.map((b) => {
          const isPrimary = b.category === 'primary';
          return (
            <div
              key={b.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${isPrimary ? 'text-amber-700' : 'text-emerald-700'}`}>
                      {isPrimary
                        ? (lang === 'vi' ? 'Pin Sơ Cấp (Dùng 1 Lần)' : 'Primary (Disposable)')
                        : (lang === 'vi' ? 'Pin Thứ Cấp (Sạc Được)' : 'Secondary (Rechargeable)')}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                      {lang === 'vi' ? b.nameVi : b.nameEn}
                    </h3>
                  </div>
                  <div className="px-2.5 py-1 rounded bg-slate-100 font-mono text-xs font-bold text-slate-800 shrink-0">
                    {b.nominalVoltage}
                  </div>
                </div>

                {/* Key Metrics Strip */}
                <div className="grid grid-cols-2 gap-2 text-xs p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div>
                    <span className="text-slate-500 block">{lang === 'vi' ? 'Mật độ năng lượng' : 'Energy Density'}</span>
                    <span className="font-bold text-slate-900 tabular-nums">{b.energyDensity}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">{lang === 'vi' ? 'Tuổi thọ chu kỳ' : 'Cycle Life'}</span>
                    <span className="font-bold text-slate-900">{b.cycleLife}</span>
                  </div>
                </div>

                {/* Chemistry Specs */}
                <div className="text-xs space-y-1.5 border-t border-slate-100 pt-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-slate-500 shrink-0">Anode (-):</span>
                    <span className="font-medium text-slate-900 text-right">{b.anodeMaterial}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-slate-500 shrink-0">Cathode (+):</span>
                    <span className="font-medium text-slate-900 text-right">{b.cathodeMaterial}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-slate-500 shrink-0">Electrolyte:</span>
                    <span className="font-medium text-slate-900 text-right">{b.electrolyte}</span>
                  </div>
                </div>

                {/* Pros and Cons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
                  <div className="space-y-1.5">
                    <span className="font-bold text-emerald-700 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{lang === 'vi' ? 'Ưu điểm chính' : 'Key Advantages'}</span>
                    </span>
                    <ul className="space-y-1 text-slate-600">
                      {(lang === 'vi' ? b.prosVi : b.prosEn).map((pro, i) => (
                        <li key={i} className="flex items-start gap-1.5 leading-snug">
                          <span className="text-emerald-500 shrink-0 font-bold">✓</span>
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <span className="font-bold text-amber-700 flex items-center gap-1">
                      <X className="w-3.5 h-3.5 text-amber-600" />
                      <span>{lang === 'vi' ? 'Nhược điểm / Hạn chế' : 'Limitations'}</span>
                    </span>
                    <ul className="space-y-1 text-slate-600">
                      {(lang === 'vi' ? b.consVi : b.consEn).map((con, i) => (
                        <li key={i} className="flex items-start gap-1.5 leading-snug">
                          <span className="text-amber-500 shrink-0 font-bold">•</span>
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Bottom: Uses & Recycling */}
              <div className="border-t border-slate-100 pt-3 space-y-2 text-xs">
                <div>
                  <span className="font-bold text-slate-800">{lang === 'vi' ? 'Ứng dụng tiêu biểu: ' : 'Typical Uses: '}</span>
                  <span className="text-slate-600">{lang === 'vi' ? b.typicalUsesVi : b.typicalUsesEn}</span>
                </div>
                <div className="flex items-start gap-1.5 text-teal-800 bg-teal-50/70 p-2.5 rounded-lg border border-teal-100">
                  <Recycle className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">{lang === 'vi' ? 'Tái chế & Môi trường: ' : 'Recycling: '}</span>
                    <span>{lang === 'vi' ? b.recyclabilityVi : b.recyclabilityEn}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
