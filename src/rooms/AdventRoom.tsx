import React, { useMemo, useState } from 'react';
import { Check, Gift, KeyRound, Lock, Mail, Shirt, Sparkles, X } from 'lucide-react';
import { ChibiCatSvg } from '../components/ChibiCatSvg';
import { ADVENT_DAYS, CAT_MAP, getAccessoryById, getStickerById } from '../data/cafeData';
import { t, UI } from '../data/i18n';
import { getUnlockedAdventMaxDay } from '../hooks/useCafeState';
import type { AdventDay, CatId, CatOutfit, Lang, PlayroomTab, RoomId } from '../types';
import { audioEngine } from '../utils/audio';

interface AdventRoomProps {
  lang: Lang;
  openedDays: number[];
  santasKey: boolean;
  outfits: Record<CatId, CatOutfit>;
  onToggleSantasKey: () => void;
  onOpenDay: (day: number) => boolean;
  onShowToast: (msg: string) => void;
  onNavigate: (room: RoomId, playroomTab?: PlayroomTab) => void;
}

export const AdventRoom: React.FC<AdventRoomProps> = ({
  lang,
  openedDays,
  santasKey,
  outfits,
  onToggleSantasKey,
  onOpenDay,
  onShowToast,
  onNavigate,
}) => {
  const [activeDay, setActiveDay] = useState<AdventDay | null>(null);
  const maxNaturalDay = useMemo(() => getUnlockedAdventMaxDay(new Date()), []);

  const openedSet = useMemo(() => new Set(openedDays), [openedDays]);
  const progressPct = Math.round((openedDays.length / 25) * 100);

  const handleTapDay = (entry: AdventDay) => {
    const canOpen = santasKey || entry.day <= maxNaturalDay || openedSet.has(entry.day);
    if (!canOpen) {
      audioEngine.playTap();
      onShowToast(t(UI.lockedToast, lang));
      return;
    }

    const isFirstTime = onOpenDay(entry.day);
    if (isFirstTime) {
      audioEngine.playUnwrap();
    } else {
      audioEngine.playTap();
    }
    setActiveDay(entry);
  };

  const renderRewardDetails = (entry: AdventDay) => {
    if (entry.reward.type === 'accessory') {
      const acc = getAccessoryById(entry.reward.id);
      if (!acc) return null;
      return (
        <div className="rounded-2xl border-2 border-[#f4cde0] bg-[#fff5fa] p-3.5">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl shadow-xs">
              {acc.emoji}
            </span>
            <div className="min-w-0 flex-1 text-left">
              <p className="text-[11px] font-bold tracking-wide text-[#bf5c8a] uppercase">
                {t(UI.adventRewardLabel, lang)} • {t(UI.slots[acc.slot], lang)}
              </p>
              <p className="font-display text-base font-extrabold text-[#5b414c]">
                {t(acc.name, lang)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setActiveDay(null);
              onNavigate('playroom', 'boutique');
            }}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff8ebb] to-[#f479ac] py-2 text-xs font-extrabold text-white shadow-sm transition hover:brightness-105 active:scale-95"
          >
            <Shirt className="h-4 w-4" />
            <span>{t(UI.tryInBoutique, lang)}</span>
          </button>
        </div>
      );
    }

    if (entry.reward.type === 'sticker') {
      const st = getStickerById(entry.reward.id);
      if (!st) return null;
      return (
        <div className="rounded-2xl border-2 border-[#d9ccfc] bg-[#f5f0ff] p-3.5">
          <div className="flex items-center gap-3">
            <span
              className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl shadow-xs"
              style={{ backgroundColor: st.color }}
            >
              {st.emoji}
            </span>
            <div className="min-w-0 flex-1 text-left">
              <p className="text-[11px] font-bold tracking-wide text-[#7c5ec2] uppercase">
                {t(UI.adventRewardLabel, lang)} • Sticker
              </p>
              <p className="font-display text-base font-extrabold text-[#5b414c]">
                {t(st.name, lang)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setActiveDay(null);
              onNavigate('cards');
            }}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#a68cf7] to-[#8f74e8] py-2 text-xs font-extrabold text-white shadow-sm transition hover:brightness-105 active:scale-95"
          >
            <Mail className="h-4 w-4" />
            <span>{t(UI.useInCards, lang)}</span>
          </button>
        </div>
      );
    }

    return (
      <div className="rounded-2xl border-2 border-[#b7ecdf] bg-[#edfcf7] p-3.5">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl shadow-xs">
            💗
          </span>
          <div className="min-w-0 flex-1 text-left">
            <p className="text-[11px] font-bold tracking-wide text-[#3b9880] uppercase">
              {t(UI.adventRewardLabel, lang)}
            </p>
            <p className="font-display text-base font-extrabold text-[#5b414c]">
              {t(entry.reward.label, lang)}
            </p>
            <p className="text-xs font-semibold text-[#649689]">{t(UI.claimedHearts, lang)}</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Header & Santa's Magic Key Control */}
      <section className="stationery-card rounded-[28px] p-4 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ffe6f1] px-3 py-1 text-xs font-extrabold text-[#c74f82]">
              <Gift className="h-3.5 w-3.5" />
              <span>
                {t(UI.openedCount, lang)}: {openedDays.length} / 25
              </span>
            </div>
            <h2 className="font-display mt-2 text-2xl font-extrabold text-[#5b414c] sm:text-3xl">
              {t(UI.adventHeading, lang)}
            </h2>
            <p className="mt-0.5 text-xs font-semibold text-[#8c6b79] sm:text-sm">
              {t(UI.adventSub, lang)}
            </p>
          </div>

          {/* Santa's Key Toggle Card */}
          <button
            type="button"
            onClick={() => {
              audioEngine.playTap();
              onToggleSantasKey();
            }}
            className={`flex items-center justify-between gap-3 rounded-2xl border-2 p-3 text-left transition active:scale-[0.98] sm:min-w-[260px] ${
              santasKey
                ? 'border-[#f5c768] bg-gradient-to-r from-[#fff8e0] to-[#ffeaf4] shadow-sm'
                : 'border-[#f0d5e4] bg-white/90 hover:border-[#e6b8d0]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  santasKey ? 'bg-[#ffe07d] text-[#8a5713]' : 'bg-[#f8eaf2] text-[#a0788b]'
                }`}
              >
                <KeyRound className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-[#5b414c]">{t(UI.santasKeyLabel, lang)}</p>
                <p className="text-[11px] font-semibold text-[#8c6b79]">{t(UI.santasKeyHint, lang)}</p>
              </div>
            </div>
            <span
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                santasKey ? 'bg-[#f4b64c]' : 'bg-[#e3cfd9]'
              }`}
            >
              <span
                className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform ${
                  santasKey ? 'translate-x-5.5' : 'translate-x-1'
                }`}
              />
            </span>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#ffe8f2]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#ff8ebb] via-[#c7a9ff] to-[#84e3cc] transition-all duration-500"
            style={{ width: `${Math.max(4, progressPct)}%` }}
          />
        </div>
      </section>

      {/* 25 Gift Parcels Grid */}
      <section className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 sm:gap-3.5">
        {ADVENT_DAYS.map((entry) => {
          const isOpened = openedSet.has(entry.day);
          const isAvailable = santasKey || entry.day <= maxNaturalDay;
          const isSpecial25 = entry.day === 25;

          return (
            <button
              key={entry.day}
              type="button"
              onClick={() => handleTapDay(entry)}
              style={{
                backgroundColor: isOpened ? '#ffffff' : entry.boxColor,
              }}
              className={`group relative flex aspect-[1/1.08] flex-col items-center justify-between overflow-hidden rounded-[22px] border-2 p-2.5 text-center transition duration-200 active:scale-95 ${
                isSpecial25
                  ? 'col-span-3 aspect-auto flex-row justify-between border-[#f3c261] px-5 py-4 sm:col-span-5'
                  : isOpened
                    ? 'border-[#b9ebd9] shadow-xs'
                    : isAvailable
                      ? 'border-white shadow-md shadow-[#e9b6cf]/35 ring-2 ring-[#ffb7d5]/70 hover:-translate-y-1'
                      : 'border-white/70 opacity-80'
              }`}
            >
              {/* Decorative Gift Ribbon Cross (unopened regular boxes) */}
              {!isOpened && !isSpecial25 && (
                <>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 w-2.5 -translate-x-1/2 opacity-30"
                    style={{ backgroundColor: entry.ribbonColor }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 opacity-30"
                    style={{ backgroundColor: entry.ribbonColor }}
                  />
                </>
              )}

              {/* Day Badge */}
              <div className="relative z-10 flex w-full items-center justify-between">
                <span
                  className="rounded-full px-2 py-0.5 text-[11px] font-extrabold text-white shadow-xs"
                  style={{ backgroundColor: entry.ribbonColor }}
                >
                  {t(UI.dayLabel, lang)} {entry.day}
                </span>
                {isOpened ? (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#9ce5cf] text-[#286655]">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </span>
                ) : !isAvailable ? (
                  <Lock className="h-3.5 w-3.5 text-[#9c788a]" />
                ) : (
                  <Sparkles className="animate-sparkle h-3.5 w-3.5 text-[#e6a43b]" />
                )}
              </div>

              {/* Center Icon */}
              <div className="relative z-10 my-1 flex flex-col items-center">
                <span
                  className={`transition-transform duration-200 group-hover:scale-110 ${
                    isSpecial25 ? 'text-4xl' : 'text-3xl sm:text-4xl'
                  }`}
                >
                  {isOpened || isAvailable ? entry.emoji : '🎀'}
                </span>
                {isSpecial25 && (
                  <span className="font-display mt-1 text-base font-extrabold text-[#5b414c]">
                    {t(entry.title, lang)}
                  </span>
                )}
              </div>

              {/* Footer Status Pill */}
              <span
                className={`relative z-10 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                  isOpened
                    ? 'bg-[#e6faf3] text-[#35856f]'
                    : isAvailable
                      ? 'bg-white/95 text-[#c75285]'
                      : 'bg-white/75 text-[#8c6b79]'
                }`}
              >
                {isOpened
                  ? t(UI.openedBadge, lang)
                  : isAvailable
                    ? t(UI.readyToOpen, lang)
                    : `${t(UI.lockedUntil, lang)} ${entry.day}`}
              </span>
            </button>
          );
        })}
      </section>

      {/* Unwrap Celebration Modal */}
      {activeDay && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#4a2f3d]/45 p-4 backdrop-blur-xs"
          onClick={() => setActiveDay(null)}
        >
          <div
            className="animate-pop-in stationery-card relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-[32px] p-5 text-center sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveDay(null)}
              aria-label={t(UI.close, lang)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#fff0f6] text-[#8c6276] transition hover:bg-[#ffe1ee]"
            >
              <X className="h-5 w-5" />
            </button>

            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold text-white shadow-xs"
              style={{ backgroundColor: activeDay.ribbonColor }}
            >
              <span>{activeDay.emoji}</span>
              <span>
                {t(UI.adventModalTitle, lang)} {activeDay.day} • {t(activeDay.title, lang)}
              </span>
            </span>

            <div className="mx-auto mt-2 flex flex-col items-center">
              <ChibiCatSvg
                catId={activeDay.catId}
                outfit={outfits[activeDay.catId]}
                expression="sparkle"
                className="h-40 w-40"
              />
              <span className="-mt-2 rounded-full bg-[#ffe8f2] px-3 py-0.5 text-xs font-extrabold text-[#b84c7c]">
                {t(CAT_MAP[activeDay.catId].name, lang)}
              </span>
            </div>

            <div className="mt-4 rounded-2xl border border-[#f5d5e6] bg-[#fff9fc] p-4">
              <p className="text-[11px] font-extrabold tracking-wider text-[#b67594] uppercase">
                ✨ {t(UI.adventFortuneLabel, lang)}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed font-bold text-[#5b414c]">
                “{t(activeDay.fortune, lang)}”
              </p>
            </div>

            <div className="mt-3.5">{renderRewardDetails(activeDay)}</div>
          </div>
        </div>
      )}
    </div>
  );
};
