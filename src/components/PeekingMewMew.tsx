import React, { useRef, useState } from 'react';
import { Bell, ChevronRight, Heart, Sparkles, Volume2 } from 'lucide-react';
import { ChibiCatSvg } from './ChibiCatSvg';
import { t, UI } from '../data/i18n';
import type { CatExpression, CatOutfit, Lang } from '../types';
import { audioEngine } from '../utils/audio';

interface PeekingMewMewProps {
  lang: Lang;
  outfit: CatOutfit;
  minimized: boolean;
  onToggleMinimized: () => void;
}

export const PeekingMewMew: React.FC<PeekingMewMewProps> = ({
  lang,
  outfit,
  minimized,
  onToggleMinimized,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [quip, setQuip] = useState<string | null>(null);
  const [expression, setExpression] = useState<CatExpression>('happy');
  const [bounce, setBounce] = useState(false);
  const [burst, setBurst] = useState<{ id: number; idx: number }[]>([]);

  const quipTimerRef = useRef<number | null>(null);
  const moodTimerRef = useRef<number | null>(null);

  const triggerReaction = (mood: CatExpression, customText?: string) => {
    setBounce(false);
    window.requestAnimationFrame(() => setBounce(true));
    setExpression(mood);

    if (moodTimerRef.current) window.clearTimeout(moodTimerRef.current);
    moodTimerRef.current = window.setTimeout(() => setExpression('happy'), 1700);

    const quips = UI.buddyQuips;
    const text = customText ?? t(quips[Math.floor(Math.random() * quips.length)], lang);
    setQuip(text);
    if (quipTimerRef.current) window.clearTimeout(quipTimerRef.current);
    quipTimerRef.current = window.setTimeout(() => setQuip(null), 3200);

    const now = Date.now();
    setBurst([0, 1, 2].map((idx) => ({ id: now + idx, idx })));
    window.setTimeout(() => setBurst([]), 920);
  };

  const handleTapBuddy = () => {
    audioEngine.playMewMew();
    setMenuOpen((prev) => !prev);
    triggerReaction('sparkle');
  };

  const handleMewSound = () => {
    audioEngine.playMewMew();
    triggerReaction('sparkle', lang === 'vi' ? 'Meo meo!!' : 'Mew mew!!');
  };

  const handlePurrSound = () => {
    audioEngine.playPurr();
    triggerReaction(
      'blush',
      lang === 'vi' ? 'Rừ rừ rừ... ấm áp quá đi~' : 'Purrrrr... extra warm and cozy~',
    );
  };

  const handleJingleSound = () => {
    audioEngine.playJingle();
    triggerReaction(
      'wink',
      lang === 'vi' ? 'Leng keng! Giáng Sinh vui vẻ nhé!' : 'Jingle jingle! Merry Christmas!',
    );
  };

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => {
          audioEngine.playMewMew();
          onToggleMinimized();
        }}
        title={t(UI.buddyPeek, lang)}
        aria-label={t(UI.buddyPeek, lang)}
        className="pressable fixed bottom-[80px] right-0 z-35 flex items-center gap-1.5 rounded-l-full border border-r-0 border-white/80 bg-[#c94a76] py-2 pl-3 pr-2.5 text-xs font-bold text-white shadow-md md:bottom-6"
      >
        <Volume2 className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Mew Mew</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-[78px] right-3 z-35 flex flex-col items-end gap-2 md:bottom-5 md:right-5">
      {/* Origin-aware speech bubble */}
      {quip && (
        <div className="animate-popover max-w-[230px] rounded-2xl border border-[#ebdce3] bg-[#fffdfc]/96 px-3.5 py-2 text-xs leading-snug font-semibold text-[#453039] shadow-lg backdrop-blur-xs">
          {quip}
        </div>
      )}

      {/* Origin-aware Mini Soundboard Popover */}
      {menuOpen && (
        <div className="animate-popover flex flex-wrap items-center justify-end gap-1.5 rounded-2xl border border-[#ebdce3] bg-[#fffdfc]/96 p-2 shadow-lg backdrop-blur-sm">
          <button
            type="button"
            onClick={handleMewSound}
            className="pressable inline-flex items-center gap-1 rounded-full bg-[#c94a76] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#b53d67]"
          >
            <Volume2 className="h-3 w-3" />
            <span>{t(UI.buddyMew, lang)}</span>
          </button>

          <button
            type="button"
            onClick={handlePurrSound}
            className="pressable inline-flex items-center gap-1 rounded-full border border-[#e7d4de] bg-[#faf2f6] px-2.5 py-1 text-[11px] font-bold text-[#6d4557] hover:bg-[#f5e5ee]"
          >
            <Heart className="h-3 w-3 fill-[#c94a76] text-[#c94a76]" />
            <span>{t(UI.buddyPurr, lang)}</span>
          </button>

          <button
            type="button"
            onClick={handleJingleSound}
            className="pressable inline-flex items-center gap-1 rounded-full border border-[#edd9a4] bg-[#fdf4df] px-2.5 py-1 text-[11px] font-bold text-[#8d5d0f] hover:bg-[#faeccb]"
          >
            <Bell className="h-3 w-3" />
            <span>{t(UI.buddyJingle, lang)}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playTap();
              setMenuOpen(false);
              onToggleMinimized();
            }}
            title={t(UI.buddyHide, lang)}
            aria-label={t(UI.buddyHide, lang)}
            className="pressable inline-flex items-center rounded-full border border-[#ebdce3] bg-white px-2 py-1 text-[#8a6d7b] hover:bg-[#faf2f6]"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Calm, Grounded Corner Mew Mew Button (no constant bobbing noise) */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 overflow-visible">
          {burst.map((p) => (
            <span
              key={p.id}
              className="animate-heart-rise absolute left-1/2 top-0 text-[#d65b87]"
              style={
                {
                  '--dx': `${(p.idx - 1) * 22}px`,
                  '--rot': `${(p.idx - 1) * 12}deg`,
                } as React.CSSProperties
              }
            >
              {p.idx === 1 ? (
                <Sparkles className="h-3.5 w-3.5 text-[#c98f2e]" />
              ) : (
                <Heart className="h-3.5 w-3.5 fill-[#e5739d] text-[#d65b87]" />
              )}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={handleTapBuddy}
          onAnimationEnd={() => setBounce(false)}
          aria-label="Mew Mew"
          className={`pressable relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-[#fdf4f8] shadow-lg ring-1 ring-[#e8cad8] sm:h-[68px] sm:w-[68px] ${
            bounce ? 'animate-purr-bounce' : ''
          }`}
        >
          <ChibiCatSvg
            catId="mewmew"
            outfit={outfit}
            expression={expression}
            className="h-12 w-12 sm:h-15 sm:w-15"
          />
          <span className="absolute -bottom-1.5 whitespace-nowrap rounded-full border border-white bg-[#c94a76] px-2 py-[1px] text-[9px] font-bold text-white shadow-2xs">
            Mew Mew
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            audioEngine.playTap();
            setMenuOpen(false);
            onToggleMinimized();
          }}
          title={t(UI.buddyHide, lang)}
          aria-label={t(UI.buddyHide, lang)}
          className="pressable absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border border-white bg-[#5c3f4b]/90 text-[10px] font-bold text-white shadow-xs hover:bg-[#c94a76]"
        >
          ×
        </button>
      </div>
    </div>
  );
};
