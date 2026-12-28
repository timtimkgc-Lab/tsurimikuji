import { useCallback, useMemo, useState } from 'react';
import {
  Download,
  RefreshCw,
  RotateCcw,
  Share2,
  X as CloseIcon,
} from 'lucide-react';
import { OmikujiResult } from '../types/omikuji';
import { renderResultCardToPng } from '../utils/renderResultCard';
import { LureStickerCard } from './LureStickerCard';
import { ConfettiBurst, FortuneRankHeader } from './ShrineDecor';

interface ResultViewProps {
  result: OmikujiResult;
  onRedrawSameAnswers: () => void;
  onRestartQuestions: () => void;
}

export function ResultView({
  result,
  onRedrawSameAnswers,
  onRestartQuestions,
}: ResultViewProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [previewPngUrl, setPreviewPngUrl] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  const shareUrl = useMemo(() => {
    const sharePageUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}`
        : '';
    const postLines = [
      `【2027年 釣運おみくじ】`,
      `総合釣運：${result.rank.label}`,
      `2027年称号：「${result.catchTitle}」`,
      `運気アップルアー：${result.lure.name}`,
      `開運アクション：${result.luckyAction}`,
      '',
      'あなたも釣運おみくじを引く▼',
      '#2027年釣運おみくじ #釣りおみくじ',
    ].join('\n');

    return `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      postLines
    )}&url=${encodeURIComponent(sharePageUrl)}`;
  }, [result]);

  const handleExportPng = useCallback(async () => {
    setIsExporting(true);
    setExportError(null);
    try {
      const dataUrl = await renderResultCardToPng(result);
      setPreviewPngUrl(dataUrl);

      // Trigger direct PNG download where supported
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `2027-tsuriun-omikuji-${result.lure.id}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setExportError('画像の生成に失敗しました。もう一度お試しください。');
    } finally {
      setIsExporting(false);
    }
  }, [result]);

  return (
    <div className="relative">
      <ConfettiBurst rank={result.rank} />

      <section className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-5 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left / Primary column: Omikuji Slip + Fortune Rank Header + Holographic Sticker */}
          <div className="lg:col-span-6 washi-paper omikuji-frame rounded-2xl p-6 sm:p-8 text-[#1d1b18]">
            {/* Fortune Rank ABOVE the sticker so artwork is never hidden */}
            <FortuneRankHeader rank={result.rank} />

            {/* 2027 Catch Title */}
            <div className="mt-5 text-center">
              <p className="text-xs font-medium tracking-[0.18em] text-[#7a6342]">
                2027年キャッチ称号
              </p>
              <h2 className="font-omikuji mt-1.5 text-xl sm:text-2xl font-extrabold leading-snug text-[#1b1916] [text-wrap:balance]">
                「{result.catchTitle}」
              </h2>
            </div>

            {/* Square 1:1 Bikkuriman-style Lure Sticker with interactive holographic overlay */}
            <div className="mt-6">
              <LureStickerCard
                lure={result.lure}
                holoStyle={result.rank.holoStyle}
                interactive
              />
              <p className="mt-2.5 text-center text-xs text-[#73644e]">
                シールを傾けたりタップするとホログラムが光ります
              </p>
            </div>

            {/* Concise lure commentary focusing on fortune trait & best scene */}
            <div className="mt-5 pt-5 border-t border-[#d8c7a3]/75 text-left">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <span className="text-xs font-bold tracking-wider text-[#a02c22]">
                  運気アップルアーの導き
                </span>
                <span className="text-xs font-medium text-[#6f5a38]">
                  {result.lure.luckTrait}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#2e2922]">
                {result.lure.blessing}
              </p>
              <p className="mt-2.5 text-xs text-[#665845]">
                相性のよい場面：{result.lure.bestScene}
              </p>
            </div>
          </div>

          {/* Right / Detail column: Oracle + 5 Category Ratings + Lucky Action + Save & Share */}
          <div className="lg:col-span-6 space-y-6">
            {/* Overall oracle + 5 category ratings */}
            <div className="washi-paper omikuji-frame rounded-2xl p-6 sm:p-7 text-[#1d1b18]">
              <p className="text-xs font-bold tracking-[0.2em] text-[#a02c22]">
                二〇二七年の御託宣
              </p>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#26221c]">
                {result.overallOracle}
              </p>

              {/* 5 Fortune Categories */}
              <div className="mt-6 pt-5 border-t border-[#d8c7a3]/80">
                <h3 className="font-omikuji text-base font-bold text-[#1d1a16] mb-3.5">
                  項目別の釣運
                </h3>
                <ul className="divide-y divide-[#e3d5b7]">
                  {result.categories.map((cat) => (
                    <li key={cat.id} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-omikuji text-[15px] font-bold text-[#1e1b18]">
                          {cat.label}
                        </span>
                        <span
                          className="text-base tracking-wider tabular-nums"
                          aria-label={`${cat.label} 5点満点中${cat.stars}点`}
                        >
                          <span className="text-[#c88b1e]">
                            {'★'.repeat(cat.stars)}
                          </span>
                          <span className="text-[#cfc3aa]">
                            {'☆'.repeat(5 - cat.stars)}
                          </span>
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#4f463a]">
                        {cat.comment}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Lucky Color & Action */}
              <div className="mt-6 pt-5 border-t border-[#d8c7a3]/80 space-y-4">
                <div className="flex items-start gap-3">
                  <span
                    className="mt-0.5 shrink-0 w-7 h-7 rounded-full border border-[#5e4d36]/40 shadow-inner"
                    style={{
                      background: result.luckyColor.accentHex
                        ? `linear-gradient(135deg, ${result.luckyColor.hex} 52%, ${result.luckyColor.accentHex} 52%)`
                        : result.luckyColor.hex,
                    }}
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-bold tracking-wider text-[#9a2e24]">
                      ラッキーカラー
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[#1f1c18]">
                      {result.luckyColor.name}
                    </div>
                    <p className="text-xs text-[#5d5243] mt-0.5">
                      {result.luckyColor.reason}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#e7dac0]">
                  <div className="text-xs font-bold tracking-wider text-[#9a2e24]">
                    運気を上げる一言アクション
                  </div>
                  <p className="mt-1 text-sm font-semibold leading-relaxed text-[#1f1c18]">
                    {result.luckyAction}
                  </p>
                </div>
              </div>
            </div>

            {/* Action buttons: PNG Export, X Share, Redraw */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleExportPng}
                disabled={isExporting}
                className="w-full min-h-[52px] px-5 py-3 rounded-xl bg-[#c8372d] hover:bg-[#b12e25] active:scale-[0.99] text-[#faf5e8] font-bold text-sm sm:text-base shadow-[0_8px_20px_rgba(200,55,45,0.34)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-65 whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>
                  {isExporting ? 'カード画像を生成中…' : '結果カードをPNG保存・プレビュー'}
                </span>
              </button>

              {exportError && (
                <p className="text-xs text-[#f6b1a9] text-center">{exportError}</p>
              )}

              <a
                href={shareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[52px] px-5 py-3 rounded-xl bg-[#111519] hover:bg-[#1c2329] active:scale-[0.99] text-[#f5f3ee] border border-[#e2b23c]/45 font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Share2 className="w-4 h-4 shrink-0 text-[#e9c45a]" />
                <span>2027年の釣運をポスト</span>
              </a>
              <p className="text-center text-xs text-[#9fb2bf]">
                「あなたも釣運おみくじを引く」のリンク付きでX投稿画面が開きます
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={onRedrawSameAnswers}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#183344] hover:bg-[#1f4055] active:scale-[0.99] text-[#faf4e6] border border-[#d4a53e]/40 font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <RefreshCw className="w-4 h-4 shrink-0 text-[#e5ba4c]" />
                  <span>引き直す</span>
                </button>

                <button
                  type="button"
                  onClick={onRestartQuestions}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-transparent hover:bg-white/10 active:scale-[0.99] text-[#d3dfe7] border border-[#d3dfe7]/25 font-medium text-sm transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4 shrink-0" />
                  <span>質問からやり直す</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Smartphone-friendly long-press save preview modal */}
      {previewPngUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="結果カードの保存プレビュー"
          onClick={() => setPreviewPngUrl(null)}
        >
          <div
            className="w-full max-w-md max-h-[90vh] flex flex-col bg-[#102431] border border-[#d4a53e]/50 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
              <h3 className="font-omikuji text-base font-bold text-[#faf4e6]">
                保存用おみくじカード
              </h3>
              <button
                type="button"
                onClick={() => setPreviewPngUrl(null)}
                className="min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center text-[#c7d4dd] hover:bg-white/10 cursor-pointer"
                aria-label="プレビューを閉じる"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto flex-1 flex flex-col items-center">
              <p className="text-xs leading-relaxed text-[#e6d5a9] text-center mb-3">
                自動ダウンロードされないスマホ環境では、下の画像を長押しして「写真に保存」できます。
              </p>
              <img
                src={previewPngUrl}
                alt="2027年 釣運おみくじ 結果カードPNG"
                className="w-full max-w-[320px] h-auto rounded-xl shadow-lg border border-[#d4a53e]/40"
              />
            </div>

            <div className="p-4 border-t border-white/10 flex gap-3">
              <a
                href={previewPngUrl}
                download={`2027-tsuriun-omikuji-${result.lure.id}.png`}
                className="flex-1 min-h-[46px] rounded-xl bg-[#c8372d] hover:bg-[#b12e25] text-[#faf4e6] font-bold text-sm flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>もう一度ダウンロード</span>
              </a>
              <button
                type="button"
                onClick={() => setPreviewPngUrl(null)}
                className="min-h-[46px] px-4 rounded-xl border border-white/20 text-[#dce5ec] hover:bg-white/10 text-sm font-medium cursor-pointer whitespace-nowrap"
              >
                閉じる
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
