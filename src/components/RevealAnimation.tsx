import { useEffect, useState } from 'react';
import { OmikujiBoxSvg } from './ShrineDecor';

interface RevealAnimationProps {
  onComplete: () => void;
}

export function RevealAnimation({ onComplete }: RevealAnimationProps) {
  const [phase, setPhase] = useState<'shake' | 'flip'>('shake');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const quickTimer = window.setTimeout(onComplete, 180);
      return () => window.clearTimeout(quickTimer);
    }

    const flipTimer = window.setTimeout(() => setPhase('flip'), 850);
    const doneTimer = window.setTimeout(onComplete, 1550);

    return () => {
      window.clearTimeout(flipTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <section
      className="min-h-[72vh] flex flex-col items-center justify-center px-5 py-12 text-center"
      aria-live="polite"
    >
      <div className="w-full max-w-md flex flex-col items-center">
        {phase === 'shake' ? (
          <div className="flex flex-col items-center">
            <div className="animate-omikuji-shake">
              <OmikujiBoxSvg className="w-36 h-44 drop-shadow-[0_14px_26px_rgba(0,0,0,0.45)]" />
            </div>
            <p className="font-omikuji mt-6 text-xl sm:text-2xl font-bold tracking-wider text-[#faf4e6]">
              おみくじ箱を振っています…
            </p>
            <p className="mt-2 text-sm text-[#c7d3db]">
              2026年の釣行記憶から、新年の釣運を読み解き中
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="animate-sticker-flip w-44 h-44 rounded-2xl border-4 border-[#e5ba4c] bg-gradient-to-br from-[#c8372d] via-[#9e251e] to-[#631410] shadow-[0_18px_40px_rgba(229,186,76,0.35)] flex flex-col items-center justify-center p-4">
              <div className="w-full h-full rounded-lg border border-[#f5d67b]/60 flex flex-col items-center justify-center">
                <span className="font-omikuji text-3xl font-extrabold tracking-[0.2em] pl-[0.2em] text-[#fce395]">
                  釣運
                </span>
                <span className="mt-1.5 text-xs tracking-[0.24em] text-[#faf4e6]/85">
                  二〇二七
                </span>
              </div>
            </div>
            <p className="font-omikuji mt-6 text-xl sm:text-2xl font-bold tracking-wider text-[#f5d57a]">
              運気アップシール出現！
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={onComplete}
          className="mt-10 min-h-[44px] px-6 py-2.5 text-sm font-medium text-[#d8e1e8] border border-[#d8e1e8]/30 rounded-lg hover:bg-white/10 active:scale-[0.98] transition-all cursor-pointer"
        >
          演出をスキップ
        </button>
      </div>
    </section>
  );
}
