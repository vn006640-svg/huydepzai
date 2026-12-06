import React, { useState } from 'react';
import { Language } from '../../types/index.ts';
import { QUIZ_QUESTIONS } from '../../i18n/translations.ts';
import { calculateQuizScore } from '../../utils/electrochem.ts';
import {
  HelpCircle,
  CheckCircle,
  XCircle,
  RotateCcw,
  Award,
  ArrowRight,
  BookOpen
} from 'lucide-react';

interface QuizViewProps {
  lang: Language;
}

export const QuizView: React.FC<QuizViewProps> = ({ lang }) => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const currentQ = QUIZ_QUESTIONS[currentIdx];
  const totalQuestions = QUIZ_QUESTIONS.length;

  // Correct answers map for helper
  const correctMap = QUIZ_QUESTIONS.reduce((acc, q) => {
    acc[q.id] = q.correctIndex;
    return acc;
  }, {} as Record<number, number>);

  const handleSelectOption = (optionIndex: number) => {
    if (userAnswers[currentQ.id] !== undefined) return; // Already answered

    setUserAnswers((prev) => ({
      ...prev,
      [currentQ.id]: optionIndex
    }));
    setShowExplanation(true);
  };

  const handleNext = () => {
    setShowExplanation(false);
    if (currentIdx < totalQuestions - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setUserAnswers({});
    setCurrentIdx(0);
    setShowExplanation(false);
    setQuizFinished(false);
  };

  const results = calculateQuizScore(userAnswers, correctMap);

  return (
    <div className="space-y-10 pb-16">
      {/* Header */}
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
          <HelpCircle className="w-4 h-4 text-teal-600" />
          <span>{lang === 'vi' ? 'Đánh Giá Năng Lực' : 'Formative Assessment'}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-1 font-display">
          {lang === 'vi' ? 'Thử Thách Kiến Thức Điện Hóa Học' : 'Electrochemistry & Battery Quiz'}
        </h1>
        <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
          {lang === 'vi'
            ? 'Củng cố hiểu biết với 8 câu hỏi kiểm tra chuyên sâu từ nguyên lý Anode/Cathode, phương trình Nernst, đến công nghệ pin xe điện hiện đại.'
            : 'Validate your understanding with 8 questions covering redox reactions, Nernst concentration effects, Faraday laws, and modern EV cell architecture.'}
        </p>
      </div>

      {quizFinished ? (
        /* Results Screen */
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm max-w-2xl mx-auto text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center mx-auto text-teal-700">
            <Award className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-slate-900">
              {lang === 'vi' ? 'Hoàn Thành Bài Kiểm Tra!' : 'Quiz Completed!'}
            </h2>
            <p className="text-sm text-slate-600">
              {lang === 'vi'
                ? `Bạn đã trả lời đúng ${results.score} trên tổng số ${results.total} câu hỏi.`
                : `You scored ${results.score} out of ${results.total} questions.`}
            </p>
          </div>

          {/* Score Badge */}
          <div className="p-6 rounded-2xl bg-slate-950 text-white max-w-xs mx-auto border border-teal-900/60">
            <span className="text-xs text-slate-400 block uppercase tracking-wider">
              {lang === 'vi' ? 'Điểm Số Đạt Được' : 'Final Score'}
            </span>
            <div className="text-4xl font-extrabold text-emerald-400 font-mono mt-1 tabular-nums">
              {results.percentage}%
            </div>
            <span className="text-xs text-teal-300 mt-1 block">
              {results.isPassed
                ? (lang === 'vi' ? 'Xuất sắc! Đạt chuẩn chuyên gia pin' : 'Passed! Solid electrochemical mastery')
                : (lang === 'vi' ? 'Cần ôn tập thêm một số khái niệm' : 'Review the lab & glossary modules')}
            </span>
          </div>

          <div className="flex justify-center gap-3 pt-4">
            <button
              onClick={handleRestart}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md cursor-pointer active:scale-95 transition-all duration-200"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{lang === 'vi' ? 'Làm Lại Bài Kiểm Tra' : 'Retake Quiz'}</span>
            </button>
          </div>
        </div>
      ) : (
        /* Question Card */
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6 max-w-3xl">
          {/* Progress Header */}
          <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-100 pb-4">
            <span className="font-semibold text-teal-800">
              {lang === 'vi' ? `Câu hỏi ${currentIdx + 1} / ${totalQuestions}` : `Question ${currentIdx + 1} of ${totalQuestions}`}
            </span>
            <span className="capitalize font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
              {currentQ.difficulty}
            </span>
          </div>

          {/* Question Text */}
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            {lang === 'vi' ? currentQ.questionVi : currentQ.questionEn}
          </h2>

          {/* Options */}
          <div className="space-y-2.5">
            {(lang === 'vi' ? currentQ.optionsVi : currentQ.optionsEn).map((opt, optIdx) => {
              const isSelected = userAnswers[currentQ.id] === optIdx;
              const isAnswered = userAnswers[currentQ.id] !== undefined;
              const isCorrect = optIdx === currentQ.correctIndex;

              let btnStyle = 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800 cursor-pointer active:scale-98';

              if (isAnswered) {
                if (isCorrect) {
                  btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-500 font-bold';
                } else if (isSelected && !isCorrect) {
                  btnStyle = 'bg-red-50 border-red-400 text-red-950 ring-1 ring-red-400';
                } else {
                  btnStyle = 'bg-slate-50 border-slate-200 opacity-50 text-slate-600';
                }
              }

              return (
                <button
                  key={optIdx}
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`w-full p-4 rounded-xl border text-left text-xs sm:text-sm transition-all duration-200 flex items-start justify-between gap-3 ${btnStyle}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-slate-200/80 text-slate-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span className="leading-relaxed">{opt}</span>
                  </div>

                  {isAnswered && (
                    <span className="shrink-0 mt-0.5">
                      {isCorrect ? (
                        <CheckCircle className="w-5 h-5 text-emerald-600" />
                      ) : isSelected ? (
                        <XCircle className="w-5 h-5 text-red-500" />
                      ) : null}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Explanation Box */}
          {showExplanation && (
            <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-xs sm:text-sm text-teal-950 space-y-1.5 animate-in fade-in duration-200">
              <div className="flex items-center gap-1.5 font-bold text-teal-800">
                <BookOpen className="w-4 h-4" />
                <span>{lang === 'vi' ? 'Giải thích khoa học chi tiết:' : 'Scientific Explanation:'}</span>
              </div>
              <p className="leading-relaxed">
                {lang === 'vi' ? currentQ.explanationVi : currentQ.explanationEn}
              </p>
            </div>
          )}

          {/* Next Button */}
          {userAnswers[currentQ.id] !== undefined && (
            <div className="flex justify-end pt-2">
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md cursor-pointer active:scale-95 transition-all duration-200"
              >
                <span>
                  {currentIdx === totalQuestions - 1
                    ? (lang === 'vi' ? 'Xem Kết Quả Tổng Kết' : 'View Final Results')
                    : (lang === 'vi' ? 'Câu Hỏi Tiếp Theo' : 'Next Question')}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
