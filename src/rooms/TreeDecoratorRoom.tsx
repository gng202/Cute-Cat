import React, { useRef, useState } from 'react';
import { Download, Lightbulb, Sparkles, Trash2, Undo2 } from 'lucide-react';
import { ChibiCatSvg } from '../components/ChibiCatSvg';
import { CAT_MAP, CATS, getTreeOrnamentKind, TREE_ORNAMENTS } from '../data/cafeData';
import { t, UI } from '../data/i18n';
import type {
  CatExpression,
  CatId,
  CatOutfit,
  Lang,
  TreeState,
  TreeStyleId,
  TreeTopperId,
} from '../types';
import { audioEngine } from '../utils/audio';
import { exportTreeAsPng } from '../utils/treeExport';

interface TreeDecoratorRoomProps {
  lang: Lang;
  nightMode: boolean;
  tree: TreeState;
  outfits: Record<CatId, CatOutfit>;
  onSetStyle: (style: TreeStyleId) => void;
  onSetTopper: (topper: TreeTopperId) => void;
  onToggleLights: () => void;
  onSetCat: (catId: CatId) => void;
  onAddOrnament: (kindId: string, x: number, y: number) => boolean;
  onRemoveOrnament: (uid: string) => void;
  onUndo: () => void;
  onClear: () => void;
  onAutoDecorate: () => void;
  onShowToast: (msg: string) => void;
}

const INK = '#664652';

const TREE_PALETTES: Record<
  TreeStyleId,
  { tier1: string; tier2: string; tier3: string; snow: string; accent: string; swatch: string }
> = {
  mint: {
    tier1: '#a6ecd8',
    tier2: '#92e3cb',
    tier3: '#7dd8bd',
    snow: '#ffffff',
    accent: '#59b99e',
    swatch: '#9de8d2',
  },
  pink: {
    tier1: '#ffc6e0',
    tier2: '#ffb0d4',
    tier3: '#fa98c5',
    snow: '#fff9fc',
    accent: '#e072a4',
    swatch: '#ffb7d5',
  },
  snow: {
    tier1: '#ffffff',
    tier2: '#f6f0ff',
    tier3: '#ece3fc',
    snow: '#dff7f0',
    accent: '#b49ce8',
    swatch: '#f4eeff',
  },
};

const FAIRY_LIGHTS = [
  { x: 146, y: 142, c: '#ffe07a' },
  { x: 180, y: 152, c: '#ffb7d5' },
  { x: 214, y: 142, c: '#b8f2e6' },
  { x: 122, y: 210, c: '#d8c7ff' },
  { x: 160, y: 226, c: '#ffe07a' },
  { x: 200, y: 226, c: '#ffb7d5' },
  { x: 238, y: 210, c: '#b8f2e6' },
  { x: 102, y: 288, c: '#ffb7d5' },
  { x: 144, y: 306, c: '#b8f2e6' },
  { x: 184, y: 312, c: '#ffe07a' },
  { x: 224, y: 304, c: '#d8c7ff' },
  { x: 258, y: 286, c: '#ffe07a' },
];

const TOPPERS: { id: TreeTopperId; emoji: string }[] = [
  { id: 'star', emoji: '⭐' },
  { id: 'crown', emoji: '👑' },
  { id: 'bow', emoji: '🎀' },
  { id: 'snowflake', emoji: '❄️' },
];

const STYLES: TreeStyleId[] = ['mint', 'pink', 'snow'];

export const TreeDecoratorRoom: React.FC<TreeDecoratorRoomProps> = ({
  lang,
  nightMode,
  tree,
  outfits,
  onSetStyle,
  onSetTopper,
  onToggleLights,
  onSetCat,
  onAddOrnament,
  onRemoveOrnament,
  onUndo,
  onClear,
  onAutoDecorate,
  onShowToast,
}) => {
  const [selectedKindId, setSelectedKindId] = useState<string>(TREE_ORNAMENTS[0].id);
  const [catMood, setCatMood] = useState<CatExpression>('happy');
  const [catBounce, setCatBounce] = useState(false);
  const [exporting, setExporting] = useState(false);

  const treeSvgRef = useRef<SVGSVGElement | null>(null);
  const catSvgRef = useRef<SVGSVGElement | null>(null);

  const palette = TREE_PALETTES[tree.style];
  const selectedKind = getTreeOrnamentKind(selectedKindId);

  const handleTreeTap = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = treeSvgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 360;
    const y = ((e.clientY - rect.top) / rect.height) * 420;

    // Keep ornaments strictly inside the pine canopy triangle (y: 102..332)
    if (y < 96 || y > 342) return;
    const clampedY = Math.max(106, Math.min(330, y));
    // Half-width grows linearly from apex (y=96 -> 12px) down to base (y=334 -> 114px)
    const progress = (clampedY - 96) / (334 - 96);
    const maxHalfWidth = 14 + progress * 102;
    if (Math.abs(x - 180) > maxHalfWidth + 16) return;
    const clampedX = Math.max(180 - maxHalfWidth, Math.min(180 + maxHalfWidth, x));

    const added = onAddOrnament(selectedKindId, Math.round(clampedX), Math.round(clampedY));
    if (added) {
      audioEngine.playOrnamentHang();
    } else {
      audioEngine.playTap();
      onShowToast(t(UI.treeMaxToast, lang));
    }
  };

  const handleTapTreeCat = () => {
    const isMascot = tree.catId === 'mewmew';
    audioEngine.playMeow(isMascot);
    setCatBounce(false);
    window.requestAnimationFrame(() => setCatBounce(true));
    setCatMood('blush');
    window.setTimeout(() => setCatMood('happy'), 1400);
  };

  const handleSaveSnapshot = async () => {
    if (!treeSvgRef.current || exporting) return;
    audioEngine.playUnwrap();
    setExporting(true);
    try {
      await exportTreeAsPng(treeSvgRef.current, catSvgRef.current, tree, nightMode, lang);
      onShowToast(t(UI.treePngSaved, lang));
    } finally {
      setExporting(false);
    }
  };

  const renderTopper = () => {
    const glow = tree.lightsOn || nightMode;
    switch (tree.topper) {
      case 'crown':
        return (
          <g transform="translate(180, 62)">
            {glow && <circle cx="0" cy="0" r="28" fill="#ffe17d" opacity="0.35" />}
            <path
              d="M-20 14 L-16 -12 L-6 2 L0 -18 L6 2 L16 -12 L20 14 Z"
              fill="#ffe17d"
              stroke={INK}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <circle cx="0" cy="-1" r="4.5" fill="#ff89ba" stroke={INK} strokeWidth="1.6" />
          </g>
        );
      case 'bow':
        return (
          <g transform="translate(180, 66)">
            {glow && <circle cx="0" cy="0" r="28" fill="#ffb7d5" opacity="0.35" />}
            <path d="M-4 6 L-18 28 L-6 23 Z" fill="#ff9bc4" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M4 6 L18 28 L6 23 Z" fill="#ff9bc4" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M0 0 L-26 -14 Q-32 4 -18 14 Z" fill="#ff8ebb" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M0 0 L26 -14 Q32 4 18 14 Z" fill="#ff8ebb" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
            <circle cx="0" cy="2" r="7" fill="#ffe17d" stroke={INK} strokeWidth="2.5" />
          </g>
        );
      case 'snowflake':
        return (
          <g transform="translate(180, 60)">
            {glow && <circle cx="0" cy="0" r="30" fill="#b8ecff" opacity="0.4" />}
            <g stroke="#e6f7ff" strokeWidth="6" strokeLinecap="round">
              <line x1="0" y1="-22" x2="0" y2="22" />
              <line x1="-22" y1="0" x2="22" y2="0" />
              <line x1="-15" y1="-15" x2="15" y2="15" />
              <line x1="15" y1="-15" x2="-15" y2="15" />
            </g>
            <g stroke="#7bc3f0" strokeWidth="2.4" strokeLinecap="round">
              <line x1="0" y1="-20" x2="0" y2="20" />
              <line x1="-20" y1="0" x2="20" y2="0" />
              <line x1="-14" y1="-14" x2="14" y2="14" />
              <line x1="14" y1="-14" x2="-14" y2="14" />
            </g>
            <circle cx="0" cy="0" r="6" fill="#ffffff" stroke="#7bc3f0" strokeWidth="2.2" />
          </g>
        );
      case 'star':
      default:
        return (
          <g transform="translate(180, 60)">
            {glow && <circle cx="0" cy="0" r="30" fill="#ffe17d" opacity="0.42" />}
            <path
              d="M0 -24 L7 -7 L25 -5 L11 7 L15 24 L0 15 L-15 24 L-11 7 L-25 -5 L-7 -7 Z"
              fill="#ffe17d"
              stroke={INK}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <circle cx="-4" cy="-5" r="2.5" fill="#ffffff" opacity="0.9" />
          </g>
        );
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <section className="stationery-card rounded-[26px] px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#5b414c]">
              🎄 {t(UI.treeHeading, lang)}
            </h2>
            <p className="night-muted text-xs font-semibold text-[#8c6b79] sm:text-sm">
              {t(UI.treeSub, lang)}
            </p>
          </div>
          <button
            type="button"
            disabled={exporting}
            onClick={handleSaveSnapshot}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ff8ebb] to-[#f479ac] px-4 py-2 text-xs font-extrabold text-white shadow-sm transition hover:brightness-105 active:scale-95 disabled:opacity-60"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{exporting ? t(UI.exporting, lang) : t(UI.treeSavePng, lang)}</span>
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left: Interactive Christmas Tree Canvas */}
        <section className="stationery-card rounded-[28px] p-3.5 sm:p-5 lg:col-span-6">
          {/* Top Action Chips */}
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffe8f2] px-3 py-1 text-xs font-extrabold text-[#b84c7c]">
              <span>{selectedKind.emoji}</span>
              <span>{t(UI.treeTapHint, lang)}</span>
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  onToggleLights();
                }}
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-extrabold transition active:scale-95 ${
                  tree.lightsOn
                    ? 'border-[#f4c762] bg-[#fff5d6] text-[#9b6612]'
                    : 'border-[#e5d2de] bg-white text-[#8c6b79]'
                }`}
              >
                <Lightbulb className="h-3.5 w-3.5" />
                <span>{tree.lightsOn ? t(UI.treeLightsOn, lang) : t(UI.treeLightsOff, lang)}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playUnwrap();
                  onAutoDecorate();
                }}
                title={t(UI.treeAutoDecorate, lang)}
                className="inline-flex items-center gap-1 rounded-full border border-[#d6c6fb] bg-[#f4efff] px-2.5 py-1 text-[11px] font-extrabold text-[#6c52ad] transition hover:bg-[#e8dfff] active:scale-95"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t(UI.treeAutoDecorate, lang)}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  onUndo();
                }}
                aria-label={t(UI.treeUndo, lang)}
                title={t(UI.treeUndo, lang)}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[#f2d0e2] bg-white text-[#8c6276] hover:bg-[#fff0f7] active:scale-95"
              >
                <Undo2 className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  onClear();
                }}
                aria-label={t(UI.treeClear, lang)}
                title={t(UI.treeClear, lang)}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[#f2d0e2] bg-white text-[#8c6276] hover:bg-[#fff0f7] active:scale-95"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive Tree Stage */}
          <div
            className={`relative mx-auto flex max-w-[390px] items-center justify-center overflow-hidden rounded-[24px] border-2 transition-colors duration-500 select-none ${
              nightMode
                ? 'border-[#8f74ba]/60 bg-gradient-to-b from-[#23183b] via-[#342354] to-[#4a3264]'
                : 'border-[#f4d1e3] bg-gradient-to-b from-[#fff5fa] via-[#f2ecff] to-[#e7faf5]'
            }`}
          >
            {/* Subtle Background Stars in Night Mode */}
            {nightMode && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                {[
                  ['12%', '12%'],
                  ['84%', '16%'],
                  ['18%', '34%'],
                  ['88%', '42%'],
                  ['10%', '58%'],
                  ['78%', '24%'],
                ].map(([left, top], idx) => (
                  <span
                    key={idx}
                    className="animate-sparkle absolute text-xs text-[#ffe38a]"
                    style={{ left, top, animationDelay: `${idx * 0.45}s` }}
                  >
                    ✦
                  </span>
                ))}
              </div>
            )}

            <svg
              ref={treeSvgRef}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 360 420"
              onClick={handleTreeTap}
              className="relative z-10 h-auto w-full cursor-crosshair"
            >
              {/* Soft Snow Floor & Scalloped Tree Rug */}
              <ellipse
                cx="180"
                cy="384"
                rx="145"
                ry="26"
                fill={nightMode ? '#5e467a' : '#ffe6f2'}
                opacity="0.72"
              />
              <ellipse
                cx="180"
                cy="376"
                rx="105"
                ry="16"
                fill={nightMode ? '#7e62a0' : '#ffffff'}
                stroke={palette.accent}
                strokeWidth="2.2"
                strokeDasharray="6 5"
              />

              {/* Tree Trunk */}
              <rect
                x="159"
                y="328"
                width="42"
                height="48"
                rx="10"
                fill="#c79579"
                stroke={INK}
                strokeWidth="3"
              />

              {/* Tier 3 (Bottom wide bough) */}
              <path
                d="M180 198 L296 326 Q266 346 232 332 Q204 348 180 335 Q156 348 128 332 Q94 346 64 326 Z"
                fill={palette.tier3}
                stroke={INK}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              {/* Snow frosting on Tier 3 */}
              <path
                d="M72 318 Q98 336 128 323 Q156 338 180 326 Q204 338 232 323 Q262 336 288 318"
                fill="none"
                stroke={palette.snow}
                strokeWidth="8"
                strokeLinecap="round"
              />

              {/* Tier 2 (Middle bough) */}
              <path
                d="M180 132 L268 250 Q242 268 214 256 Q196 268 180 258 Q164 268 146 256 Q118 268 92 250 Z"
                fill={palette.tier2}
                stroke={INK}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <path
                d="M100 242 Q122 258 148 247 Q166 258 180 249 Q194 258 212 247 Q238 258 260 242"
                fill="none"
                stroke={palette.snow}
                strokeWidth="7.5"
                strokeLinecap="round"
              />

              {/* Tier 1 (Top bough) */}
              <path
                d="M180 78 L242 178 Q222 192 200 182 Q190 190 180 184 Q170 190 160 182 Q138 192 118 178 Z"
                fill={palette.tier1}
                stroke={INK}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <path
                d="M126 170 Q144 183 162 174 Q172 181 180 176 Q188 181 198 174 Q216 183 234 170"
                fill="none"
                stroke={palette.snow}
                strokeWidth="7"
                strokeLinecap="round"
              />

              {/* Draped Fairy Light Garlands */}
              <g>
                <path
                  d="M138 136 Q180 164 222 136"
                  fill="none"
                  stroke={nightMode ? '#e6cef7' : '#caa6ba'}
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <path
                  d="M114 202 Q180 244 246 202"
                  fill="none"
                  stroke={nightMode ? '#e6cef7' : '#caa6ba'}
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <path
                  d="M92 278 Q180 330 268 278"
                  fill="none"
                  stroke={nightMode ? '#e6cef7' : '#caa6ba'}
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                {tree.lightsOn &&
                  FAIRY_LIGHTS.map((bulb, i) => (
                    <g
                      key={i}
                      className="animate-fairy"
                      style={{ animationDelay: `${i * 0.25}s` }}
                    >
                      <circle
                        cx={bulb.x}
                        cy={bulb.y}
                        r={nightMode ? 14 : 9.5}
                        fill={bulb.c}
                        opacity={nightMode ? 0.48 : 0.34}
                      />
                      <circle
                        cx={bulb.x}
                        cy={bulb.y}
                        r="5.2"
                        fill={bulb.c}
                        stroke={INK}
                        strokeWidth="1.4"
                      />
                    </g>
                  ))}
              </g>

              {/* Glowing Tree Topper */}
              {renderTopper()}

              {/* Pastel Wrapped Presents Under the Tree */}
              <g>
                {/* Left pink gift */}
                <rect x="64" y="348" width="44" height="36" rx="7" fill="#ffb7d5" stroke={INK} strokeWidth="2.6" />
                <rect x="82" y="348" width="8" height="36" fill="#fff8fb" />
                <rect x="64" y="362" width="44" height="7" fill="#fff8fb" />
                <circle cx="81" cy="345" r="5" fill="#fff8fb" stroke={INK} strokeWidth="2" />
                <circle cx="91" cy="345" r="5" fill="#fff8fb" stroke={INK} strokeWidth="2" />

                {/* Middle lavender gift */}
                <rect x="114" y="356" width="38" height="30" rx="6" fill="#d8c7ff" stroke={INK} strokeWidth="2.6" />
                <rect x="129" y="356" width="8" height="30" fill="#ffe17d" />
                <circle cx="133" cy="353" r="4.5" fill="#ffe17d" stroke={INK} strokeWidth="2" />

                {/* Right mint gift */}
                <rect x="206" y="354" width="42" height="32" rx="7" fill="#b8f2e6" stroke={INK} strokeWidth="2.6" />
                <rect x="223" y="354" width="8" height="32" fill="#ff9bc4" />
                <circle cx="227" cy="351" r="4.8" fill="#ff9bc4" stroke={INK} strokeWidth="2" />
              </g>

              {/* User-Placed Ornaments (tap any ornament to remove it!) */}
              {tree.ornaments.map((orn) => {
                const kind = getTreeOrnamentKind(orn.kindId);
                return (
                  <g
                    key={orn.uid}
                    transform={`translate(${orn.x}, ${orn.y})`}
                    onClick={(ev) => {
                      ev.stopPropagation();
                      audioEngine.playTap();
                      onRemoveOrnament(orn.uid);
                    }}
                    className="cursor-pointer transition-transform hover:scale-110"
                  >
                    <line x1="0" y1="-17" x2="0" y2="-11" stroke="#e5b96c" strokeWidth="2" />
                    <circle
                      cx="0"
                      cy="0"
                      r="14.5"
                      fill={kind.bg}
                      stroke={kind.ring}
                      strokeWidth="2.6"
                    />
                    <text
                      x="0"
                      y="1.5"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="16"
                      style={{ userSelect: 'none' }}
                    >
                      {kind.emoji}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Live Dressed-Up Kitty Posed Right Beside the Presents! */}
            <button
              type="button"
              onClick={handleTapTreeCat}
              onAnimationEnd={() => setCatBounce(false)}
              title={t(CAT_MAP[tree.catId].name, lang)}
              className={`absolute bottom-1 right-1 z-20 cursor-pointer transition-transform hover:scale-105 active:scale-95 ${
                catBounce ? 'animate-purr-bounce' : ''
              }`}
            >
              <ChibiCatSvg
                svgRef={catSvgRef}
                catId={tree.catId}
                outfit={outfits[tree.catId]}
                expression={catMood}
                className="h-28 w-28 drop-shadow-md sm:h-32 sm:w-32"
              />
            </button>
          </div>

          <p className="night-muted mt-2.5 text-center text-[11px] font-bold text-[#9a7488]">
            ✨ {t(UI.treeOrnamentsCount, lang)}: {tree.ornaments.length} / 28 •{' '}
            {lang === 'vi'
              ? 'Chạm vào đồ đang treo để gỡ ra'
              : 'Tap any ornament on the tree to remove it'}
          </p>
        </section>

        {/* Right: Ornament Box + Tree Style / Topper / Kitty Switcher */}
        <section className="stationery-card space-y-4 rounded-[28px] p-4 sm:p-5 lg:col-span-6">
          {/* 1. Ornament Box */}
          <div>
            <p className="night-muted text-xs font-extrabold tracking-wide text-[#8c6b79] uppercase">
              🎁 {t(UI.treeOrnamentsLabel, lang)}
            </p>
            <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-5">
              {TREE_ORNAMENTS.map((item) => {
                const active = item.id === selectedKindId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      audioEngine.playTap();
                      setSelectedKindId(item.id);
                    }}
                    style={{ backgroundColor: item.bg }}
                    className={`flex flex-col items-center justify-center rounded-2xl border-2 px-1.5 py-2 text-center transition active:scale-95 ${
                      active
                        ? 'border-[#ff8ebb] shadow-sm ring-2 ring-[#ffb7d5]/60'
                        : 'border-white hover:-translate-y-0.5'
                    }`}
                  >
                    <span className="text-2xl">{item.emoji}</span>
                    <span className="mt-0.5 line-clamp-2 text-[10px] leading-tight font-extrabold text-[#5b414c]">
                      {t(item.name, lang)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Tree Color */}
          <div>
            <p className="night-muted text-xs font-extrabold tracking-wide text-[#8c6b79] uppercase">
              🌲 {t(UI.treeStyleLabel, lang)}
            </p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {STYLES.map((styleId) => {
                const active = tree.style === styleId;
                return (
                  <button
                    key={styleId}
                    type="button"
                    onClick={() => {
                      audioEngine.playTap();
                      onSetStyle(styleId);
                    }}
                    className={`flex items-center justify-center gap-1.5 rounded-2xl border-2 px-2.5 py-2 text-xs font-extrabold transition active:scale-95 ${
                      active
                        ? 'border-[#ff8ebb] bg-[#fff0f7] text-[#a33b6d]'
                        : 'border-[#f3dae7] bg-white text-[#7e5e6d]'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-[#664652]/30"
                      style={{ backgroundColor: TREE_PALETTES[styleId].swatch }}
                    />
                    <span>{t(UI.treeStyles[styleId], lang)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Tree Topper */}
          <div>
            <p className="night-muted text-xs font-extrabold tracking-wide text-[#8c6b79] uppercase">
              ⭐ {t(UI.treeTopperLabel, lang)}
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {TOPPERS.map((topper) => {
                const active = tree.topper === topper.id;
                return (
                  <button
                    key={topper.id}
                    type="button"
                    onClick={() => {
                      audioEngine.playOrnamentHang();
                      onSetTopper(topper.id);
                    }}
                    className={`flex items-center justify-center gap-1 rounded-2xl border-2 px-2.5 py-2 text-xs font-extrabold transition active:scale-95 ${
                      active
                        ? 'border-[#f2b84b] bg-[#fff7dc] text-[#8f5d10]'
                        : 'border-[#f3dae7] bg-white text-[#7e5e6d]'
                    }`}
                  >
                    <span>{topper.emoji}</span>
                    <span>{t(UI.treeToppers[topper.id], lang)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Pose Any Dressed-Up Cat Beside the Presents */}
          <div>
            <p className="night-muted text-xs font-extrabold tracking-wide text-[#8c6b79] uppercase">
              🐾 {t(UI.treeKittyLabel, lang)}
            </p>
            <div className="no-scrollbar mt-2 flex items-center gap-1.5 overflow-x-auto pb-1">
              {CATS.map((c) => {
                const active = tree.catId === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      audioEngine.playTap();
                      onSetCat(c.id);
                    }}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-extrabold transition active:scale-95 ${
                      active
                        ? 'border-[#ff8ebb] bg-[#ffe7f2] text-[#a33b6d]'
                        : 'border-[#f3dae7] bg-white text-[#7e5e6d]'
                    }`}
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-[#664652]/30"
                      style={{ backgroundColor: c.coatColor }}
                    />
                    <span>{t(c.name, lang)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
