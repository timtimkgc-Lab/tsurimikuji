import { useMemo } from 'react';
import { FortuneRankConfig } from '../types/omikuji';

export function ToriiGateSvg({ className = 'w-44 h-36' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 176"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle sun halo behind torii */}
      <circle cx="110" cy="86" r="64" fill="url(#toriiSun)" opacity="0.22" />
      <circle
        cx="110"
        cy="86"
        r="64"
        stroke="#e2b23c"
        strokeOpacity="0.3"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      {/* Top curved kasagi roof beam */}
      <path
        d="M14 42 C56 54, 164 54, 206 42 L200 54 C160 64, 60 64, 20 54 Z"
        fill="#1a1817"
      />
      <path
        d="M22 52 C62 62, 158 62, 198 52 L195 62 C156 70, 64 70, 25 62 Z"
        fill="#c8372d"
      />
      {/* Nuki horizontal tie beam */}
      <rect x="34" y="80" width="152" height="11" rx="2" fill="#c8372d" />
      <rect x="30" y="82" width="10" height="7" rx="1" fill="#1a1817" />
      <rect x="180" y="82" width="10" height="7" rx="1" fill="#1a1817" />
      {/* Left and right pillars */}
      <path d="M58 60 L70 60 L66 164 L52 164 Z" fill="#c8372d" />
      <path d="M150 60 L162 60 L168 164 L154 164 Z" fill="#c8372d" />
      {/* Pillar stone bases */}
      <rect x="48" y="156" width="22" height="12" rx="2" fill="#23282e" />
      <rect x="150" y="156" width="22" height="12" rx="2" fill="#23282e" />
      {/* Center plaque (gakuzuka) */}
      <rect
        x="97"
        y="61"
        width="26"
        height="32"
        rx="2"
        fill="#1b1c1f"
        stroke="#e2b23c"
        strokeWidth="2"
      />
      <text
        x="110"
        y="82"
        textAnchor="middle"
        fill="#f3cf68"
        fontSize="13"
        fontWeight="700"
        fontFamily="Shippori Mincho, serif"
      >
        釣運
      </text>
      {/* Water reflection ripples under torii */}
      <path
        d="M36 170 Q73 166 110 170 T184 170"
        stroke="#e2b23c"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <defs>
        <radialGradient id="toriiSun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#f5c84c" />
          <stop offset="70%" stopColor="#c8372d" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#c8372d" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function OmikujiBoxSvg({ className = 'w-32 h-40' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Emerging bamboo stick */}
      <g className="animate-stick-emerge">
        <rect x="65" y="12" width="10" height="58" rx="3" fill="#ebd29b" stroke="#9e7430" strokeWidth="1.5" />
        <rect x="65" y="12" width="10" height="14" rx="2" fill="#c8372d" />
      </g>
      {/* Hexagonal wooden box body */}
      <polygon
        points="32,62 70,50 108,62 108,158 70,170 32,158"
        fill="#9a6434"
        stroke="#573517"
        strokeWidth="2.5"
      />
      {/* Front highlight facet */}
      <polygon points="48,58 92,58 92,164 48,164" fill="#b77b42" />
      {/* Top cap */}
      <polygon
        points="28,62 70,46 112,62 70,74"
        fill="#7c4c23"
        stroke="#4f2e12"
        strokeWidth="2"
      />
      {/* Top hole */}
      <ellipse cx="70" cy="60" rx="10" ry="4.5" fill="#2c190a" />
      {/* Gold decorative bands */}
      <path d="M32 76 L70 86 L108 76" stroke="#e2b23c" strokeWidth="3" />
      <path d="M32 144 L70 154 L108 144" stroke="#e2b23c" strokeWidth="3" />
      {/* Vertical paper label on box */}
      <rect
        x="57"
        y="90"
        width="26"
        height="50"
        rx="2"
        fill="#faf4e6"
        stroke="#c8372d"
        strokeWidth="1.5"
      />
      <text
        x="70"
        y="109"
        textAnchor="middle"
        fill="#1e1b18"
        fontSize="12"
        fontWeight="800"
        fontFamily="Shippori Mincho, serif"
      >
        釣
      </text>
      <text
        x="70"
        y="123"
        textAnchor="middle"
        fill="#c8372d"
        fontSize="12"
        fontWeight="800"
        fontFamily="Shippori Mincho, serif"
      >
        運
      </text>
      <text
        x="70"
        y="136"
        textAnchor="middle"
        fill="#1e1b18"
        fontSize="10"
        fontWeight="700"
        fontFamily="Shippori Mincho, serif"
      >
        籤
      </text>
    </svg>
  );
}

interface ConfettiPiece {
  id: number;
  left: string;
  size: number;
  height: number;
  color: string;
  duration: string;
  delay: string;
  drift: string;
  spin: string;
  isDiamond: boolean;
}

export function ConfettiBurst({ rank }: { rank: FortuneRankConfig }) {
  const pieces = useMemo<ConfettiPiece[]>(() => {
    const count = rank.confettiCount;
    return Array.from({ length: count }, (_, idx) => {
      const seed = (idx * 73 + 19) % 100;
      const color = rank.confettiPalette[idx % rank.confettiPalette.length];
      const size = rank.id === 'chodaikichi' ? 7 + (idx % 5) * 1.6 : 6 + (idx % 4) * 1.4;
      return {
        id: idx,
        left: `${(idx * (100 / count) + (seed % 7)) % 98}%`,
        size,
        height: idx % 3 === 0 ? size : size * 1.7,
        color,
        duration: `${4.2 + (seed % 36) / 10}s`,
        delay: `${(idx % 9) * 0.38}s`,
        drift: `${(idx % 2 === 0 ? 1 : -1) * (14 + (seed % 26))}px`,
        spin: `${(idx % 2 === 0 ? 1 : -1) * (360 + (seed % 320))}deg`,
        isDiamond: idx % 4 === 0,
      };
    });
  }, [rank.confettiCount, rank.confettiPalette, rank.id]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <span
          key={p.id}
          className="animate-confetti absolute top-0 block"
          style={
            {
              left: p.left,
              width: `${p.size}px`,
              height: `${p.height}px`,
              backgroundColor: p.color,
              borderRadius: p.isDiamond ? '2px' : '1px',
              '--duration': p.duration,
              '--delay': p.delay,
              '--drift': p.drift,
              '--spin': p.spin,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function FortuneRankHeader({ rank }: { rank: FortuneRankConfig }) {
  if (rank.badgeStyle === 'ribbon-rainbow') {
    return (
      <div className="relative flex flex-col items-center text-center">
        <span className="text-xs font-medium tracking-[0.22em] text-[#8a6116]">
          二〇二七年 総合釣運
        </span>
        <div className="relative mt-2 inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-[#b4231c] via-[#d63b2f] to-[#b4231c] text-[#fff8e6] border-2 border-[#e9c45a] shadow-[0_6px_20px_rgba(180,35,28,0.32)]">
          {/* Ribbon decorative end notches */}
          <span
            aria-hidden="true"
            className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-2.5 h-7 bg-[#911c16] border-y border-l border-[#e9c45a]"
          />
          <span
            aria-hidden="true"
            className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-2.5 h-7 bg-[#911c16] border-y border-r border-[#e9c45a]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-transparent via-[#fff2a8]/35 to-transparent pointer-events-none"
          />
          <span className="font-omikuji relative text-4xl sm:text-5xl font-extrabold tracking-[0.14em] drop-shadow-[0_2px_4px_rgba(72,12,8,0.45)]">
            {rank.label}
          </span>
        </div>
        <p className="mt-2 text-xs font-medium tracking-wide text-[#7c351c]">
          {rank.subLabel}
        </p>
      </div>
    );
  }

  if (rank.badgeStyle === 'fuda-vermilion') {
    return (
      <div className="flex flex-col items-center text-center">
        <span className="text-xs font-medium tracking-[0.22em] text-[#7a5b2c]">
          二〇二七年 総合釣運
        </span>
        <div className="mt-2 inline-flex items-center justify-center px-9 py-2.5 bg-[#c8372d] text-[#faf5e8] border-2 border-[#e5b84b] shadow-[inset_0_0_0_2px_rgba(250,245,232,0.28),0_6px_16px_rgba(160,36,28,0.25)]">
          <span className="font-omikuji text-4xl sm:text-5xl font-extrabold tracking-[0.2em] pl-[0.2em]">
            {rank.label}
          </span>
        </div>
        <p className="mt-2 text-xs font-medium text-[#7b4928]">
          {rank.subLabel}
        </p>
      </div>
    );
  }

  if (rank.badgeStyle === 'stamp-warm') {
    return (
      <div className="flex flex-col items-center text-center">
        <span className="text-xs font-medium tracking-[0.22em] text-[#7a5b2c]">
          二〇二七年 総合釣運
        </span>
        <div className="mt-2 -rotate-1 inline-flex flex-col items-center justify-center px-6 py-3 rounded-xl border-[3px] border-double border-[#b84a27] bg-[#f9ebd6] text-[#a93b1a] shadow-sm">
          <span className="text-[11px] font-bold tracking-[0.26em] text-[#b84a27]/85">
            大逆転祈願印
          </span>
          <span className="font-omikuji mt-0.5 text-3xl sm:text-4xl font-extrabold tracking-[0.08em]">
            {rank.label}
          </span>
        </div>
        <p className="mt-2 text-xs font-medium text-[#8a4c26]">
          {rank.subLabel}
        </p>
      </div>
    );
  }

  const isTeal = rank.badgeStyle === 'fuda-teal';
  return (
    <div className="flex flex-col items-center text-center">
      <span className="text-xs font-medium tracking-[0.22em] text-[#5c656c]">
        二〇二七年 総合釣運
      </span>
      <div
        className={`mt-2 inline-flex items-center justify-center px-9 py-2.5 text-[#f7f4ec] border-2 shadow-sm ${
          isTeal
            ? 'bg-[#1d5b5a] border-[#b7c9c7]'
            : 'bg-[#1b435d] border-[#c0ccd4]'
        }`}
      >
        <span className="font-omikuji text-4xl sm:text-5xl font-extrabold tracking-[0.2em] pl-[0.2em]">
          {rank.label}
        </span>
      </div>
      <p className="mt-2 text-xs font-medium text-[#3b5566]">
        {rank.subLabel}
      </p>
    </div>
  );
}
