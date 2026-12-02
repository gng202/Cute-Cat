import React, { useEffect, useRef, useState } from 'react';
import { Crown, Heart, Mail, Shirt, Sparkles, TreePine, Volume2 } from 'lucide-react';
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
  variant: 'heart' | 'sparkle';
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
  const [flyingTreat, setFlyingTreat] = useState<{ id: number; name: string } | null>(null);

  const moodTimerRef = useRef<number | null>(null);
  const particleIdRef = useRef(0);

  useEffect(() => {
    setSpeech(t(cat.petMessages[0], lang));
    setExpression('happy');
  }, [selectedCatId, lang, cat]);

  const triggerMood = (nextMood: CatExpression, durationMs = 1400) => {
    setExpression(nextMood);
    if (moodTimerRef.current) window.clearTimeout(moodTimerRef.current);
    moodTimerRef.current = window.setTimeout(() => {
      setExpression('happy');
    }, durationMs);
  };

  const spawnParticles = (count = 4) => {
    const created: FloatingParticle[] = Array.from({ length: count }, (_, idx) => {
      particleIdRef.current += 1;
      return {
        id: particleIdRef.current,
        x: 50 + (Math.random() - 0.5) * 28,
        y: 44 + (Math.random() - 0.5) * 14,
        dx: (Math.random() - 0.5) * 60,
        rot: (Math.random() - 0.5) * 24,
        variant: idx % 2 === 0 ? 'heart' : 'sparkle',
      };
    });
    setParticles((prev) => [...prev.slice(-10), ...created]);
    window.setTimeout(() => {
      const ids = new Set(created.map((p) => p.id));
      setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 920);
  };

  const handlePet = () => {
    audioEngine.playMeow(selectedCatId === 'mewmew');
    onPetCat(selectedCatId);
    setBouncing(false);
    window.requestAnimationFrame(() => setBouncing(true));
    triggerMood('blush', 1550);
    const msgs = cat.petMessages;
    const picked = msgs[Math.floor(Math.random() * msgs.length)];
    setSpeech(t(picked, lang));
    spawnParticles(4);
  };

  const handleFeedTreat = (treat: CafeTreat) => {
    audioEngine.playTreat();
    onFeedCat(selectedCatId, treat.hearts);
    setBouncing(false);
    window.requestAnimationFrame(() => setBouncing(true));
    triggerMood('sparkle', 1800);
    const msgs = cat.treatMessages;
    const picked = msgs[Math.floor(Math.random() * msgs.length)];
    setSpeech(`${t(picked, lang)} (+${treat.hearts})`);
    setFlyingTreat({ id: Date.now(), name: t(treat.name, lang) });
    spawnParticles(5);
    window.setTimeout(() => setFlyingTreat(null), 800);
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
      {/* Editorial Illustrated Hero */}
      <section className="stationery-card relative overflow-hidden rounded-[22px]">
        <div className="relative aspect-[16/9] max-h-[250px] w-full overflow-hidden sm:max-h-[288px]">
          <img
            src={`${import.meta.env.BASE_URL}art/hero-cafe.jpg`}
            alt="Mew Mew Christmas Cat Café cozy interior"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#311c28]/90 via-[#311c28]/35 to-transparent" />
          <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-[#fffdfc]/90 px-3 py-1 text-[11px] font-bold tracking-wide text-[#6b4254] backdrop-blur-xs">
            <Sparkles className="h-3 w-3 text-[#b88228]" strokeWidth={2} />
            <span>{t(UI.loungeHeroTag, lang)}</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
            <h2 className="font-display text-xl leading-tight font-semibold !text-white sm:text-[28px]">
              {t(UI.loungeHeroTitle, lang)}
            </h2>
            <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[#f7e9ef]/95 sm:text-sm">
              {t(UI.loungeHeroDesc, lang)}
            </p>
          </div>
        </div>
      </section>

      {/* Main Interactive Cushion + Right Shelf */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Interactive Cat Cushion */}
        <section className="stationery-card relative rounded-[22px] p-4 sm:p-6 lg:col-span-7">
          {/* Header Row */}
          <div className="flex flex-wrap items-start justify-between gap-2.5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-2xl font-semibold text-[#453039]">
                  {t(cat.name, lang)}
                </h3>
                {cat.isMascot && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#fdf4df] px-2.5 py-0.5 text-[11px] font-bold text-[#946416] ring-1 ring-[#efd79d]">
                    <Crown className="h-3 w-3" strokeWidth={2} />
                    {t(UI.mascotBadge, lang)}
                  </span>
                )}
                <span className="rounded-full bg-[#fcebf1] px-2.5 py-0.5 text-[11px] font-bold text-[#b33c66]">
                  {t(UI.level, lang)} {level}
                </span>
              </div>
              <p className="night-muted mt-0.5 text-xs font-semibold text-[#755b66]">
                {t(cat.role, lang)} · {t(UI.affectionTitles[titleIdx], lang)}
              </p>
            </div>

            {/* Clean Room Shortcuts */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  onNavigate('playroom', 'boutique');
                }}
                className="pressable inline-flex items-center gap-1.5 rounded-full border border-[#e7d4de] bg-[#fffdfc] px-3 py-1.5 text-xs font-bold text-[#6d4557] hover:bg-[#fcf2f6]"
              >
                <Shirt className="h-3.5 w-3.5" strokeWidth={1.9} />
                <span>{t(UI.dressThisCat, lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  onNavigate('playroom', 'tree');
                }}
                className="pressable inline-flex items-center gap-1.5 rounded-full border border-[#cde6dd] bg-[#f4fbf8] px-3 py-1.5 text-xs font-bold text-[#2b7460] hover:bg-[#e7f6f0]"
              >
                <TreePine className="h-3.5 w-3.5" strokeWidth={1.9} />
                <span>{t(UI.decorateTreeCta, lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  onNavigate('cards');
                }}
                className="pressable inline-flex items-center gap-1.5 rounded-full border border-[#e7d4de] bg-[#fffdfc] px-3 py-1.5 text-xs font-bold text-[#6d4557] hover:bg-[#fcf2f6]"
              >
                <Mail className="h-3.5 w-3.5" strokeWidth={1.9} />
                <span>{t(UI.makeCardWithCat, lang)}</span>
              </button>
            </div>
          </div>

          {/* Speech Note */}
          <div className="relative mx-auto mt-4 max-w-md rounded-2xl border border-[#ebdce3] bg-[#fffdfc] px-4 py-2.5 text-center text-sm font-semibold text-[#543b46]">
            <span>{speech}</span>
            <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-r border-b border-[#ebdce3] bg-[#fffdfc]" />
          </div>

          {/* Calm Paper Cushion Arena */}
          <div className="relative mt-3 flex flex-col items-center justify-center rounded-[18px] border border-[#efe2e8] bg-gradient-to-b from-[#fdf8fa] to-[#f6f1f8] py-5 select-none">
            <div className="pointer-events-none absolute bottom-6 h-10 w-48 rounded-full bg-[#efdbe5]/75 blur-[2px]" />

            {/* Subtle SVG Floating Hearts & Sparkles */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {particles.map((p) => (
                <span
                  key={p.id}
                  className="animate-heart-rise absolute text-[#d65b87]"
                  style={
                    {
                      left: `${p.x}%`,
                      top: `${p.y}%`,
                      '--dx': `${p.dx}px`,
                      '--rot': `${p.rot}deg`,
                    } as React.CSSProperties
                  }
                >
                  {p.variant === 'heart' ? (
                    <Heart className="h-4 w-4 fill-[#e5739d] text-[#d65b87]" />
                  ) : (
                    <Sparkles className="h-4 w-4 text-[#d19a3b]" />
                  )}
                </span>
              ))}
              {flyingTreat && (
                <span
                  key={flyingTreat.id}
                  className="animate-treat-fly absolute left-1/2 top-1/2 -translate-x-1/2 rounded-full border border-[#ebdce3] bg-white px-3 py-1 text-xs font-bold text-[#c94a76] shadow-sm"
                >
                  + {flyingTreat.name}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handlePet}
              onAnimationEnd={() => setBouncing(false)}
              aria-label={t(UI.tapToPet, lang)}
              className={`pressable relative z-10 cursor-pointer rounded-full p-1 focus:outline-none ${
                bouncing ? 'animate-purr-bounce' : ''
              }`}
            >
              <ChibiCatSvg
                catId={selectedCatId}
                outfit={outfit}
                expression={expression}
                className="h-52 w-52 sm:h-60 sm:w-60"
              />
            </button>

            <div className="relative z-10 -mt-1 flex items-center gap-2">
              <button
                type="button"
                onClick={handlePet}
                className="pressable inline-flex items-center gap-1.5 rounded-full bg-[#c94a76] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#b53d67]"
              >
                <Heart className="h-3.5 w-3.5 fill-white" />
                <span>{t(UI.tapToPet, lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playPurr();
                  triggerMood('cozy', 2200);
                  setSpeech(
                    lang === 'vi'
                      ? 'Rừ rừ rừ... ấm áp quá đi~'
                      : 'Purrrrr... warm and cozy~',
                  );
                }}
                aria-label={t(UI.buddyPurr, lang)}
                className="pressable inline-flex items-center gap-1 rounded-full border border-[#e7d4de] bg-white px-3 py-2 text-xs font-bold text-[#6d4557] hover:bg-[#fcf2f6]"
              >
                <Volume2 className="h-3.5 w-3.5 text-[#c94a76]" strokeWidth={1.9} />
                <span>{t(UI.buddyPurr, lang)}</span>
              </button>
            </div>
          </div>

          {/* Disciplined Single-Tone Affection Meter */}
          <div className="mt-4 rounded-2xl border border-[#efe2e8] bg-[#faf5f7] px-3.5 py-2.5">
            <div className="flex items-center justify-between text-xs font-bold text-[#6b4f5c]">
              <span className="inline-flex items-center gap-1.5">
                <Heart className="h-3.5 w-3.5 fill-[#c94a76] text-[#c94a76]" />
                {t(UI.petCountLabel, lang)}
              </span>
              <span className="tabular-nums">
                {points} · {t(UI.level, lang)} {level}/10
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#eedce4]">
              <div
                className="h-full rounded-full bg-[#c94a76] transition-[width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                style={{ width: `${Math.max(8, progress)}%` }}
              />
            </div>
          </div>
        </section>

        {/* Right Column */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          {/* Holiday Treats */}
          <section className="stationery-card rounded-[22px] p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-[#453039]">
                {t(UI.feedTreatsTitle, lang)}
              </h3>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  onNavigate('cafe');
                }}
                className="pressable text-xs font-bold text-[#c94a76] underline-offset-2 hover:underline"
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
                  className="pressable hover-lift flex flex-col items-start justify-between rounded-2xl border border-[#ebdce3] bg-[#fffdfc] p-3 text-left"
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="text-xl leading-none">{treat.emoji}</span>
                    <span className="rounded-full bg-[#fcebf1] px-2 py-0.5 text-[11px] font-bold tabular-nums text-[#b53e68]">
                      +{treat.hearts}
                    </span>
                  </div>
                  <span className="mt-2 line-clamp-2 text-xs leading-snug font-bold text-[#453039]">
                    {t(treat.name, lang)}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Invite a Kitty */}
          <section className="stationery-card flex-1 rounded-[22px] p-4 sm:p-5">
            <h3 className="font-display mb-3 text-lg font-semibold text-[#453039]">
              {t(UI.chooseKitty, lang)}
            </h3>

            {/* Flagship Mew Mew Banner */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playMewMew();
                onSelectCat(mascotCat.id);
              }}
              className={`pressable mb-2.5 flex w-full items-center gap-3 rounded-2xl border px-3 py-2 text-left ${
                selectedCatId === mascotCat.id
                  ? 'border-[#c94a76] bg-[#fdf3f7]'
                  : 'border-[#ebdce3] bg-[#fffdfc] hover:border-[#d9b8c7]'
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
                  <span className="font-display text-base font-semibold text-[#453039]">
                    {t(mascotCat.name, lang)}
                  </span>
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-[#fdf4df] px-2 py-0.5 text-[10px] font-bold text-[#946416] ring-1 ring-[#efd79d]">
                    <Crown className="h-2.5 w-2.5" />
                    {t(UI.mascotBadge, lang)}
                  </span>
                </div>
                <p className="truncate text-[11px] font-semibold text-[#7d616e]">
                  {t(mascotCat.role, lang)} · {t(UI.level, lang)}{' '}
                  {getAffectionLevel(affection[mascotCat.id] ?? 0).level}
                </p>
              </div>
            </button>

            {/* 6 Café Friends */}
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
                    className={`pressable flex flex-col items-center rounded-2xl border p-1.5 ${
                      isSelected
                        ? 'border-[#c94a76] bg-[#fdf3f7]'
                        : 'border-[#ebdce3] bg-[#fffdfc] hover:border-[#d9b8c7]'
                    }`}
                  >
                    <ChibiCatSvg
                      catId={c.id}
                      outfit={outfits[c.id]}
                      expression={isSelected ? 'wink' : 'happy'}
                      animated={false}
                      className="h-13 w-13 sm:h-14 sm:w-14"
                    />
                    <span className="mt-0.5 text-xs font-bold text-[#453039]">
                      {t(c.name, lang)}
                    </span>
                    <span className="text-[10px] font-semibold tabular-nums text-[#8e717e]">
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
