import React, { useState } from 'react';
import { Language } from '../../types/index.ts';
import { GLOSSARY_TERMS } from '../../i18n/translations.ts';
import {
  BookOpen,
  Search,
  ExternalLink,
  Award,
  BookmarkCheck,
  Tag
} from 'lucide-react';

interface GlossaryViewProps {
  lang: Language;
}

export const GlossaryView: React.FC<GlossaryViewProps> = ({ lang }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'core' | 'electrochemistry' | 'metrics' | 'technology'>('all');

  const filteredTerms = GLOSSARY_TERMS.filter((term) => {
    const matchesCategory = selectedCategory === 'all' || term.category === selectedCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      term.termVi.toLowerCase().includes(query) ||
      term.termEn.toLowerCase().includes(query) ||
      term.definitionVi.toLowerCase().includes(query) ||
      term.definitionEn.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const references = [
    {
      title: 'The Nobel Prize in Chemistry 2019: Lithium-Ion Batteries',
      authors: 'John B. Goodenough, M. Stanley Whittingham, and Akira Yoshino',
      descVi: 'Giải Nobel Hóa học tôn vinh công trình phát minh và thương mại hóa pin Lithium-ion mang lại cuộc cách mạng thiết bị di động và xe điện.',
      descEn: 'Honoring the foundational synthesis of intercalation cathode compounds and the commercialization of lightweight rechargeable energy storage.',
      link: 'https://www.nobelprize.org/prizes/chemistry/2019/summary/'
    },
    {
      title: 'Electrochemical Methods: Fundamentals and Applications (3rd Edition)',
      authors: 'Allen J. Bard, Larry R. Faulkner, and Henry S. White',
      descVi: 'Tác phẩm kinh điển toàn diện nhất về nhiệt động học điện hóa, động học vận chuyển khối và phương trình Nernst.',
      descEn: 'The definitive treatise on electrode potential thermodynamics, mass transport kinetics, and cyclic voltammetry.',
      link: 'https://www.wiley.com'
    },
    {
      title: 'IUPAC Compendium of Chemical Terminology (Gold Book)',
      authors: 'International Union of Pure and Applied Chemistry (IUPAC)',
      descVi: 'Hệ thống định nghĩa tiêu chuẩn quốc tế về Anode, Cathode, Thế khử chuẩn và Cực đối.',
      descEn: 'Authoritative international nomenclature and standardized physical definitions for electrochemical systems.',
      link: 'https://goldbook.iupac.org'
    },
    {
      title: 'Electrochemical Systems (4th Edition)',
      authors: 'John Newman and Karen E. Thomas-Alyea',
      descVi: 'Mô hình hóa toán học các trường hợp khuếch tán ion, pin dòng chảy và pin thứ cấp hiện đại.',
      descEn: 'Rigorous engineering mathematical models for concentrated electrolytes and battery porous electrodes.',
      link: 'https://www.wiley.com'
    }
  ];

  return (
    <div className="space-y-10 pb-16">
      {/* Header */}
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
          <BookOpen className="w-4 h-4 text-teal-600" />
          <span>{lang === 'vi' ? 'Tra Cứu Học Thuật' : 'Academic Lexicon & Citations'}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-1 font-display">
          {lang === 'vi' ? 'Từ Điển Thuật Ngữ Điện Hóa & Tài Liệu Tham Khảo' : 'Electrochemical Glossary & References'}
        </h1>
        <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
          {lang === 'vi'
            ? 'Bảng tra cứu song ngữ đầy đủ các định nghĩa theo chuẩn IUPAC cùng hệ thống tài liệu giáo trình quốc tế phục vụ học tập và nghiên cứu chuyên sâu.'
            : 'Searchable bilingual lexicon complying with IUPAC standards, paired with international textbook and Nobel prize references.'}
        </p>
      </div>

      {/* Search Bar & Category Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            placeholder={
              lang === 'vi'
                ? 'Tìm kiếm thuật ngữ (Anode, Cathode, Nernst, SEI, C-rate, Faraday...)'
                : 'Search terms (Anode, Cathode, Nernst, SEI, C-rate, Faraday...)'
            }
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { id: 'all', labelVi: 'Tất cả', labelEn: 'All Terms' },
            { id: 'core', labelVi: '4 Thành phần cốt lõi', labelEn: 'Core Parts' },
            { id: 'electrochemistry', labelVi: 'Nguyên lý điện hóa', labelEn: 'Electrochemistry' },
            { id: 'metrics', labelVi: 'Đơn vị & Chỉ số', labelEn: 'Metrics & Constants' },
            { id: 'technology', labelVi: 'Công nghệ & Hiện tượng', labelEn: 'Technology & Phenomena' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer active:scale-95 transition-all duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-white shadow-sm ring-1 ring-emerald-500 scale-[1.02]'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {lang === 'vi' ? cat.labelVi : cat.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Glossary Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTerms.map((term) => (
          <div
            key={term.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-3"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-base text-slate-900 leading-snug">
                  {lang === 'vi' ? term.termVi : term.termEn}
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600 uppercase shrink-0">
                  {term.category}
                </span>
              </div>
              <div className="text-[11px] text-teal-700 font-medium mt-0.5">
                {lang === 'vi' ? term.termEn : term.termVi}
              </div>

              <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                {lang === 'vi' ? term.definitionVi : term.definitionEn}
              </p>
            </div>

            {term.formulaOrUnit && (
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 font-mono text-[11px] text-teal-900 font-semibold truncate">
                {term.formulaOrUnit}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* References & Academic Literature */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="max-w-3xl">
          <div className="flex items-center gap-1.5 text-xs font-bold text-teal-700 uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>{lang === 'vi' ? 'Nguồn Học Thuật Đáng Tin Cậy' : 'Peer-Reviewed References'}</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
            {lang === 'vi' ? 'Tài Liệu Tham Khảo Chuẩn Mực Quốc Tế' : 'Standard International Literature'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            {lang === 'vi'
              ? 'Nội dung khoa học trên Pin Điện được đối chiếu và tham chiếu trực tiếp theo các ấn bản giáo trình và công trình nghiên cứu chuẩn mực.'
              : 'Scientific models and equations on Pin Điện are calibrated against standard textbooks and Nobel Prize publications.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {references.map((ref, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-2"
            >
              <div>
                <h3 className="font-bold text-sm text-slate-900 leading-snug">{ref.title}</h3>
                <div className="text-xs text-teal-700 font-semibold mt-0.5">{ref.authors}</div>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {lang === 'vi' ? ref.descVi : ref.descEn}
                </p>
              </div>

              <div className="pt-2 text-[11px] text-slate-400 font-mono">
                [Academic Reference · ISO / IUPAC Standard]
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
