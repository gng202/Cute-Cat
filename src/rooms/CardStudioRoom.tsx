import React, { useMemo, useRef, useState } from 'react';
import { Check, Download, Eye, Link2, Lock, Sparkles } from 'lucide-react';
import { ChibiCatSvg } from '../components/ChibiCatSvg';
import { CARD_PRESETS, CARD_THEMES, CATS, STICKERS } from '../data/cafeData';
import { t, UI } from '../data/i18n';
import type {
  CardThemeId,
  CatExpression,
  CatId,
  CatOutfit,
  Lang,
  RoomId,
  SharedCardPayload,
} from '../types';
import { audioEngine } from '../utils/audio';
import { buildCardShareUrl, exportCardAsPng } from '../utils/cardShare';

interface CardStudioRoomProps {
  lang: Lang;
  selectedCatId: CatId;
  outfits: Record<CatId, CatOutfit>;
  unlockedStickers: Set<string>;
  onSelectCat: (id: CatId) => void;
  onPreviewEnvelope: (card: SharedCardPayload) => void;
  onShowToast: (msg: string) => void;
  onNavigate: (room: RoomId) => void;
}

const EXPRESSIONS: CatExpression[] = ['happy', 'blush', 'wink', 'sparkle', 'cozy'];

export const CardStudioRoom: React.FC<CardStudioRoomProps> = ({
  lang,
  selectedCatId,
  outfits,
  unlockedStickers,
  onSelectCat,
  onPreviewEnvelope,
  onShowToast,
  onNavigate,
}) => {
  const [themeId, setThemeId] = useState<CardThemeId>('cotton');
  const [expression, setExpression] = useState<CatExpression>('happy');
  const [selectedStickers, setSelectedStickers] = useState<string[]>(['tree', 'star', 'paw']);
  const [toName, setToName] = useState('');
  const [fromName, setFromName] = useState('');
  const [message, setMessage] = useState<string>(t(CARD_PRESETS[0], lang));
  const [exporting, setExporting] = useState(false);

  const exportSvgRef = useRef<SVGSVGElement | null>(null);

  const theme = useMemo(
    () => CARD_THEMES.find((item) => item.id === themeId) ?? CARD_THEMES[0],
    [themeId],
  );

  const payload: SharedCardPayload = useMemo(
    () => ({
      catId: selectedCatId,
      outfit: outfits[selectedCatId],
      expression,
      theme: themeId,
      stickers: selectedStickers,
      to: toName.trim() || t(UI.toPlaceholder, lang),
      from: fromName.trim() || t(UI.fromPlaceholder, lang),
      message: message.trim() || t(CARD_PRESETS[0], lang),
      lang,
    }),
    [selectedCatId, outfits, expression, themeId, selectedStickers, toName, fromName, message, lang],
  );

  const toggleSticker = (id: string) => {
    audioEngine.playTap();
    setSelectedStickers((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const handleDownloadPng = async () => {
    if (!exportSvgRef.current || exporting) return;
    audioEngine.playUnwrap();
    setExporting(true);
    try {
      await exportCardAsPng(payload, exportSvgRef.current);
      onShowToast(t(UI.pngSaved, lang));
    } finally {
      setExporting(false);
    }
  };

  const handleCopyShareLink = async () => {
    audioEngine.playUnwrap();
    const url = buildCardShareUrl(payload);
    try {
      await navigator.clipboard.writeText(url);
      onShowToast(t(UI.linkCopied, lang));
    } catch {
      window.location.hash = new URL(url).hash;
      onShowToast(t(UI.linkCopied, lang));
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <section className="stationery-card rounded-[26px] px-4 py-3.5 sm:px-6 sm:py-4">
        <h2 className="font-display text-2xl font-extrabold text-[#5b414c]">
          💌 {t(UI.cardsHeading, lang)}
        </h2>
        <p className="text-xs font-semibold text-[#8c6b79] sm:text-sm">
          {t(UI.cardsSub, lang)}
        </p>
      </section>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Live Stationery Postcard Preview + Export Actions */}
        <section className="space-y-3 lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
          <div
            className="relative overflow-hidden rounded-[30px] border-4 p-3.5 shadow-lg transition-colors duration-300"
            style={{
              background: `linear-gradient(155deg, ${theme.bgStart}, ${theme.bgEnd})`,
              borderColor: theme.border,
            }}
          >
            <div
              className="relative rounded-[22px] border-2 border-dashed bg-white/92 p-4 text-center"
              style={{ borderColor: theme.border }}
            >
              <span
                className="inline-block rounded-full px-3.5 py-1 text-[11px] font-extrabold tracking-wide"
                style={{ backgroundColor: theme.bgStart, color: theme.accent }}
              >
                🎄 MERRY CHRISTMAS • MEW MEW 🐱
              </span>

              <div className="relative mx-auto mt-2.5 flex items-center justify-center">
                {selectedStickers.slice(0, 4).map((sid, idx) => {
                  const st = STICKERS.find((item) => item.id === sid);
                  if (!st) return null;
                  const posClasses = [
                    'left-1 top-1',
                    'right-1 top-1',
                    'left-2 bottom-1',
                    'right-2 bottom-1',
                  ][idx];
                  return (
                    <span
                      key={`${sid}-${idx}`}
                      style={{ backgroundColor: st.color }}
                      className={`absolute ${posClasses} flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-xl shadow-xs`}
                    >
                      {st.emoji}
                    </span>
                  );
                })}

                <div className="rounded-full p-2" style={{ backgroundColor: theme.bgStart }}>
                  <ChibiCatSvg
                    svgRef={exportSvgRef}
                    catId={selectedCatId}
                    outfit={outfits[selectedCatId]}
                    expression={expression}
                    className="h-44 w-44 sm:h-48 sm:w-48"
                  />
                </div>
              </div>

              <h3
                className="font-display mt-2 text-xl font-extrabold"
                style={{ color: theme.accent }}
              >
                {lang === 'vi' ? 'Gửi đến' : 'Dear'} {payload.to} ✨
              </h3>

              <div
                className="mt-2 rounded-2xl border p-3 text-xs leading-relaxed font-bold sm:text-sm"
                style={{
                  backgroundColor: theme.bgStart,
                  borderColor: theme.border,
                  color: theme.ink,
                }}
              >
                {payload.message}
              </div>

              <p className="font-display mt-2.5 text-sm font-extrabold" style={{ color: theme.ink }}>
                {lang === 'vi' ? 'Yêu thương từ' : 'With cozy purrs'}, {payload.from} 💗
              </p>
            </div>
          </div>

          {/* Export & Share Buttons */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              disabled={exporting}
              onClick={handleDownloadPng}
              className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff8ebb] to-[#f478ab] px-4 py-3 text-xs font-extrabold text-white shadow-md shadow-[#ff9ec6]/35 transition hover:brightness-105 active:scale-95 disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              <span>{exporting ? t(UI.exporting, lang) : t(UI.downloadPng, lang)}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#a68cf7] to-[#8d71e8] px-4 py-3 text-xs font-extrabold text-white shadow-md shadow-[#bda7fa]/35 transition hover:brightness-105 active:scale-95"
            >
              <Link2 className="h-4 w-4" />
              <span>{t(UI.copyShareLink, lang)}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              audioEngine.playTap();
              onPreviewEnvelope(payload);
            }}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#f3cde0] bg-white py-2.5 text-xs font-extrabold text-[#a24a74] transition hover:bg-[#fff3f8] active:scale-95"
          >
            <Eye className="h-4 w-4" />
            <span>{t(UI.previewEnvelope, lang)}</span>
          </button>
        </section>

        {/* Right: Customizer Form */}
        <section className="stationery-card space-y-5 rounded-[28px] p-4 sm:p-6 lg:col-span-7">
          {/* 1. Star Kitty & Mood */}
          <div>
            <label className="text-xs font-extrabold tracking-wide text-[#8c6b79] uppercase">
              🐱 {t(UI.pickCat, lang)}
            </label>
            <div className="no-scrollbar mt-2 flex items-center gap-2 overflow-x-auto pb-1">
              {CATS.map((c) => {
                const active = c.id === selectedCatId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      audioEngine.playTap();
                      onSelectCat(c.id);
                    }}
                    className={`shrink-0 rounded-full border-2 px-3.5 py-1.5 text-xs font-extrabold transition ${
                      active
                        ? 'border-[#ff8ebb] bg-[#ffe7f2] text-[#a33b6d]'
                        : 'border-[#f3dae7] bg-white text-[#7e5e6d]'
                    }`}
                  >
                    {t(c.name, lang)}
                  </button>
                );
              })}
            </div>

            <div className="no-scrollbar mt-2 flex items-center gap-1.5 overflow-x-auto">
              {EXPRESSIONS.map((exp) => (
                <button
                  key={exp}
                  type="button"
                  onClick={() => {
                    audioEngine.playTap();
                    setExpression(exp);
                  }}
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                    expression === exp
                      ? 'bg-[#a68cf7] text-white'
                      : 'bg-[#f4efff] text-[#755da8]'
                  }`}
                >
                  {t(UI.expressions[exp], lang)}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Stationery Theme */}
          <div>
            <label className="text-xs font-extrabold tracking-wide text-[#8c6b79] uppercase">
              🎨 {t(UI.pickTheme, lang)}
            </label>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {CARD_THEMES.map((item) => {
                const active = item.id === themeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      audioEngine.playTap();
                      setThemeId(item.id);
                    }}
                    style={{
                      background: `linear-gradient(135deg, ${item.bgStart}, ${item.bgEnd})`,
                      borderColor: active ? item.accent : item.border,
                    }}
                    className={`flex items-center justify-center gap-1.5 rounded-2xl border-2 px-3 py-2.5 text-xs font-extrabold transition active:scale-95 ${
                      active ? 'ring-2 ring-[#ff8ebb]/50' : ''
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5" style={{ color: item.accent }} />}
                    <span style={{ color: item.ink }}>{t(item.name, lang)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Stickers */}
          <div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-extrabold tracking-wide text-[#8c6b79] uppercase">
                ✨ {t(UI.pickStickers, lang)}
              </label>
              <span className="text-[11px] font-bold text-[#b8678c]">
                {selectedStickers.length} / 4
              </span>
            </div>
            <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-6">
              {STICKERS.map((st) => {
                const unlocked = unlockedStickers.has(st.id);
                const active = selectedStickers.includes(st.id);
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      if (!unlocked) {
                        audioEngine.playTap();
                        onNavigate('advent');
                        return;
                      }
                      toggleSticker(st.id);
                    }}
                    title={t(st.name, lang)}
                    style={{ backgroundColor: unlocked ? st.color : '#f6eff3' }}
                    className={`relative flex flex-col items-center justify-center rounded-2xl border-2 py-2 transition active:scale-95 ${
                      !unlocked
                        ? 'border-dashed border-[#e4cde0] opacity-75'
                        : active
                          ? 'border-[#ff8ebb] shadow-xs ring-2 ring-[#ffb7d5]/50'
                          : 'border-white'
                    }`}
                  >
                    {!unlocked && (
                      <Lock className="absolute right-1.5 top-1.5 h-3 w-3 text-[#9a7689]" />
                    )}
                    <span className={`text-2xl ${!unlocked ? 'opacity-45 grayscale' : ''}`}>
                      {st.emoji}
                    </span>
                    {!unlocked && st.unlockAdventDay && (
                      <span className="text-[9px] font-extrabold text-[#b45581]">
                        D{st.unlockAdventDay}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. To / From / Message */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-extrabold text-[#7d5869]">
                {t(UI.toLabel, lang)}
              </label>
              <input
                type="text"
                maxLength={50}
                value={toName}
                onChange={(e) => setToName(e.target.value)}
                placeholder={t(UI.toPlaceholder, lang)}
                className="mt-1 w-full rounded-2xl border-2 border-[#f2d3e3] bg-[#fffafc] px-3.5 py-2.5 text-sm font-bold text-[#5b414c] placeholder-[#bfa0b0] focus:border-[#ff8ebb] focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-extrabold text-[#7d5869]">
                {t(UI.fromLabel, lang)}
              </label>
              <input
                type="text"
                maxLength={50}
                value={fromName}
                onChange={(e) => setFromName(e.target.value)}
                placeholder={t(UI.fromPlaceholder, lang)}
                className="mt-1 w-full rounded-2xl border-2 border-[#f2d3e3] bg-[#fffafc] px-3.5 py-2.5 text-sm font-bold text-[#5b414c] placeholder-[#bfa0b0] focus:border-[#ff8ebb] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-extrabold text-[#7d5869]">
              {t(UI.messageLabel, lang)}
            </label>
            <textarea
              rows={3}
              maxLength={240}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1 w-full resize-none rounded-2xl border-2 border-[#f2d3e3] bg-[#fffafc] px-3.5 py-2.5 text-sm font-bold text-[#5b414c] focus:border-[#ff8ebb] focus:outline-none"
            />
            {/* Quick Bilingual Wish Presets */}
            <div className="mt-2">
              <p className="mb-1.5 flex items-center gap-1 text-[11px] font-extrabold text-[#9e7488]">
                <Sparkles className="h-3 w-3 text-[#f0a843]" />
                {t(UI.presetLabel, lang)}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {CARD_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      audioEngine.playTap();
                      setMessage(t(preset, lang));
                    }}
                    className="rounded-full border border-[#f2d3e3] bg-[#fff5fa] px-3 py-1 text-[11px] font-bold text-[#8c5270] transition hover:bg-[#ffe5f1] active:scale-95"
                  >
                    #{idx + 1} {t(preset, lang).slice(0, 26)}…
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
