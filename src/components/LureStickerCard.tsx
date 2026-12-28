import { useCallback, useEffect, useRef, useState } from 'react';
import { HoloStyle, LureShapeType, LureSpec } from '../types/omikuji';

interface LureStickerCardProps {
  lure: LureSpec;
  holoStyle: HoloStyle;
  interactive?: boolean;
  onImageError?: (filename: string) => void;
}

function LureFallbackSilhouette({ shape }: { shape: LureShapeType }) {
  switch (shape) {
    case 'alabama':
      return (
        <g stroke="#fff8e0" strokeWidth="3.5" fill="none" strokeLinecap="round">
          <path d="M46 100 L90 100" />
          <path d="M90 100 L146 66" />
          <path d="M90 100 L152 84" />
          <path d="M90 100 L156 100" />
          <path d="M90 100 L152 116" />
          <path d="M90 100 L146 134" />
          {[66, 84, 100, 116, 134].map((cy, i) => (
            <ellipse
              key={cy}
              cx={i === 2 ? 164 : i === 1 || i === 3 ? 160 : 154}
              cy={cy}
              rx="13"
              ry="5.5"
              fill="#f8d86b"
              stroke="#783018"
              strokeWidth="2"
            />
          ))}
        </g>
      );
    case 'bigbait':
      return (
        <g>
          <path
            d="M42 100 C62 72, 118 72, 146 92 L176 78 L168 100 L176 122 L146 108 C118 128, 62 128, 42 100 Z"
            fill="#f5d77f"
            stroke="#592313"
            strokeWidth="3.5"
          />
          <line x1="94" y1="78" x2="94" y2="122" stroke="#592313" strokeWidth="3" />
          <line x1="126" y1="84" x2="126" y2="116" stroke="#592313" strokeWidth="3" />
          <circle cx="62" cy="95" r="5" fill="#c8372d" />
        </g>
      );
    case 'crank':
      return (
        <g>
          <path d="M44 106 L28 122 L42 126 L56 112 Z" fill="#fff4d2" opacity="0.85" />
          <ellipse cx="104" cy="98" rx="50" ry="28" fill="#f3b642" stroke="#5c2112" strokeWidth="3.5" />
          <path d="M74 74 Q104 90 138 82" stroke="#c8372d" strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="72" cy="92" r="5.5" fill="#1e1b18" />
          <circle cx="71" cy="91" r="2" fill="#ffffff" />
        </g>
      );
    case 'spinnerbait':
      return (
        <g>
          <path d="M62 118 L48 84 L126 62" stroke="#fff2c2" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="144" cy="60" rx="18" ry="8" transform="rotate(-12 144 60)" fill="#f7da6c" stroke="#754714" strokeWidth="2.5" />
          <ellipse cx="116" cy="72" rx="12" ry="6" transform="rotate(-18 116 72)" fill="#fff2c2" stroke="#754714" strokeWidth="2" />
          <circle cx="74" cy="120" r="13" fill="#c8372d" stroke="#571912" strokeWidth="3" />
          <path d="M84 114 L144 106 M86 120 L148 120 M84 126 L142 134" stroke="#f5d565" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      );
    case 'popper':
    case 'pencil':
      return (
        <g>
          <path
            d="M46 92 C66 78, 134 80, 166 98 C134 118, 66 120, 46 108 Z"
            fill="#f7d265"
            stroke="#592214"
            strokeWidth="3.5"
          />
          {shape === 'popper' && (
            <path d="M46 90 Q54 100 46 110" stroke="#c8372d" strokeWidth="5" fill="none" />
          )}
          <circle cx="68" cy="96" r="5" fill="#c8372d" />
          <path d="M34 126 Q70 118 106 126 T174 126" stroke="#fff6db" strokeWidth="2.5" fill="none" opacity="0.7" />
        </g>
      );
    case 'fuzzy':
      return (
        <g>
          <circle cx="104" cy="100" r="24" fill="#d96b43" stroke="#542112" strokeWidth="3.5" />
          {Array.from({ length: 12 }, (_, idx) => {
            const angle = (idx * Math.PI * 2) / 12;
            const x1 = 104 + Math.cos(angle) * 20;
            const y1 = 100 + Math.sin(angle) * 20;
            const x2 = 104 + Math.cos(angle) * 44;
            const y2 = 100 + Math.sin(angle) * 44;
            return (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#f5d56c"
                strokeWidth="4"
                strokeLinecap="round"
              />
            );
          })}
        </g>
      );
    case 'rubberjig':
      return (
        <g>
          <ellipse cx="76" cy="98" rx="18" ry="15" fill="#4f291c" stroke="#f5d56c" strokeWidth="2.5" />
          <path
            d="M88 86 L154 70 M90 94 L162 88 M92 100 L164 104 M90 106 L160 120 M88 112 L148 132"
            stroke="#d4893b"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="72" cy="94" r="3.5" fill="#f7da6c" />
        </g>
      );
    case 'neko':
    case 'stickbait':
    case 'downshot':
    case 'texas':
    case 'midstroll':
      return (
        <g>
          <path
            d="M42 108 C72 86, 114 114, 166 90"
            stroke="#f4d062"
            strokeWidth="14"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M42 108 C72 86, 114 114, 166 90"
            stroke="#6e2e16"
            strokeWidth="3"
            strokeDasharray="6 6"
            strokeLinecap="round"
            fill="none"
          />
          {shape === 'downshot' && (
            <g>
              <line x1="96" y1="98" x2="96" y2="134" stroke="#fff4d6" strokeWidth="2" />
              <circle cx="96" cy="138" r="7" fill="#c8372d" stroke="#fff4d6" strokeWidth="2" />
            </g>
          )}
          {shape === 'texas' && (
            <polygon points="48,108 66,98 66,118" fill="#c8372d" stroke="#fff4d6" strokeWidth="2" />
          )}
        </g>
      );
    case 'jerkbait':
    case 'vibration':
    default:
      return (
        <g>
          <path
            d="M38 100 C66 76, 132 78, 170 98 C134 120, 68 122, 38 100 Z"
            fill="#f2cc63"
            stroke="#592214"
            strokeWidth="3.5"
          />
          <path d="M68 88 L138 92" stroke="#c8372d" strokeWidth="4" strokeLinecap="round" />
          <circle cx="62" cy="96" r="5" fill="#1e1b18" />
          <circle cx="61" cy="95" r="1.8" fill="#fff" />
        </g>
      );
  }
}

export function LureStickerCard({
  lure,
  holoStyle,
  interactive = true,
  onImageError,
}: LureStickerCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  // Reset error state whenever lure changes
  useEffect(() => {
    setImgFailed(false);
  }, [lure.file]);

  const setTiltVars = useCallback((nx: number, ny: number) => {
    const el = cardRef.current;
    if (!el) return;
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));

    el.style.setProperty('--tilt-x', `${(-clampedY * 7).toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${(clampedX * 8).toFixed(2)}deg`);
    el.style.setProperty('--holo-x', `${(50 + clampedX * 36).toFixed(1)}%`);
    el.style.setProperty('--holo-y', `${(50 + clampedY * 36).toFixed(1)}%`);
    el.style.setProperty('--holo-angle', `${(clampedX * 32 + clampedY * 18).toFixed(1)}deg`);
    el.style.setProperty('--holo-bg-x', `${(clampedX * 14).toFixed(1)}px`);
    el.style.setProperty('--holo-bg-y', `${(clampedY * 14).toFixed(1)}px`);
  }, []);

  const resetTilt = useCallback(() => {
    setTiltVars(0, 0);
  }, [setTiltVars]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!interactive) return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      setTiltVars(nx, ny);
    },
    [interactive, setTiltVars]
  );

  // Gentle tap nudge for mobile users
  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!interactive) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      setTiltVars(nx * 0.9, ny * 0.9);
      window.setTimeout(() => resetTilt(), 450);
    },
    [interactive, resetTilt, setTiltVars]
  );

  // Passive device orientation support (tilting smartphone)
  useEffect(() => {
    if (!interactive || typeof window === 'undefined') return;
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma == null || event.beta == null) return;
      const nx = Math.max(-1, Math.min(1, event.gamma / 30));
      const ny = Math.max(-1, Math.min(1, (event.beta - 45) / 30));
      setTiltVars(nx, ny);
    };

    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, [interactive, setTiltVars]);

  const holoClass =
    holoStyle === 'rainbow'
      ? 'holo-rainbow'
      : holoStyle === 'gold'
        ? 'holo-gold'
        : holoStyle === 'warm'
          ? 'holo-warm'
          : 'holo-silver';

  return (
    <div className="sticker-stage w-full max-w-[320px] sm:max-w-[340px] mx-auto select-none">
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        onClick={handleClick}
        className="sticker-tilt relative aspect-square w-full rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(8,18,26,0.38)] ring-2 ring-[#d9aa3c]/85 bg-[#1b2e3c] cursor-pointer"
        aria-label={`運気アップルアーシール: ${lure.name}`}
      >
        {!imgFailed ? (
          <img
            src={`/images/lures/${lure.file}`}
            alt={`運気アップルアー「${lure.name}」のコレクションシール`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover block"
            onError={() => {
              setImgFailed(true);
              onImageError?.(lure.file);
            }}
          />
        ) : (
          /* Bikkuriman-style gold-framed fallback sticker card when jpeg is not yet placed */
          <div
            className="relative w-full h-full flex flex-col justify-between p-2.5"
            style={{
              background: 'linear-gradient(135deg, #f3d26b 0%, #c89128 38%, #fae397 65%, #a8721b 100%)',
            }}
          >
            <div
              className="relative w-full h-full rounded-xl overflow-hidden flex flex-col items-center justify-between border-2 border-[#7b4f12]"
              style={{
                background: `linear-gradient(160deg, ${lure.bgGradient[0]} 0%, ${lure.bgGradient[1]} 100%)`,
              }}
            >
              {/* Sunburst rays SVG */}
              <svg
                viewBox="0 0 220 220"
                className="absolute inset-0 w-full h-full opacity-25"
                aria-hidden="true"
              >
                <g transform="translate(110,98)" fill="#fff4c4">
                  {Array.from({ length: 12 }, (_, idx) => (
                    <polygon
                      key={idx}
                      points="0,0 -10,-140 10,-140"
                      transform={`rotate(${idx * 30})`}
                    />
                  ))}
                </g>
              </svg>

              {/* Top quiet fallback marker */}
              <div className="relative z-10 w-full flex items-center justify-between px-3 pt-2.5 text-[10px] font-medium tracking-wider text-[#fff5d6]/85">
                <span>釣運シール</span>
                <span>仮表示</span>
              </div>

              {/* Center lure emblem */}
              <svg
                viewBox="0 0 208 180"
                className="relative z-10 w-4/5 h-auto drop-shadow-[0_6px_12px_rgba(0,0,0,0.4)]"
                aria-hidden="true"
              >
                <LureFallbackSilhouette shape={lure.shape} />
              </svg>

              {/* Classic red bottom ribbon with katakana lure name */}
              <div className="relative z-10 w-full px-2.5 pb-3">
                <div className="w-full py-2 px-3 bg-[#c82d26] border-2 border-[#f4cf63] shadow-md text-center rounded-sm">
                  <span className="font-omikuji block text-base sm:text-lg font-extrabold tracking-wider text-[#fffdf5] leading-tight">
                    {lure.name}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Rank-specific holographic foil overlays */}
        <div className={`holo-overlay ${holoClass}`} aria-hidden="true" />
        {holoStyle === 'rainbow' && (
          <div className="holo-overlay holo-prism-grid" aria-hidden="true" />
        )}
        <div className="holo-overlay holo-glint" aria-hidden="true" />
      </div>
    </div>
  );
}
