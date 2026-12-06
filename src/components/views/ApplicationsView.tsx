import React, { useState } from 'react';
import { Language } from '../../types/index.ts';
import { REAL_WORLD_APPS } from '../../i18n/translations.ts';
import {
  Globe,
  Sliders,
  BatteryCharging,
  Gauge,
  Zap,
  ShieldCheck,
  Cpu
} from 'lucide-react';

interface ApplicationsViewProps {
  lang: Language;
}

export const ApplicationsView: React.FC<ApplicationsViewProps> = ({ lang }) => {
  const [selectedDevice, setSelectedDevice] = useState<'phone' | 'drone' | 'scooter' | 'ev' | 'home'>('ev');

  const sizingPresets = {
    phone: {
      nameVi: 'Điện Thoại Thông Minh (Flagship)',
      nameEn: 'Flagship Smartphone',
      cellType: 'Li-ion Pouch (1S1P)',
      nominalVoltage: 3.85,
      capacityAh: 5.0,
      totalWh: 19.25,
      powerDrawWatts: 3.5,
      bmsFocusVi: 'Bảo vệ quá nạp, kiểm soát nhiệt độ sạc nhanh 65W.',
      bmsFocusEn: 'Overcharge protection and 65W fast-charging thermal regulation.'
    },
    drone: {
      nameVi: 'Máy Bay Không Người Lái (Drone 4K)',
      nameEn: 'High-Performance 4K Drone',
      cellType: 'LiPo High-C Rate (4S1P)',
      nominalVoltage: 14.8,
      capacityAh: 6.0,
      totalWh: 88.8,
      powerDrawWatts: 180,
      bmsFocusVi: 'Cung cấp dòng xả liên tục cực đại 30C mà không bị tụt áp.',
      bmsFocusEn: 'Sustaining high 30C continuous discharge without brownout.'
    },
    scooter: {
      nameVi: 'Xe Máy Điện Thông Minh',
      nameEn: 'Electric Commuter Scooter',
      cellType: 'Li-ion 21700 (13S4P - 52 cells)',
      nominalVoltage: 48.1,
      capacityAh: 20.0,
      totalWh: 962,
      powerDrawWatts: 600,
      bmsFocusVi: 'Cân bằng điện áp chủ động giữa 13 tầng nối tiếp, chống nước IP67.',
      bmsFocusEn: 'Active cell balancing across 13 series stages, IP67 sealed.'
    },
    ev: {
      nameVi: 'Xe Ô Tô Điện Hiện Đại (Sedan EV)',
      nameEn: 'Modern Electric Sedan (EV)',
      cellType: 'Prismatic LFP/NMC (100S2P - ~200 cells)',
      nominalVoltage: 380,
      capacityAh: 200,
      totalWh: 76000,
      powerDrawWatts: 18000,
      bmsFocusVi: 'Hệ thống làm mát bằng dung dịch lỏng, ngắt rơ-le cao áp khi va chạm.',
      bmsFocusEn: 'Liquid thermal loop management, pyro-fuse isolation upon collision.'
    },
    home: {
      nameVi: 'Hệ Thống Lưu Trữ Điện Mặt Trời Hộ Gia Đình',
      nameEn: 'Residential Solar Storage (ESS)',
      cellType: 'LFP Lithium Sắt Photphat (16S1P)',
      nominalVoltage: 51.2,
      capacityAh: 200,
      totalWh: 10240,
      powerDrawWatts: 2500,
      bmsFocusVi: 'Chu kỳ sạc xả bền bỉ >6000 lần, giao tiếp chuẩn CAN bus với Inverter.',
      bmsFocusEn: '6,000+ cycle durability, CAN bus communication with hybrid inverter.'
    }
  };

  const currentPreset = sizingPresets[selectedDevice];
  const runTimeHours = Number((currentPreset.totalWh / currentPreset.powerDrawWatts).toFixed(1));

  return (
    <div className="space-y-10 pb-16">
      {/* Header */}
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
          <Globe className="w-4 h-4 text-teal-600" />
          <span>{lang === 'vi' ? 'Điện Hóa Học Trong Đời Sống' : 'Electrochemistry in Modern Society'}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-1 font-display">
          {lang === 'vi' ? 'Ứng Dụng Thực Tiễn Của Công Nghệ Pin' : 'Real-World Applications & Grid Sizing'}
        </h1>
        <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
          {lang === 'vi'
            ? 'Từ pin cấy ghép y tế siêu bền 15 năm đến xe điện và lưu trữ năng lượng tái tạo hàng trăm MWh — tìm hiểu cách các kỹ sư tối ưu hóa hóa học pin cho từng môi trường.'
            : 'From 15-year maintenance-free cardiac pacemakers to electric hypercars and multi-megawatt-hour renewable storage — see how engineers tailor electrochemistry to demands.'}
        </p>
      </div>

      {/* 4 Major Application Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {REAL_WORLD_APPS.map((app) => (
          <div
            key={app.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              {/* Image Container */}
              <div className="relative h-56 sm:h-64 bg-slate-950 overflow-hidden group">
                <img
                  src={app.imagePath}
                  alt={lang === 'vi' ? app.titleVi : app.titleEn}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src.includes('/images/')) {
                      const filename = app.id === 'ev' ? 'ev_lithium_pack_1792770491648.jpg'
                        : app.id === 'grid_storage' ? 'battery_grid_storage_1792770489972.jpg'
                        : app.id === 'medical_implants' ? 'implant_pacemaker_battery_1792770491827.jpg'
                        : 'hero_electrochemical_lab_1792770489240.jpg';
                      target.src = `/src/assets/images/${filename}`;
                    }
                  }}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex items-end p-4">
                  <span className="px-2.5 py-1 text-xs font-bold rounded bg-emerald-500 text-slate-950 shadow-md">
                    {lang === 'vi' ? app.categoryVi : app.categoryEn}
                  </span>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {lang === 'vi' ? app.titleVi : app.titleEn}
                  </h3>
                  <div className="text-xs font-semibold text-teal-700 mt-1">
                    {lang === 'vi' ? app.batteryTechVi : app.batteryTechEn}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{lang === 'vi' ? 'Chỉ số cốt lõi:' : 'Key Metric:'}</span>
                  <span className="font-bold text-slate-900">{lang === 'vi' ? app.keyMetricVi : app.keyMetricEn}</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {lang === 'vi' ? app.descriptionVi : app.descriptionEn}
                </p>

                <div className="text-xs text-amber-900 bg-amber-50 p-3 rounded-xl border border-amber-200 space-y-1">
                  <span className="font-bold block">
                    {lang === 'vi' ? 'Thách thức kỹ thuật lớn nhất:' : 'Primary Engineering Challenge:'}
                  </span>
                  <p className="leading-snug">{lang === 'vi' ? app.challengesVi : app.challengesEn}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Battery Pack Sizing Mini-Tool */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="max-w-3xl">
          <div className="flex items-center gap-1.5 text-xs font-bold text-teal-700 uppercase tracking-wider">
            <Sliders className="w-4 h-4" />
            <span>{lang === 'vi' ? 'Mô Phỏng Kỹ Thuật' : 'Engineering Sizing Sandbox'}</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
            {lang === 'vi' ? 'Công Cụ Ước Tính Cấu Hình Khối Pin (Pack Architecture)' : 'Interactive Battery Pack Configuration Estimator'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            {lang === 'vi'
              ? 'Chọn thiết bị để xem cách các kỹ sư ghép tế bào pin (Cells in Series & Parallel) để đáp ứng điện áp và dung lượng mong muốn.'
              : 'Select a target device to inspect how cells are wired in Series (S) and Parallel (P) to satisfy voltage and capacity specs.'}
          </p>
        </div>

        {/* Device Selectors */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {(['phone', 'drone', 'scooter', 'ev', 'home'] as const).map((key) => {
            const isSelected = selectedDevice === key;
            const item = sizingPresets[key];
            return (
              <button
                key={key}
                onClick={() => setSelectedDevice(key)}
                className={`p-3 rounded-xl text-left border cursor-pointer active:scale-95 transition-all duration-200 ${
                  isSelected
                    ? 'bg-teal-950 text-white border-emerald-500 shadow-sm ring-1 ring-emerald-500 scale-[1.02]'
                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                }`}
              >
                <div className="text-[11px] font-bold truncate">
                  {lang === 'vi' ? item.nameVi.split(' ')[0] + ' ' + (item.nameVi.split(' ')[1] || '') : item.nameEn}
                </div>
                <div className={`text-[10px] mt-1 tabular-nums ${isSelected ? 'text-emerald-300' : 'text-slate-500'}`}>
                  {item.nominalVoltage}V · {(item.totalWh > 1000 ? `${(item.totalWh / 1000).toFixed(1)} kWh` : `${item.totalWh} Wh`)}
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Pack Architecture Readout */}
        <div className="bg-slate-950 rounded-xl p-6 text-white border border-slate-800 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                {lang === 'vi' ? 'Cấu Hình Khối Pin Được Chọn' : 'Selected Pack Architecture'}
              </span>
              <h3 className="text-lg font-bold text-white mt-0.5">
                {lang === 'vi' ? currentPreset.nameVi : currentPreset.nameEn}
              </h3>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-teal-800/60 font-mono text-xs text-teal-300">
              {currentPreset.cellType}
            </div>
          </div>

          {/* 4 Metric Counters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-400 block">{lang === 'vi' ? 'Điện Áp Danh Định' : 'Nominal Voltage'}</span>
              <span className="text-xl font-bold text-emerald-400 tabular-nums font-mono">{currentPreset.nominalVoltage} V</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-400 block">{lang === 'vi' ? 'Dung Lượng Danh Định' : 'Total Capacity'}</span>
              <span className="text-xl font-bold text-teal-300 tabular-nums font-mono">{currentPreset.capacityAh} Ah</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-400 block">{lang === 'vi' ? 'Tổng Năng Lượng' : 'Total Stored Energy'}</span>
              <span className="text-xl font-bold text-cyan-300 tabular-nums font-mono">
                {currentPreset.totalWh >= 1000
                  ? `${(currentPreset.totalWh / 1000).toFixed(1)} kWh`
                  : `${currentPreset.totalWh.toFixed(1)} Wh`}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-400 block">{lang === 'vi' ? 'Thời Gian Vận Hành Dự Kiến' : 'Estimated Run Time'}</span>
              <span className="text-xl font-bold text-amber-300 tabular-nums font-mono">~{runTimeHours} h</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-teal-400">
              <Cpu className="w-4 h-4" />
              <span>{lang === 'vi' ? 'Nhiệm vụ trọng yếu của hệ thống quản lý pin (BMS):' : 'BMS Supervisory Mandate:'}</span>
            </div>
            <p className="leading-relaxed">
              {lang === 'vi' ? currentPreset.bmsFocusVi : currentPreset.bmsFocusEn}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
