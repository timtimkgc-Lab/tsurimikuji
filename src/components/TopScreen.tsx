import { ArrowRight } from 'lucide-react';
import { LURES } from '../data/omikujiData';
import { LureStickerCard } from './LureStickerCard';
import { ToriiGateSvg } from './ShrineDecor';

interface TopScreenProps {
  onStart: () => void;
}

export function TopScreen({ onStart }: TopScreenProps) {
  // Featured showcase sticker on the top screen (first lure)
  const showcaseLure = LURES[1]; // ビッグベイト

  return (
    <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-6 sm:pt-12 pb-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Main shrine invitation column */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          <ToriiGateSvg className="w-36 h-28 sm:w-44 sm:h-36 mb-3" />

          <p className="text-xs sm:text-sm font-medium tracking-[0.24em] text-[#e7c469]">
            二〇二六年を振り返り、新年の水辺を占う
          </p>

          <h1 className="font-omikuji mt-2.5 text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[0.06em] leading-[1.16] text-[#faf4e6] [text-wrap:balance]">
            2027年 釣運おみくじ
          </h1>

          <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#d2dde4]">
            2026年の釣行回数や印象に残った出来事を5問選ぶだけ。あなたの2027年「総合釣運」「キャッチ称号」と、キラキラ光る縁起物コレクションシール風の「運気アップルアー」を授けます。
          </p>

          {/* Clean unboxed metadata strip */}
          <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-x-2.5 gap-y-1 text-xs sm:text-[13px] text-[#c4d3dc]">
            <span>かんたん5問</span>
            <span aria-hidden="true" className="text-[#d4a53e]">·</span>
            <span>ログイン不要</span>
            <span aria-hidden="true" className="text-[#d4a53e]">·</span>
            <span>全15種のルアーシール</span>
            <span aria-hidden="true" className="text-[#d4a53e]">·</span>
            <span>PNG保存＆Xシェア対応</span>
          </div>

          {/* Single dominant CTA */}
          <div className="mt-8 w-full sm:w-auto">
            <button
              type="button"
              onClick={onStart}
              className="w-full sm:w-auto min-h-[56px] px-8 py-3.5 rounded-xl bg-[#c8372d] hover:bg-[#b32e25] active:scale-[0.98] text-[#faf5e8] border border-[#e7bd54]/75 font-bold text-base sm:text-lg shadow-[0_12px_28px_rgba(200,55,45,0.38)] transition-all inline-flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#e7bd54]"
            >
              <span>今年の釣りを振り返って引く</span>
              <ArrowRight className="w-5 h-5 shrink-0" />
            </button>
          </div>
        </div>

        {/* Right / Secondary visual column: Retro Omikuji & Sticker preview card */}
        <div className="lg:col-span-5">
          <div className="washi-paper omikuji-frame rounded-2xl p-6 text-[#1d1b18] max-w-sm mx-auto">
            <div className="text-center mb-4">
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#9b3428]">
                授与される縁起物シール（一例）
              </p>
              <p className="font-omikuji mt-1 text-lg font-extrabold text-[#1e1b18]">
                超大吉 · 大吉 · 中吉 · 小吉 · 吉 · 伸びしろ大吉
              </p>
            </div>

            <LureStickerCard
              lure={showcaseLure}
              holoStyle="rainbow"
              interactive
            />

            <p className="mt-4 text-xs leading-relaxed text-[#5c5244] text-center">
              運勢ランクごとにシールのホログラム光沢と紙吹雪が変化します。結果は縦長カード画像として保存できます。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
