import { ArrowLeft, Check, ChevronRight } from 'lucide-react';
import { QUESTIONS } from '../data/omikujiData';
import { AnswersMap, QuestionId } from '../types/omikuji';

interface QuestionFlowProps {
  currentIndex: number;
  answers: Partial<AnswersMap>;
  onSelect: (questionId: QuestionId, optionId: string) => void;
  onBack: () => void;
}

export function QuestionFlow({
  currentIndex,
  answers,
  onSelect,
  onBack,
}: QuestionFlowProps) {
  const question = QUESTIONS[currentIndex];
  const selectedId = answers[question.id];
  const progressPercent = ((currentIndex + 1) / QUESTIONS.length) * 100;

  return (
    <section className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {/* Progress & back control */}
      <div className="flex items-center justify-between gap-4 mb-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-3 -ml-2 text-sm font-medium text-[#d5e0e8] hover:text-[#faf4e6] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span className="whitespace-nowrap">
            {currentIndex === 0 ? 'トップへ戻る' : '前の質問へ'}
          </span>
        </button>

        <div className="text-xs sm:text-sm font-medium text-[#e7c469] tabular-nums whitespace-nowrap">
          第 {question.stepNumber} 問 / 全 {QUESTIONS.length} 問
        </div>
      </div>

      {/* Slim traditional vermilion-gold progress bar */}
      <div
        className="w-full h-1.5 bg-[#1b3648] rounded-full overflow-hidden mb-7"
        role="progressbar"
        aria-valuenow={question.stepNumber}
        aria-valuemin={1}
        aria-valuemax={QUESTIONS.length}
      >
        <div
          className="h-full bg-gradient-to-r from-[#c8372d] to-[#e5ba4c] transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Main washi question card */}
      <div className="washi-paper omikuji-frame rounded-2xl p-6 sm:p-8 text-[#1d1b18]">
        <p className="text-xs font-medium tracking-[0.2em] text-[#9b3428]">
          二〇二六年 釣行振り返り
        </p>
        <h2 className="font-omikuji mt-2 text-2xl sm:text-[1.75rem] font-extrabold leading-snug text-[#1b1916] [text-wrap:balance]">
          {question.title}
        </h2>
        <p className="mt-1.5 text-sm text-[#5c5346]">{question.subtitle}</p>

        <div className="mt-6 space-y-3" role="radiogroup" aria-label={question.title}>
          {question.options.map((option) => {
            const isSelected = selectedId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelect(question.id, option.id)}
                className={`group w-full min-h-[64px] text-left rounded-xl px-4 sm:px-5 py-3.5 border transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8372d] ${
                  isSelected
                    ? 'bg-[#c8372d] text-[#faf4e6] border-[#a1261e] shadow-md'
                    : 'bg-[#fffdf8] text-[#1e1b18] border-[#dfd2b8] hover:border-[#c8372d] hover:bg-[#fffaf0]'
                }`}
              >
                <div className="min-w-0">
                  <div className="font-semibold text-[15px] sm:text-base leading-snug">
                    {option.label}
                  </div>
                  <div
                    className={`mt-0.5 text-xs sm:text-[13px] leading-relaxed ${
                      isSelected ? 'text-[#f8ded8]' : 'text-[#6a6052]'
                    }`}
                  >
                    {option.sublabel}
                  </div>
                </div>
                <span
                  className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                    isSelected
                      ? 'bg-[#faf4e6] text-[#c8372d]'
                      : 'bg-[#f2e8d4] text-[#8a7657] group-hover:bg-[#f7ded8] group-hover:text-[#c8372d]'
                  }`}
                  aria-hidden="true"
                >
                  {isSelected ? (
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-[#9eb1be]">
        選ぶと自動で次の質問へ進みます · 個人情報や釣り場の位置情報は一切保存されません
      </p>
    </section>
  );
}
