import React, { useRef, useState } from 'react';
import { Download, Lightbulb, Sparkles, Trash2, Undo2 } from 'lucide-react';
import { ChibiCatSvg } from '../components/ChibiCatSvg';
import { TreeOrnamentGlyph, TreeOrnamentIcon } from '../components/TreeOrnamentSvg';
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

const INK = '#5c3f4b';

const TREE_PALETTES: Record<
  TreeStyleId,
  { tier1: string; tier2: string; tier3: string; snow: string; accent: string; swatch: string }
> = {
  mint: {
    tier1: '#a8e8d4',
    tier2: '#92dec7',
    tier3: '#7cd2b8',
    snow: '#fffefc',
    accent: '#4f9f87',
    swatch: '#9de4ce',
  },
  pink: {
    tier1: '#fcc6de',
    tier2: '#f7b0d0',
    tier3: '#f099c0',
    snow: '#fffbfc',
    accent: '#c95c8c',
    swatch: '#f9bad6',
  },
  snow: {
    tier1: '#ffffff',
    tier2: '#f5effb',
    tier3: '#eae1f6',
    snow: '#dff5ee',
    accent: '#9b83d4',
    swatch: '#f2ebf9',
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

const TOPPERS: TreeTopperId[] = ['star', 'crown', 'bow', 'snowflake'];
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

    if (y < 96 || y > 342) return;
    const clampedY = Math.max(106, Math.min(330, y));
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
    audioEngine.playMeow(tree.catId === 'mewmew');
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
            {glow && <circle cx="0" cy="0" r="28" fill="#ffe17d" opacity="0.34" />}
            <path
              d="M-20 14 L-16 -12 L-6 2 L0 -18 L6 2 L16 -12 L20 14 Z"
              fill="#ffe17d"
              stroke={INK}
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <circle cx="0" cy="-1" r="4.2" fill="#e56997" stroke={INK} strokeWidth="1.5" />
          </g>
        );
      case 'bow':
        return (
          <g transform="translate(180, 66)">
            {glow && <circle cx="0" cy="0" r="28" fill="#ffb7d5" opacity="0.32" />}
            <path d="M-4 6 L-18 28 L-6 23 Z" fill="#f58ab7" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
            <path d="M4 6 L18 28 L6 23 Z" fill="#f58ab7" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
            <path d="M0 0 L-26 -14 Q-32 4 -18 14 Z" fill="#ff9cc6" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M0 0 L26 -14 Q32 4 18 14 Z" fill="#ff9cc6" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
            <circle cx="0" cy="2" r="6.8" fill="#ffe17d" stroke={INK} strokeWidth="2.4" />
          </g>
        );
      case 'snowflake':
        return (
          <g transform="translate(180, 60)">
            {glow && <circle cx="0" cy="0" r="30" fill="#b8ecff" opacity="0.38" />}
            <g stroke="#e6f7ff" strokeWidth="6" strokeLinecap="round">
              <line x1="0" y1="-22" x2="0" y2="22" />
              <line x1="-22" y1="0" x2="22" y2="0" />
              <line x1="-15" y1="-15" x2="15" y2="15" />
              <line x1="15" y1="-15" x2="-15" y2="15" />
            </g>
            <g stroke="#6baed9" strokeWidth="2.4" strokeLinecap="round">
              <line x1="0" y1="-20" x2="0" y2="20" />
              <line x1="-20" y1="0" x2="20" y2="0" />
              <line x1="-14" y1="-14" x2="14" y2="14" />
              <line x1="14" y1="-14" x2="-14" y2="14" />
            </g>
            <circle cx="0" cy="0" r="6" fill="#ffffff" stroke="#6baed9" strokeWidth="2.1" />
          </g>
        );
      case 'star':
      default:
        return (
          <g transform="translate(180, 60)">
            {glow && <circle cx="0" cy="0" r="30" fill="#ffe17d" opacity="0.4" />}
            <path
              d="M0 -24 L7 -7 L25 -5 L11 7 L15 24 L0 15 L-15 24 L-11 7 L-25 -5 L-7 -7 Z"
              fill="#ffe17d"
              stroke={INK}
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <circle cx="-4" cy="-5" r="2.4" fill="#ffffff" opacity="0.9" />
          </g>
        );
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <section className="stationery-card rounded-[22px] px-4 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#453039]">
              {t(UI.treeHeading, lang)}
            </h2>
            <p className="night-muted mt-0.5 text-xs font-semibold text-[#755b66] sm:text-sm">
              {t(UI.treeSub, lang)}
            </p>
          </div>
          <button
            type="button"
            disabled={exporting}
            onClick={handleSaveSnapshot}
            className="pressable inline-flex items-center gap-1.5 rounded-full bg-[#c94a76] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#b53d67] disabled:opacity-60"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.9} />
            <span>{exporting ? t(UI.exporting, lang) : t(UI.treeSavePng, lang)}</span>
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left: Interactive Christmas Tree Stage */}
        <section className="stationery-card rounded-[22px] p-3.5 sm:p-5 lg:col-span-6">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fcebf1] px-2.5 py-1 text-xs font-bold text-[#b33c66]">
              <TreeOrnamentIcon kindId={selectedKind.id} size={18} />
              <span>{t(UI.treeTapHint, lang)}</span>
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  onToggleLights();
                }}
                className={`pressable inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold ${
                  tree.lightsOn
                    ? 'border-[#e6c473] bg-[#fdf5df] text-[#8d5d0f]'
                    : 'border-[#e5d5de] bg-white text-[#7a606c]'
                }`}
              >
                <Lightbulb className="h-3.5 w-3.5" strokeWidth={1.9} />
                <span>{tree.lightsOn ? t(UI.treeLightsOn, lang) : t(UI.treeLightsOff, lang)}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playUnwrap();
                  onAutoDecorate();
                }}
                title={t(UI.treeAutoDecorate, lang)}
                className="pressable inline-flex items-center gap-1 rounded-full border border-[#d6c9ef] bg-[#f5f1fc] px-2.5 py-1 text-[11px] font-bold text-[#654c9c] hover:bg-[#ebe3fa]"
              >
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.9} />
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
                className="pressable flex h-7 w-7 items-center justify-center rounded-full border border-[#e7d4de] bg-white text-[#6d4557] hover:bg-[#fcf2f6]"
              >
                <Undo2 className="h-3.5 w-3.5" strokeWidth={1.9} />
              </button>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  onClear();
                }}
                aria-label={t(UI.treeClear, lang)}
                title={t(UI.treeClear, lang)}
                className="pressable flex h-7 w-7 items-center justify-center rounded-full border border-[#e7d4de] bg-white text-[#6d4557] hover:bg-[#fcf2f6]"
              >
                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.9} />
              </button>
            </div>
          </div>

          <div
            className={`relative mx-auto flex max-w-[390px] items-center justify-center overflow-hidden rounded-[20px] border transition-colors duration-300 select-none ${
              nightMode
                ? 'border-[#8f74ba]/45 bg-gradient-to-b from-[#211738] via-[#30204d] to-[#432d5d]'
                : 'border-[#efe2e8] bg-gradient-to-b from-[#fdf7fa] via-[#f4eff9] to-[#eaf7f3]'
            }`}
          >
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
                    className="animate-sparkle absolute text-[10px] text-[#ffe38a]"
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
              <ellipse
                cx="180"
                cy="384"
                rx="145"
                ry="26"
                fill={nightMode ? '#574172' : '#f7e5ee'}
                opacity="0.72"
              />
              <ellipse
                cx="180"
                cy="376"
                rx="105"
                ry="16"
                fill={nightMode ? '#725794' : '#ffffff'}
                stroke={palette.accent}
                strokeWidth="2"
                strokeDasharray="6 5"
              />

              <rect
                x="159"
                y="328"
                width="42"
                height="48"
                rx="10"
                fill="#c29276"
                stroke={INK}
                strokeWidth="2.8"
              />

              {/* Tier 3 */}
              <path
                d="M180 198 L296 326 Q266 346 232 332 Q204 348 180 335 Q156 348 128 332 Q94 346 64 326 Z"
                fill={palette.tier3}
                stroke={INK}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M72 318 Q98 336 128 323 Q156 338 180 326 Q204 338 232 323 Q262 336 288 318"
                fill="none"
                stroke={palette.snow}
                strokeWidth="7.5"
                strokeLinecap="round"
              />

              {/* Tier 2 */}
              <path
                d="M180 132 L268 250 Q242 268 214 256 Q196 268 180 258 Q164 268 146 256 Q118 268 92 250 Z"
                fill={palette.tier2}
                stroke={INK}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M100 242 Q122 258 148 247 Q166 258 180 249 Q194 258 212 247 Q238 258 260 242"
                fill="none"
                stroke={palette.snow}
                strokeWidth="7"
                strokeLinecap="round"
              />

              {/* Tier 1 */}
              <path
                d="M180 78 L242 178 Q222 192 200 182 Q190 190 180 184 Q170 190 160 182 Q138 192 118 178 Z"
                fill={palette.tier1}
                stroke={INK}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M126 170 Q144 183 162 174 Q172 181 180 176 Q188 181 198 174 Q216 183 234 170"
                fill="none"
                stroke={palette.snow}
                strokeWidth="6.5"
                strokeLinecap="round"
              />

              {/* Draped Fairy Lights */}
              <g>
                <path
                  d="M138 136 Q180 164 222 136"
                  fill="none"
                  stroke={nightMode ? '#e6cef7' : '#caa6ba'}
                  strokeWidth="1.8"
                  strokeDasharray="4 4"
                />
                <path
                  d="M114 202 Q180 244 246 202"
                  fill="none"
                  stroke={nightMode ? '#e6cef7' : '#caa6ba'}
                  strokeWidth="1.8"
                  strokeDasharray="4 4"
                />
                <path
                  d="M92 278 Q180 330 268 278"
                  fill="none"
                  stroke={nightMode ? '#e6cef7' : '#caa6ba'}
                  strokeWidth="1.8"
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
                        r={nightMode ? 14 : 9}
                        fill={bulb.c}
                        opacity={nightMode ? 0.45 : 0.32}
                      />
                      <circle
                        cx={bulb.x}
                        cy={bulb.y}
                        r="5"
                        fill={bulb.c}
                        stroke={INK}
                        strokeWidth="1.4"
                      />
                    </g>
                  ))}
              </g>

              {renderTopper()}

              {/* Presents */}
              <g>
                <rect x="64" y="348" width="44" height="36" rx="7" fill="#f7b2cf" stroke={INK} strokeWidth="2.4" />
                <rect x="82" y="348" width="8" height="36" fill="#fff9fc" />
                <rect x="64" y="362" width="44" height="7" fill="#fff9fc" />
                <circle cx="81" cy="345" r="4.8" fill="#fff9fc" stroke={INK} strokeWidth="1.8" />
                <circle cx="91" cy="345" r="4.8" fill="#fff9fc" stroke={INK} strokeWidth="1.8" />

                <rect x="114" y="356" width="38" height="30" rx="6" fill="#d8c7ff" stroke={INK} strokeWidth="2.4" />
                <rect x="129" y="356" width="8" height="30" fill="#ffe17d" />
                <circle cx="133" cy="353" r="4.3" fill="#ffe17d" stroke={INK} strokeWidth="1.8" />

                <rect x="206" y="354" width="42" height="32" rx="7" fill="#b8f2e6" stroke={INK} strokeWidth="2.4" />
                <rect x="223" y="354" width="8" height="32" fill="#f58ab7" />
                <circle cx="227" cy="351" r="4.5" fill="#f58ab7" stroke={INK} strokeWidth="1.8" />
              </g>

              {/* Bespoke Hand-Drawn Vector Ornaments */}
              {tree.ornaments.map((orn) => (
                <g
                  key={orn.uid}
                  transform={`translate(${orn.x}, ${orn.y})`}
                  onClick={(ev) => {
                    ev.stopPropagation();
                    audioEngine.playTap();
                    onRemoveOrnament(orn.uid);
                  }}
                  className="cursor-pointer"
                >
                  <line x1="0" y1="-21" x2="0" y2="-13" stroke="#d8ad5d" strokeWidth="1.8" />
                  <TreeOrnamentGlyph kindId={orn.kindId} />
                </g>
              ))}
            </svg>

            <button
              type="button"
              onClick={handleTapTreeCat}
              onAnimationEnd={() => setCatBounce(false)}
              title={t(CAT_MAP[tree.catId].name, lang)}
              className={`pressable absolute bottom-1 right-1 z-20 cursor-pointer ${
                catBounce ? 'animate-purr-bounce' : ''
              }`}
            >
              <ChibiCatSvg
                svgRef={catSvgRef}
                catId={tree.catId}
                outfit={outfits[tree.catId]}
                expression={catMood}
                className="h-28 w-28 drop-shadow-sm sm:h-32 sm:w-32"
              />
            </button>
          </div>

          <p className="night-muted mt-2.5 text-center text-[11px] font-semibold tabular-nums text-[#8a6d7b]">
            {t(UI.treeOrnamentsCount, lang)}: {tree.ornaments.length} / 28 ·{' '}
            {lang === 'vi'
              ? 'Chạm vào đồ đang treo để gỡ ra'
              : 'Tap any ornament on the tree to remove it'}
          </p>
        </section>

        {/* Right: Bespoke Ornament Box & Tree Options */}
        <section className="stationery-card space-y-4 rounded-[22px] p-4 sm:p-5 lg:col-span-6">
          <div>
            <p className="night-muted text-[11px] font-bold tracking-wider text-[#755b66] uppercase">
              {t(UI.treeOrnamentsLabel, lang)}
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
                    className={`pressable hover-lift flex flex-col items-center justify-center rounded-2xl border px-1.5 py-2 text-center ${
                      active
                        ? 'border-[#c94a76] bg-[#fdf3f7]'
                        : 'border-[#ebdce3] bg-[#fffdfc]'
                    }`}
                  >
                    <TreeOrnamentIcon kindId={item.id} size={32} />
                    <span className="mt-1 line-clamp-2 text-[10px] leading-tight font-bold text-[#453039]">
                      {t(item.name, lang)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="night-muted text-[11px] font-bold tracking-wider text-[#755b66] uppercase">
              {t(UI.treeStyleLabel, lang)}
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
                    className={`pressable flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-bold ${
                      active
                        ? 'border-[#c94a76] bg-[#fcebf1] text-[#b33c66]'
                        : 'border-[#ebdce3] bg-white text-[#6e5460]'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-[#5c3f4b]/25"
                      style={{ backgroundColor: TREE_PALETTES[styleId].swatch }}
                    />
                    <span>{t(UI.treeStyles[styleId], lang)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="night-muted text-[11px] font-bold tracking-wider text-[#755b66] uppercase">
              {t(UI.treeTopperLabel, lang)}
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {TOPPERS.map((topperId) => {
                const active = tree.topper === topperId;
                return (
                  <button
                    key={topperId}
                    type="button"
                    onClick={() => {
                      audioEngine.playOrnamentHang();
                      onSetTopper(topperId);
                    }}
                    className={`pressable flex items-center justify-center rounded-xl border px-2.5 py-2 text-xs font-bold ${
                      active
                        ? 'border-[#c98f2e] bg-[#fdf4df] text-[#85570d]'
                        : 'border-[#ebdce3] bg-white text-[#6e5460]'
                    }`}
                  >
                    <span>{t(UI.treeToppers[topperId], lang)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="night-muted text-[11px] font-bold tracking-wider text-[#755b66] uppercase">
              {t(UI.treeKittyLabel, lang)}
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
                    className={`pressable inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${
                      active
                        ? 'border-[#c94a76] bg-[#fcebf1] text-[#b33c66]'
                        : 'border-[#ebdce3] bg-white text-[#6e5460]'
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-[#5c3f4b]/25"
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
