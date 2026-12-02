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

  const effectiveLang = card.lang ?? lang;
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
    <div className="sheet-scroll fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#281922]/65 p-4 backdrop-blur-xs">
      <div className="relative my-auto w-full max-w-md">
        <button
          type="button"
          onClick={onClose}
          aria-label={t(UI.close, effectiveLang)}
          className="pressable absolute -top-2 right-0 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#ebdce3] bg-white text-[#5b414c] shadow-md hover:bg-[#faf2f6]"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {!opened ? (
          <div className="animate-pop-in flex flex-col items-center pt-6 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-1.5 text-xs font-bold text-[#b33c66] shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#c98f2e]" />
              {t(UI.envelopeHeader, effectiveLang)}
            </span>

            <button
              type="button"
              onClick={handleOpenEnvelope}
              className="pressable group relative mt-5 w-full max-w-sm cursor-pointer focus:outline-none"
            >
              <div
                className="relative overflow-hidden rounded-[24px] border-2 border-white p-6 pt-16 shadow-2xl"
                style={{
                  background: `linear-gradient(155deg, ${theme.bgStart}, ${theme.bgEnd})`,
                }}
              >
                <svg
                  viewBox="0 0 360 130"
                  className="pointer-events-none absolute inset-x-0 top-0 w-full"
                >
                  <path
                    d="M0 0 L180 112 L360 0 Z"
                    fill="#ffffff"
                    fillOpacity="0.9"
                    stroke={theme.border}
                    strokeWidth="2.5"
                  />
                </svg>

                {/* Wax Seal */}
                <div className="relative z-10 mx-auto -mt-2 flex h-18 w-18 items-center justify-center rounded-full border-4 border-[#fff6de] bg-[#c94a76] text-2xl text-white shadow-lg">
                  <span className="font-display text-lg font-semibold">M</span>
                </div>

                <div className="mt-5 rounded-2xl bg-white/90 px-4 py-3.5 backdrop-blur-xs">
                  <p className="text-[11px] font-bold tracking-wider text-[#8a6d7b] uppercase">
                    {t(UI.envelopeFor, effectiveLang)}
                  </p>
                  <p className="font-display mt-0.5 text-2xl font-semibold text-[#453039]">
                    {card.to || t(UI.toPlaceholder, effectiveLang)}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#755b66]">
                    {t(UI.envelopeFrom, effectiveLang)}:{' '}
                    <span className="font-bold text-[#b33c66]">
                      {card.from || t(UI.fromPlaceholder, effectiveLang)}
                    </span>
                  </p>
                </div>

                <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#b33c66] shadow-2xs">
                  {t(UI.envelopeTapHint, effectiveLang)}
                </p>
              </div>
            </button>
          </div>
        ) : (
          <div className="animate-pop-in space-y-3 pt-4">
            <div
              className="relative overflow-hidden rounded-[26px] border-2 p-4 shadow-2xl"
              style={{
                background: `linear-gradient(155deg, ${theme.bgStart}, ${theme.bgEnd})`,
                borderColor: theme.border,
              }}
            >
              <div
                className="relative rounded-[18px] border border-dashed bg-white/94 p-4 text-center"
                style={{ borderColor: theme.border }}
              >
                <span
                  className="inline-block rounded-full px-3.5 py-1 text-[10px] font-bold tracking-[0.12em] uppercase"
                  style={{ backgroundColor: theme.bgStart, color: theme.accent }}
                >
                  MERRY CHRISTMAS · MEW MEW
                </span>

                <div className="relative mx-auto mt-2 flex items-center justify-center">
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
                        className={`absolute ${posClasses} flex h-9 w-9 items-center justify-center rounded-full border border-white text-lg shadow-2xs`}
                      >
                        {st.emoji}
                      </span>
                    );
                  })}

                  <div className="rounded-full p-2" style={{ backgroundColor: theme.bgStart }}>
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
                  className="font-display mt-2 text-xl font-semibold"
                  style={{ color: theme.accent }}
                >
                  {effectiveLang === 'vi' ? 'Gửi đến' : 'Dear'}{' '}
                  {card.to || t(UI.toPlaceholder, effectiveLang)}
                </h3>

                <div
                  className="mt-2.5 rounded-xl border p-3.5 text-sm leading-relaxed font-semibold"
                  style={{
                    backgroundColor: theme.bgStart,
                    borderColor: theme.border,
                    color: theme.ink,
                  }}
                >
                  {card.message}
                </div>

                <p className="font-display mt-3 text-base font-semibold" style={{ color: theme.ink }}>
                  {effectiveLang === 'vi' ? 'Yêu thương từ' : 'With cozy purrs'},{' '}
                  {card.from || t(UI.fromPlaceholder, effectiveLang)}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                disabled={saving}
                onClick={handleSavePng}
                className="pressable flex flex-1 items-center justify-center gap-2 rounded-xl bg-white py-3 text-xs font-bold text-[#5b414c] shadow-sm hover:bg-[#faf2f6] disabled:opacity-60"
              >
                <Download className="h-4 w-4" strokeWidth={1.9} />
                <span>{saving ? t(UI.exporting, effectiveLang) : t(UI.downloadPng, effectiveLang)}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="pressable flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#c94a76] py-3 text-xs font-bold text-white shadow-sm hover:bg-[#b53d67]"
              >
                <Sparkles className="h-4 w-4" strokeWidth={1.9} />
                <span>{t(UI.envelopeEnterCafe, effectiveLang)}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
