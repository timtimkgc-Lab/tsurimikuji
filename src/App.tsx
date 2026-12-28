import { useCallback, useRef, useState } from 'react';
import { QuestionFlow } from './components/QuestionFlow';
import { ResultView } from './components/ResultView';
import { RevealAnimation } from './components/RevealAnimation';
import { TopScreen } from './components/TopScreen';
import { QUESTIONS } from './data/omikujiData';
import { drawOmikuji } from './engine/omikujiEngine';
import { AnswersMap, OmikujiResult, QuestionId } from './types/omikuji';

type ScreenState = 'top' | 'questions' | 'reveal' | 'result';

export default function App() {
  const [screen, setScreen] = useState<ScreenState>('top');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<AnswersMap>>({});
  const [result, setResult] = useState<OmikujiResult | null>(null);
  const advanceTimerRef = useRef<number | null>(null);

  const clearAdvanceTimer = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  };

  const handleStart = useCallback(() => {
    clearAdvanceTimer();
    setAnswers({});
    setQuestionIndex(0);
    setResult(null);
    setScreen('questions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoTop = useCallback(() => {
    clearAdvanceTimer();
    setScreen('top');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectOption = useCallback(
    (questionId: QuestionId, optionId: string) => {
      clearAdvanceTimer();
      const nextAnswers: Partial<AnswersMap> = {
        ...answers,
        [questionId]: optionId,
      };
      setAnswers(nextAnswers);

      advanceTimerRef.current = window.setTimeout(() => {
        if (questionIndex < QUESTIONS.length - 1) {
          setQuestionIndex((prev) => prev + 1);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const completeAnswers = nextAnswers as AnswersMap;
          const drawn = drawOmikuji(completeAnswers);
          setResult(drawn);
          setScreen('reveal');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 160);
    },
    [answers, questionIndex]
  );

  const handleBackQuestion = useCallback(() => {
    clearAdvanceTimer();
    if (questionIndex === 0) {
      setScreen('top');
    } else {
      setQuestionIndex((prev) => prev - 1);
    }
  }, [questionIndex]);

  const handleRevealComplete = useCallback(() => {
    setScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRedrawSameAnswers = useCallback(() => {
    if (!result) return;
    const redrawn = drawOmikuji(result.answers);
    setResult(redrawn);
    setScreen('reveal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [result]);

  return (
    <div className="min-h-screen bg-shrine-night text-[#faf4e6] flex flex-col">
      {/* Compact single-row shrine header */}
      <header className="w-full border-b border-[#d4a53e]/20 bg-[#0b1b25]/85 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleGoTop}
            className="font-omikuji text-base sm:text-lg font-extrabold tracking-[0.08em] text-[#faf4e6] hover:text-[#f0cd70] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            2027年 釣運おみくじ
          </button>

          {screen !== 'top' && (
            <button
              type="button"
              onClick={handleGoTop}
              className="min-h-[40px] px-3 text-xs sm:text-sm font-medium text-[#cbd7df] hover:text-[#faf4e6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              トップへ
            </button>
          )}
        </div>
      </header>

      {/* Main dynamic screen area */}
      <main className="flex-1 w-full">
        {screen === 'top' && <TopScreen onStart={handleStart} />}

        {screen === 'questions' && (
          <QuestionFlow
            currentIndex={questionIndex}
            answers={answers}
            onSelect={handleSelectOption}
            onBack={handleBackQuestion}
          />
        )}

        {screen === 'reveal' && (
          <RevealAnimation onComplete={handleRevealComplete} />
        )}

        {screen === 'result' && result && (
          <ResultView
            result={result}
            onRedrawSameAnswers={handleRedrawSameAnswers}
            onRestartQuestions={handleStart}
          />
        )}
      </main>

      {/* Quiet minimal footer */}
      <footer className="w-full border-t border-[#d4a53e]/15 py-5 px-4 text-center text-xs text-[#8ea2b0]">
        2027年 釣運おみくじ · 外部通信・個人情報保存なしでお楽しみいただけます
      </footer>
    </div>
  );
}
