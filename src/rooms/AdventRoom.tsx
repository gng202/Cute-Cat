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
        <div className="rounded-2xl border border-[#ebdce3] bg-[#faf5f7] p-3.5">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ebdce3] bg-white text-xl">
              {acc.emoji}
            </span>
            <div className="min-w-0 flex-1 text-left">
              <p className="text-[11px] font-bold tracking-wide text-[#b54772] uppercase">
                {t(UI.adventRewardLabel, lang)} · {t(UI.slots[acc.slot], lang)}
              </p>
              <p className="font-display text-base font-semibold text-[#453039]">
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
            className="pressable mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#c94a76] py-2.5 text-xs font-bold text-white hover:bg-[#b53d67]"
          >
            <Shirt className="h-4 w-4" strokeWidth={1.9} />
            <span>{t(UI.tryInBoutique, lang)}</span>
          </button>
        </div>
      );
    }

    if (entry.reward.type === 'sticker') {
      const st = getStickerById(entry.reward.id);
      if (!st) return null;
      return (
        <div className="rounded-2xl border border-[#ebdce3] bg-[#faf5f7] p-3.5">
          <div className="flex items-center gap-3">
            <span
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ebdce3] text-xl"
              style={{ backgroundColor: st.color }}
            >
              {st.emoji}
            </span>
            <div className="min-w-0 flex-1 text-left">
              <p className="text-[11px] font-bold tracking-wide text-[#6b55a8] uppercase">
                {t(UI.adventRewardLabel, lang)} · Sticker
              </p>
              <p className="font-display text-base font-semibold text-[#453039]">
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
            className="pressable mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#c94a76] py-2.5 text-xs font-bold text-white hover:bg-[#b53d67]"
          >
            <Mail className="h-4 w-4" strokeWidth={1.9} />
            <span>{t(UI.useInCards, lang)}</span>
          </button>
        </div>
      );
    }

    return (
      <div className="rounded-2xl border border-[#cfe5dd] bg-[#f4fbf8] p-3.5">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#cfe5dd] bg-white text-[#2f7d68]">
            <Sparkles className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1 text-left">
            <p className="text-[11px] font-bold tracking-wide text-[#2f7d68] uppercase">
              {t(UI.adventRewardLabel, lang)}
            </p>
            <p className="font-display text-base font-semibold text-[#453039]">
              {t(entry.reward.label, lang)}
            </p>
            <p className="text-xs font-semibold text-[#4d8576]">{t(UI.claimedHearts, lang)}</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Header & Santa's Magic Key */}
      <section className="stationery-card rounded-[22px] p-4 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#fcebf1] px-3 py-1 text-xs font-bold text-[#b53e68]">
              <Gift className="h-3.5 w-3.5" strokeWidth={1.9} />
              <span className="tabular-nums">
                {t(UI.openedCount, lang)}: {openedDays.length} / 25
              </span>
            </div>
            <h2 className="font-display mt-2 text-2xl font-semibold text-[#453039] sm:text-3xl">
              {t(UI.adventHeading, lang)}
            </h2>
            <p className="night-muted mt-1 text-xs font-semibold text-[#755b66] sm:text-sm">
              {t(UI.adventSub, lang)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              audioEngine.playTap();
              onToggleSantasKey();
            }}
            className={`pressable flex items-center justify-between gap-3 rounded-2xl border p-3 text-left sm:min-w-[260px] ${
              santasKey
                ? 'border-[#e5c273] bg-[#fdf6e4]'
                : 'border-[#ebdce3] bg-[#fffdfc] hover:border-[#d9b8c7]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                  santasKey ? 'bg-[#f4d689] text-[#784d0b]' : 'bg-[#f6ecf0] text-[#846473]'
                }`}
              >
                <KeyRound className="h-4.5 w-4.5" strokeWidth={1.9} />
              </span>
              <div>
                <p className="text-xs font-bold text-[#453039]">{t(UI.santasKeyLabel, lang)}</p>
                <p className="text-[11px] font-semibold text-[#7a606c]">{t(UI.santasKeyHint, lang)}</p>
              </div>
            </div>
            <span
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 ${
                santasKey ? 'bg-[#c98f2e]' : 'bg-[#dcd0d6]'
              }`}
            >
              <span
                className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow-xs transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                  santasKey ? 'translate-x-5.5' : 'translate-x-1'
                }`}
              />
            </span>
          </button>
        </div>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#eedce4]">
          <div
            className="h-full rounded-full bg-[#c94a76] transition-[width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ width: `${Math.max(4, progressPct)}%` }}
          />
        </div>
      </section>

      {/* 25 Wrapped Parcels */}
      <section className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 sm:gap-3">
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
                backgroundColor: isOpened ? '#fffdfc' : entry.boxColor,
              }}
              className={`pressable hover-lift relative flex aspect-[1/1.06] flex-col items-center justify-between overflow-hidden rounded-[18px] border p-2.5 text-center ${
                isSpecial25
                  ? 'col-span-3 aspect-auto flex-row justify-between border-[#e5bf69] px-5 py-4 sm:col-span-5'
                  : isOpened
                    ? 'border-[#c6e5d9]'
                    : isAvailable
                      ? 'border-[#e0a2bd] shadow-sm'
                      : 'border-[#e8d9e1] opacity-80'
              }`}
            >
              {!isOpened && !isSpecial25 && (
                <>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 w-2 -translate-x-1/2 opacity-22"
                    style={{ backgroundColor: entry.ribbonColor }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 opacity-22"
                    style={{ backgroundColor: entry.ribbonColor }}
                  />
                </>
              )}

              <div className="relative z-10 flex w-full items-center justify-between">
                <span
                  className="rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums text-white"
                  style={{ backgroundColor: entry.ribbonColor }}
                >
                  {t(UI.dayLabel, lang)} {entry.day}
                </span>
                {isOpened ? (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#e4f6ef] text-[#2b7460]">
                    <Check className="h-3 w-3 stroke-[2.8]" />
                  </span>
                ) : !isAvailable ? (
                  <Lock className="h-3.5 w-3.5 text-[#8a6d7b]" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5 text-[#c78d29]" />
                )}
              </div>

              <div className="relative z-10 my-1 flex flex-col items-center">
                <span className={isSpecial25 ? 'text-3xl' : 'text-2xl sm:text-3xl'}>
                  {isOpened || isAvailable ? entry.emoji : '🎁'}
                </span>
                {isSpecial25 && (
                  <span className="font-display mt-1 text-base font-semibold text-[#453039]">
                    {t(entry.title, lang)}
                  </span>
                )}
              </div>

              <span
                className={`relative z-10 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  isOpened
                    ? 'bg-[#e8f6f1] text-[#2b7460]'
                    : isAvailable
                      ? 'bg-white/95 text-[#b53e68]'
                      : 'bg-white/75 text-[#7a606c]'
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#281922]/50 p-4 backdrop-blur-xs"
          onClick={() => setActiveDay(null)}
        >
          <div
            className="animate-pop-in sheet-scroll stationery-card relative max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-[26px] !bg-[#fffdfc] p-5 text-center sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveDay(null)}
              aria-label={t(UI.close, lang)}
              className="pressable absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#ebdce3] bg-white text-[#755b66] hover:bg-[#faf2f6]"
            >
              <X className="h-4 w-4" />
            </button>

            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold text-white"
              style={{ backgroundColor: activeDay.ribbonColor }}
            >
              {t(UI.adventModalTitle, lang)} {activeDay.day} · {t(activeDay.title, lang)}
            </span>

            <div className="mx-auto mt-2 flex flex-col items-center">
              <ChibiCatSvg
                catId={activeDay.catId}
                outfit={outfits[activeDay.catId]}
                expression="sparkle"
                className="h-38 w-38"
              />
              <span className="-mt-1 rounded-full bg-[#fcebf1] px-3 py-0.5 text-xs font-bold text-[#b53e68]">
                {t(CAT_MAP[activeDay.catId].name, lang)}
              </span>
            </div>

            <div className="mt-4 rounded-2xl border border-[#ebdce3] bg-[#faf5f7] p-4">
              <p className="text-[11px] font-bold tracking-wider text-[#9c6980] uppercase">
                {t(UI.adventFortuneLabel, lang)}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed font-semibold text-[#453039]">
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
