import React, { useRef, useState } from 'react';
import { Download, Sparkles, X } from 'lucide-react';
import { ChibiCatSvg } from './ChibiCatSvg';
import { CARD_THEMES, STICKERS } from '../data/cafeData';
import { t, UI } from '../data/i18n';
import type { Lang, SharedCardPayload } from '../types';
import { audioEngine } from '../utils/audio';
import { exportCardAsPng } from '../utils/cardShare';

interface GiftEnvelopeModalProps {
  card: SharedCardPayload;
  lang: Lang;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const GiftEnvelopeModal: React.FC<GiftEnvelopeModalProps> = ({
  card,
  lang,
  onClose,
  onShowToast,
}) => {
  const [opened, setOpened] = useState(false);
  const [saving, setSaving] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const effectiveLang = lang;
  const theme = CARD_THEMES.find((item) => item.id === card.theme) ?? CARD_THEMES[0];

  const handleOpenEnvelope = () => {
    if (opened) return;
    audioEngine.playEnvelopeOpen();
    setOpened(true);
  };

  const handleSavePng = async () => {
    if (!svgRef.current || saving) return;
    setSaving(true);
    try {
      await exportCardAsPng(card, svgRef.current);
      onShowToast(t(UI.pngSaved, effectiveLang));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#4b3140]/65 p-4 backdrop-blur-sm">
      <div className="relative my-auto w-full max-w-md">
        <button
          type="button"
          onClick={onClose}
          aria-label={t(UI.close, effectiveLang)}
          className="absolute -top-2 right-0 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#7b5266] shadow-md transition hover:bg-[#ffe8f2]"
        >
          <X className="h-5 w-5" />
        </button>

        {!opened ? (
          /* Sealed Animated Gift Envelope */
          <div className="animate-pop-in flex flex-col items-center pt-6 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-1.5 text-xs font-extrabold text-[#c45184] shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#f2aa41]" />
              {t(UI.envelopeHeader, effectiveLang)}
            </span>

            <button
              type="button"
              onClick={handleOpenEnvelope}
              className="group relative mt-5 w-full max-w-sm cursor-pointer focus:outline-none"
            >
              {/* Envelope Body */}
              <div
                className="relative overflow-hidden rounded-[28px] border-4 border-white p-6 pt-16 shadow-2xl transition duration-300 group-hover:-translate-y-1.5 group-active:scale-95"
                style={{
                  background: `linear-gradient(155deg, ${theme.bgStart}, ${theme.bgEnd})`,
                }}
              >
                {/* Top Envelope Flap Triangle */}
                <svg
                  viewBox="0 0 360 130"
                  className="pointer-events-none absolute inset-x-0 top-0 w-full drop-shadow-xs"
                >
                  <path
                    d="M0 0 L180 112 L360 0 Z"
                    fill="#ffffff"
                    fillOpacity="0.88"
                    stroke={theme.border}
                    strokeWidth="3"
                  />
                </svg>

                {/* Golden Paw Wax Seal */}
                <div className="relative z-10 mx-auto -mt-2 flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#fff6d6] bg-gradient-to-br from-[#ff9cc5] to-[#f06ca3] text-3xl shadow-lg transition-transform duration-300 group-hover:scale-110">
                  🐾
                </div>

                <div className="mt-5 rounded-2xl bg-white/85 px-4 py-3.5 backdrop-blur-xs">
                  <p className="text-xs font-bold tracking-wide text-[#9d7588] uppercase">
                    {t(UI.envelopeFor, effectiveLang)}
                  </p>
                  <p className="font-display text-2xl font-extrabold text-[#5b414c]">
                    {card.to || t(UI.toPlaceholder, effectiveLang)}
                  </p>
                  <p className="mt-1 text-xs font-bold text-[#8c6b79]">
                    {t(UI.envelopeFrom, effectiveLang)}:{' '}
                    <span className="text-[#c45184]">
                      {card.from || t(UI.fromPlaceholder, effectiveLang)}
                    </span>
                  </p>
                </div>

                <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-extrabold text-[#b8497b] shadow-xs">
                  <span>✨</span>
                  <span>{t(UI.envelopeTapHint, effectiveLang)}</span>
                </p>
              </div>
            </button>
          </div>
        ) : (
          /* Revealed Greeting Postcard */
          <div className="animate-pop-in space-y-3 pt-4">
            <div
              className="relative overflow-hidden rounded-[30px] border-4 p-4 shadow-2xl"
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

                <div className="relative mx-auto mt-2 flex items-center justify-center">
                  {/* Placed Stickers */}
                  {card.stickers.slice(0, 4).map((sid, idx) => {
                    const st = STICKERS.find((item) => item.id === sid);
                    if (!st) return null;
                    const posClasses = [
                      'left-2 top-2',
                      'right-2 top-2',
                      'left-3 bottom-2',
                      'right-3 bottom-2',
                    ][idx];
                    return (
                      <span
                        key={`${sid}-${idx}`}
                        style={{ backgroundColor: st.color }}
                        className={`absolute ${posClasses} flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-xl shadow-sm`}
                      >
                        {st.emoji}
                      </span>
                    );
                  })}

                  <div
                    className="rounded-full p-2"
                    style={{ backgroundColor: theme.bgStart }}
                  >
                    <ChibiCatSvg
                      svgRef={svgRef}
                      catId={card.catId}
                      outfit={card.outfit}
                      expression={card.expression}
                      className="h-44 w-44"
                    />
                  </div>
                </div>

                <h3
                  className="font-display mt-2 text-xl font-extrabold"
                  style={{ color: theme.accent }}
                >
                  {effectiveLang === 'vi' ? 'Gửi đến' : 'Dear'}{' '}
                  {card.to || t(UI.toPlaceholder, effectiveLang)} ✨
                </h3>

                <div
                  className="mt-2.5 rounded-2xl border p-3.5 text-sm leading-relaxed font-bold"
                  style={{
                    backgroundColor: theme.bgStart,
                    borderColor: theme.border,
                    color: theme.ink,
                  }}
                >
                  {card.message}
                </div>

                <p className="font-display mt-3 text-base font-extrabold" style={{ color: theme.ink }}>
                  {effectiveLang === 'vi' ? 'Yêu thương từ' : 'With cozy purrs'},{' '}
                  {card.from || t(UI.fromPlaceholder, effectiveLang)} 💗
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                disabled={saving}
                onClick={handleSavePng}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-white py-3 text-xs font-extrabold text-[#7d4963] shadow-md transition hover:bg-[#fff3f8] active:scale-95 disabled:opacity-60"
              >
                <Download className="h-4 w-4" />
                <span>{saving ? t(UI.exporting, effectiveLang) : t(UI.downloadPng, effectiveLang)}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff8ebb] to-[#f478ab] py-3 text-xs font-extrabold text-white shadow-md transition hover:brightness-105 active:scale-95"
              >
                <Sparkles className="h-4 w-4" />
                <span>{t(UI.envelopeEnterCafe, effectiveLang)}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
