import React, { useRef, useState } from 'react';
import { Bell, ChevronRight, Heart, Sparkles } from 'lucide-react';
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
  const [burst, setBurst] = useState<{ id: number; symbol: string }[]>([]);

  const quipTimerRef = useRef<number | null>(null);
  const moodTimerRef = useRef<number | null>(null);

  const triggerReaction = (mood: CatExpression, symbols: string[], customText?: string) => {
    setBounce(false);
    window.requestAnimationFrame(() => setBounce(true));
    setExpression(mood);

    if (moodTimerRef.current) window.clearTimeout(moodTimerRef.current);
    moodTimerRef.current = window.setTimeout(() => setExpression('happy'), 1700);

    const quips = UI.buddyQuips;
    const text = customText ?? t(quips[Math.floor(Math.random() * quips.length)], lang);
    setQuip(text);
    if (quipTimerRef.current) window.clearTimeout(quipTimerRef.current);
    quipTimerRef.current = window.setTimeout(() => setQuip(null), 3400);

    const now = Date.now();
    const nextBurst = symbols.map((symbol, idx) => ({ id: now + idx, symbol }));
    setBurst(nextBurst);
    window.setTimeout(() => setBurst([]), 1050);
  };

  const handleTapBuddy = () => {
    audioEngine.playMewMew();
    setMenuOpen((prev) => !prev);
    triggerReaction('sparkle', ['💗', '✨', '🐾']);
  };

  const handleMewSound = () => {
    audioEngine.playMewMew();
    triggerReaction(
      'sparkle',
      ['💗', '🎵', '🐾'],
      lang === 'vi' ? 'Meo meo!! 💗🐾' : 'Mew mew!! 💗🐾',
    );
  };

  const handlePurrSound = () => {
    audioEngine.playPurr();
    triggerReaction(
      'blush',
      ['💕', '☁️', '💗'],
      lang === 'vi' ? 'Rừ rừ rừ~ êm ấm quá đi~ ☁️💗' : 'Purrrrr~ extra warm & cozy~ ☁️💗',
    );
  };

  const handleJingleSound = () => {
    audioEngine.playJingle();
    triggerReaction(
      'wink',
      ['🔔', '✨', '⭐'],
      lang === 'vi' ? 'Leng keng leng keng! Giáng Sinh vui vẻ! 🔔✨' : 'Jingle jingle! Merry Christmas! 🔔✨',
    );
  };

  // Minimized tiny cute paw tab tucked neatly at the right edge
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
        className="fixed bottom-[82px] right-0 z-35 flex items-center gap-1 rounded-l-full border-2 border-r-0 border-white bg-gradient-to-r from-[#ff9cc6] to-[#ffb7d5] py-2 pl-3 pr-2 text-xs font-extrabold text-white shadow-lg transition hover:pr-3 active:scale-95 md:bottom-6"
      >
        <span className="text-base">🐾</span>
        <span className="hidden sm:inline">Mew Mew</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-[78px] right-3 z-35 flex flex-col items-end gap-2 md:bottom-5 md:right-5">
      {/* Speech Quip Bubble */}
      {quip && (
        <div className="animate-pop-in max-w-[230px] rounded-2xl border-2 border-[#f6cde0] bg-white/95 px-3 py-2 text-xs leading-snug font-extrabold text-[#5b414c] shadow-lg backdrop-blur-xs">
          {quip}
        </div>
      )}

      {/* Mini Meow Soundboard Pop-up */}
      {menuOpen && (
        <div className="animate-pop-in flex flex-wrap items-center justify-end gap-1.5 rounded-2xl border-2 border-[#f5cde0] bg-white/95 p-2 shadow-xl backdrop-blur-sm">
          <button
            type="button"
            onClick={handleMewSound}
            className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#ff8ebb] to-[#f479ac] px-2.5 py-1 text-[11px] font-extrabold text-white shadow-2xs transition hover:brightness-105 active:scale-95"
          >
            <Sparkles className="h-3 w-3" />
            <span>{t(UI.buddyMew, lang)}</span>
          </button>

          <button
            type="button"
            onClick={handlePurrSound}
            className="inline-flex items-center gap-1 rounded-full bg-[#f1eaff] px-2.5 py-1 text-[11px] font-extrabold text-[#6e52b2] transition hover:bg-[#e5d9ff] active:scale-95"
          >
            <Heart className="h-3 w-3 fill-[#a98ef5] text-[#a98ef5]" />
            <span>{t(UI.buddyPurr, lang)}</span>
          </button>

          <button
            type="button"
            onClick={handleJingleSound}
            className="inline-flex items-center gap-1 rounded-full bg-[#fff3d2] px-2.5 py-1 text-[11px] font-extrabold text-[#9a6714] transition hover:bg-[#ffe8b3] active:scale-95"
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
            className="inline-flex items-center gap-0.5 rounded-full border border-[#edd5e2] bg-[#fff8fb] px-2 py-1 text-[11px] font-bold text-[#956f82] hover:bg-[#ffeaf3]"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Peeking Corner Mew Mew Button */}
      <div className="relative">
        {/* Bursting particles */}
        <div className="pointer-events-none absolute inset-0 overflow-visible">
          {burst.map((p, idx) => (
            <span
              key={p.id}
              className="animate-heart-rise absolute left-1/2 top-0 text-base"
              style={
                {
                  '--dx': `${(idx - 1) * 24}px`,
                  '--rot': `${(idx - 1) * 14}deg`,
                } as React.CSSProperties
              }
            >
              {p.symbol}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={handleTapBuddy}
          onAnimationEnd={() => setBounce(false)}
          aria-label="Mew Mew"
          className={`group relative flex h-14 w-14 items-center justify-center rounded-full border-3 border-white bg-gradient-to-b from-[#ffe5f1] via-[#fff5fa] to-[#ede6ff] shadow-xl shadow-[#e89ec2]/45 transition hover:scale-105 active:scale-95 sm:h-[72px] sm:w-[72px] ${
            bounce ? 'animate-purr-bounce' : 'animate-float-slow'
          }`}
        >
          <ChibiCatSvg
            catId="mewmew"
            outfit={outfit}
            expression={expression}
            className="h-12 w-12 sm:h-16 sm:w-16"
          />
          <span className="absolute -bottom-1.5 rounded-full border border-white bg-[#ff8ebb] px-1.5 py-[1px] text-[9px] font-extrabold text-white shadow-xs">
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
          className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border border-white bg-[#664652]/85 text-[10px] font-bold text-white shadow-xs transition hover:bg-[#ff7eb3]"
        >
          ×
        </button>
      </div>
    </div>
  );
};
