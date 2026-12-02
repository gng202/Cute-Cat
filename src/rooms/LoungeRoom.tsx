import React, { useEffect, useRef, useState } from 'react';
import { Crown, Heart, Mail, Shirt, Sparkles, TreePine } from 'lucide-react';
import { ChibiCatSvg } from '../components/ChibiCatSvg';
import { CAFE_TREATS, CAT_MAP, CATS } from '../data/cafeData';
import { t, UI } from '../data/i18n';
import { getAffectionLevel } from '../hooks/useCafeState';
import type {
  CafeTreat,
  CatExpression,
  CatId,
  CatOutfit,
  Lang,
  PlayroomTab,
  RoomId,
} from '../types';
import { audioEngine } from '../utils/audio';

interface LoungeRoomProps {
  lang: Lang;
  selectedCatId: CatId;
  outfits: Record<CatId, CatOutfit>;
  affection: Record<CatId, number>;
  pendingTreatId: string | null;
  onClearPendingTreat: () => void;
  onSelectCat: (id: CatId) => void;
  onPetCat: (id: CatId) => void;
  onFeedCat: (id: CatId, hearts: number) => void;
  onNavigate: (room: RoomId, playroomTab?: PlayroomTab) => void;
}

interface FloatingParticle {
  id: number;
  x: number;
  y: number;
  dx: number;
  rot: number;
  symbol: string;
}

const QUICK_TREATS = CAFE_TREATS.slice(0, 4);

export const LoungeRoom: React.FC<LoungeRoomProps> = ({
  lang,
  selectedCatId,
  outfits,
  affection,
  pendingTreatId,
  onClearPendingTreat,
  onSelectCat,
  onPetCat,
  onFeedCat,
  onNavigate,
}) => {
  const cat = CAT_MAP[selectedCatId];
  const outfit = outfits[selectedCatId];
  const points = affection[selectedCatId] ?? 0;
  const { level, progress, titleIdx } = getAffectionLevel(points);

  const [expression, setExpression] = useState<CatExpression>('happy');
  const [bouncing, setBouncing] = useState(false);
  const [speech, setSpeech] = useState<string>('');
  const [particles, setParticles] = useState<FloatingParticle[]>([]);
  const [flyingTreat, setFlyingTreat] = useState<{ id: number; emoji: string } | null>(null);

  const moodTimerRef = useRef<number | null>(null);
  const particleIdRef = useRef(0);

  useEffect(() => {
    setSpeech(t(cat.petMessages[0], lang));
    setExpression('happy');
  }, [selectedCatId, lang, cat]);

  const triggerMood = (nextMood: CatExpression, durationMs = 1500) => {
    setExpression(nextMood);
    if (moodTimerRef.current) window.clearTimeout(moodTimerRef.current);
    moodTimerRef.current = window.setTimeout(() => {
      setExpression('happy');
    }, durationMs);
  };

  const spawnParticles = (symbols: string[], centerX = 50, centerY = 46) => {
    const created: FloatingParticle[] = symbols.map((symbol) => {
      particleIdRef.current += 1;
      return {
        id: particleIdRef.current,
        x: centerX + (Math.random() - 0.5) * 26,
        y: centerY + (Math.random() - 0.5) * 16,
        dx: (Math.random() - 0.5) * 68,
        rot: (Math.random() - 0.5) * 34,
        symbol,
      };
    });
    setParticles((prev) => [...prev.slice(-14), ...created]);
    window.setTimeout(() => {
      const ids = new Set(created.map((p) => p.id));
      setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 1100);
  };

  const handlePet = () => {
    audioEngine.playMeow(selectedCatId === 'mewmew');
    onPetCat(selectedCatId);
    setBouncing(false);
    window.requestAnimationFrame(() => setBouncing(true));
    triggerMood('blush', 1650);
    const msgs = cat.petMessages;
    const picked = msgs[Math.floor(Math.random() * msgs.length)];
    setSpeech(t(picked, lang));
    spawnParticles(selectedCatId === 'mewmew' ? ['💗', '👑', '✨', '🐾'] : ['💗', '🐾', '✨', '💕']);
  };

  const handleFeedTreat = (treat: CafeTreat) => {
    audioEngine.playTreat();
    onFeedCat(selectedCatId, treat.hearts);
    setBouncing(false);
    window.requestAnimationFrame(() => setBouncing(true));
    triggerMood('sparkle', 2000);
    const msgs = cat.treatMessages;
    const picked = msgs[Math.floor(Math.random() * msgs.length)];
    setSpeech(`${treat.emoji} ${t(picked, lang)} (+${treat.hearts}💗)`);
    setFlyingTreat({ id: Date.now(), emoji: treat.emoji });
    spawnParticles(['✨', '💗', treat.emoji, '🌟']);
    window.setTimeout(() => setFlyingTreat(null), 950);
  };

  useEffect(() => {
    if (!pendingTreatId) return;
    const treat = CAFE_TREATS.find((item) => item.id === pendingTreatId);
    if (treat) {
      handleFeedTreat(treat);
    }
    onClearPendingTreat();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingTreatId]);

  const mascotCat = CATS[0];
  const friendCats = CATS.slice(1);

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Pastel Hero Banner */}
      <section className="stationery-card relative overflow-hidden rounded-[28px]">
        <div className="relative aspect-[16/9] max-h-[270px] w-full overflow-hidden sm:max-h-[300px]">
          <img
            src="/art/hero-cafe.jpg"
            alt="Mew Mew Christmas Cat Café cozy interior"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3a1f31]/92 via-[#432539]/42 to-transparent" />
          <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/90 px-3 py-1 text-xs font-bold text-[#7a4b61] shadow-sm backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#f0a843]" />
            <span>{t(UI.loungeHeroTag, lang)}</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
            <h2 className="font-display text-xl leading-tight font-extrabold !text-white drop-shadow sm:text-3xl">
              {t(UI.loungeHeroTitle, lang)}
            </h2>
            <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#fff2f7]/95 sm:text-sm">
              {t(UI.loungeHeroDesc, lang)}
            </p>
          </div>
        </div>
      </section>

      {/* Main Interactive Cat Stage + Treat Shelf */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Cozy Petting Cushion */}
        <section className="stationery-card relative overflow-hidden rounded-[28px] p-4 sm:p-6 lg:col-span-7">
          {/* Top Cat Info Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#f5cde0] text-lg shadow-xs"
                style={{ backgroundColor: cat.badgeBg }}
              >
                {cat.isMascot ? '👑' : '🐱'}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <h3 className="font-display text-xl font-extrabold text-[#5b414c]">
                    {t(cat.name, lang)}
                  </h3>
                  {cat.isMascot && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-gradient-to-r from-[#ffe17d] to-[#ffcf70] px-2 py-0.5 text-[10px] font-extrabold text-[#7d4e08]">
                      <Crown className="h-3 w-3" />
                      {t(UI.mascotBadge, lang)}
                    </span>
                  )}
                  <span className="rounded-full bg-[#ffe6f1] px-2.5 py-0.5 text-[11px] font-bold text-[#c24b7f]">
                    {t(UI.level, lang)} {level}
                  </span>
                </div>
                <p className="night-muted text-xs font-semibold text-[#8c6b79]">
                  {t(cat.role, lang)} • {t(UI.affectionTitles[titleIdx], lang)}
                </p>
              </div>
            </div>

            {/* Quick Room Shortcuts */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  onNavigate('playroom', 'boutique');
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[#f0c7dc] bg-[#fff5fa] px-2.5 py-1.5 text-xs font-bold text-[#9c4c72] transition hover:bg-[#ffe4f0] active:scale-95"
              >
                <Shirt className="h-3.5 w-3.5" />
                <span>{t(UI.dressThisCat, lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  onNavigate('playroom', 'tree');
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[#bceadb] bg-[#ebfaf4] px-2.5 py-1.5 text-xs font-bold text-[#2f806a] transition hover:bg-[#d8f5ea] active:scale-95"
              >
                <TreePine className="h-3.5 w-3.5" />
                <span>{t(UI.decorateTreeCta, lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  onNavigate('cards');
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[#d6c6fb] bg-[#f4efff] px-2.5 py-1.5 text-xs font-bold text-[#6c52ad] transition hover:bg-[#e8dfff] active:scale-95"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{t(UI.makeCardWithCat, lang)}</span>
              </button>
            </div>
          </div>

          {/* Speech Bubble */}
          <div className="relative mx-auto mt-4 max-w-md rounded-2xl border-2 border-[#f7d8e8] bg-white px-4 py-2.5 text-center text-sm font-bold text-[#644452] shadow-xs">
            <span>{speech}</span>
            <span className="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-[#f7d8e8] bg-white" />
          </div>

          {/* Interactive Cat Cushion Arena */}
          <div className="relative mt-3 flex flex-col items-center justify-center rounded-[24px] border-2 border-dashed border-[#f5d2e3] bg-gradient-to-b from-[#fff7fb] via-[#f7f2ff] to-[#eafaf5] py-4 select-none">
            <div className="pointer-events-none absolute bottom-5 h-12 w-52 rounded-full bg-gradient-to-r from-[#ffd6e8] via-[#ffe6f2] to-[#dfd2ff] opacity-85 blur-[1px]" />

            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {particles.map((p) => (
                <span
                  key={p.id}
                  className="animate-heart-rise absolute text-xl"
                  style={
                    {
                      left: `${p.x}%`,
                      top: `${p.y}%`,
                      '--dx': `${p.dx}px`,
                      '--rot': `${p.rot}deg`,
                    } as React.CSSProperties
                  }
                >
                  {p.symbol}
                </span>
              ))}
              {flyingTreat && (
                <span
                  key={flyingTreat.id}
                  className="animate-treat-fly absolute left-1/2 top-1/2 -translate-x-1/2 text-4xl"
                >
                  {flyingTreat.emoji}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handlePet}
              onAnimationEnd={() => setBouncing(false)}
              aria-label={t(UI.tapToPet, lang)}
              className={`group relative z-10 cursor-pointer rounded-full p-2 transition-transform focus:outline-none active:scale-95 ${
                bouncing ? 'animate-purr-bounce' : ''
              }`}
            >
              <ChibiCatSvg
                catId={selectedCatId}
                outfit={outfit}
                expression={expression}
                className="h-52 w-52 drop-shadow-sm transition-transform duration-200 group-hover:scale-[1.03] sm:h-60 sm:w-60"
              />
            </button>

            <button
              type="button"
              onClick={handlePet}
              className="relative z-10 -mt-1 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ff8ebb] to-[#f479ac] px-4 py-1.5 text-xs font-extrabold text-white shadow-md shadow-[#ff9ec6]/40 transition hover:brightness-105 active:scale-95"
            >
              <Heart className="h-3.5 w-3.5 fill-white" />
              <span>{t(UI.tapToPet, lang)}</span>
            </button>
          </div>

          {/* Affection Progress Meter */}
          <div className="mt-4 rounded-2xl border border-[#f6d9e7] bg-[#fff9fc] px-3.5 py-2.5">
            <div className="flex items-center justify-between text-xs font-bold text-[#7d5869]">
              <span className="inline-flex items-center gap-1">
                <Heart className="h-3.5 w-3.5 fill-[#ff82b5] text-[#ff82b5]" />
                {t(UI.petCountLabel, lang)}
              </span>
              <span>
                {points} 💗 • {t(UI.level, lang)} {level}/10
              </span>
            </div>
            <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#ffe6f1]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#ff9bc4] via-[#d2b8ff] to-[#8ce5cf] transition-all duration-500"
                style={{ width: `${Math.max(8, progress)}%` }}
              />
            </div>
          </div>
        </section>

        {/* Right Column: Feed Treats + Invite Any Kitty */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          {/* Feed Holiday Treats */}
          <section className="stationery-card rounded-[28px] p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-lg font-extrabold text-[#5b414c]">
                🍰 {t(UI.feedTreatsTitle, lang)}
              </h3>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  onNavigate('cafe');
                }}
                className="text-xs font-bold text-[#e687b4] underline-offset-2 hover:underline"
              >
                {lang === 'en' ? 'Full menu →' : 'Xem menu →'}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {QUICK_TREATS.map((treat) => (
                <button
                  key={treat.id}
                  type="button"
                  onClick={() => handleFeedTreat(treat)}
                  style={{ backgroundColor: treat.cardColor }}
                  className="flex flex-col items-start rounded-2xl border-2 border-white/90 p-3 text-left shadow-xs ring-1 ring-[#f2d0e2] transition hover:-translate-y-0.5 hover:shadow-md active:scale-95"
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="text-2xl">{treat.emoji}</span>
                    <span className="rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-extrabold text-[#cf5588]">
                      +{treat.hearts}💗
                    </span>
                  </div>
                  <span className="mt-1.5 line-clamp-2 text-xs leading-snug font-extrabold text-[#5b414c]">
                    {t(treat.name, lang)}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Invite a Kitty Selector: Flagship Mew Mew + 6 Café Friends */}
          <section className="stationery-card flex-1 rounded-[28px] p-4 sm:p-5">
            <h3 className="font-display mb-3 text-lg font-extrabold text-[#5b414c]">
              🐾 {t(UI.chooseKitty, lang)}
            </h3>

            {/* Flagship Star Mascot Banner Card */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playMewMew();
                onSelectCat(mascotCat.id);
              }}
              className={`mb-2.5 flex w-full items-center gap-3 rounded-2xl border-2 px-3 py-2 text-left transition active:scale-[0.98] ${
                selectedCatId === mascotCat.id
                  ? 'border-[#ff8ebb] bg-gradient-to-r from-[#ffe8f3] via-[#fff5fa] to-[#f1eaff] shadow-sm'
                  : 'border-[#f4d7e7] bg-white/95 hover:border-[#eab4cf]'
              }`}
            >
              <ChibiCatSvg
                catId={mascotCat.id}
                outfit={outfits[mascotCat.id]}
                expression={selectedCatId === mascotCat.id ? 'sparkle' : 'happy'}
                animated={false}
                className="h-14 w-14 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-base font-extrabold text-[#5b414c]">
                    {t(mascotCat.name, lang)}
                  </span>
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-[#ffe17d] px-2 py-0.5 text-[10px] font-extrabold text-[#7d4e08]">
                    👑 {t(UI.mascotBadge, lang)}
                  </span>
                </div>
                <p className="truncate text-[11px] font-bold text-[#9c6f84]">
                  {t(mascotCat.role, lang)} • {t(UI.level, lang)}{' '}
                  {getAffectionLevel(affection[mascotCat.id] ?? 0).level}
                </p>
              </div>
            </button>

            {/* 6 Café Friends in Balanced 3x2 Grid */}
            <div className="grid grid-cols-3 gap-2">
              {friendCats.map((c) => {
                const isSelected = c.id === selectedCatId;
                const lv = getAffectionLevel(affection[c.id] ?? 0).level;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      audioEngine.playTap();
                      onSelectCat(c.id);
                    }}
                    className={`flex flex-col items-center rounded-2xl border-2 p-1.5 transition active:scale-95 ${
                      isSelected
                        ? 'border-[#ff8ebb] bg-gradient-to-b from-[#fff0f7] to-[#f4ecff] shadow-sm'
                        : 'border-[#f4dce8] bg-white/95 hover:border-[#eab9d2]'
                    }`}
                  >
                    <ChibiCatSvg
                      catId={c.id}
                      outfit={outfits[c.id]}
                      expression={isSelected ? 'wink' : 'happy'}
                      animated={false}
                      className="h-13 w-13 sm:h-14 sm:w-14"
                    />
                    <span className="mt-0.5 text-xs font-extrabold text-[#5b414c]">
                      {t(c.name, lang)}
                    </span>
                    <span className="text-[10px] font-bold text-[#a67c90]">
                      {t(UI.level, lang)} {lv}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
