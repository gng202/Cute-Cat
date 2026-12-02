import React, { useMemo, useState } from 'react';
import { Check, Lock, Mail, RotateCcw, Shuffle, Sparkles } from 'lucide-react';
import { ChibiCatSvg } from '../components/ChibiCatSvg';
import { ACCESSORIES, CAT_MAP, CATS } from '../data/cafeData';
import { t, UI } from '../data/i18n';
import type { AccessorySlot, CatExpression, CatId, CatOutfit, Lang, RoomId } from '../types';
import { audioEngine } from '../utils/audio';

interface BoutiqueRoomProps {
  lang: Lang;
  selectedCatId: CatId;
  outfits: Record<CatId, CatOutfit>;
  unlockedAccessories: Set<string>;
  onSelectCat: (id: CatId) => void;
  onSetAccessory: (catId: CatId, slot: AccessorySlot, itemId: string) => void;
  onSetOutfit: (catId: CatId, outfit: CatOutfit) => void;
  onResetOutfit: (catId: CatId) => void;
  onNavigate: (room: RoomId) => void;
}

const SLOTS: { id: AccessorySlot; emoji: string }[] = [
  { id: 'hat', emoji: '🎅' },
  { id: 'scarf', emoji: '🧣' },
  { id: 'face', emoji: '🌸' },
  { id: 'prop', emoji: '☕' },
  { id: 'aura', emoji: '✨' },
];

const EXPRESSIONS: CatExpression[] = ['happy', 'blush', 'wink', 'sparkle', 'cozy'];

export const BoutiqueRoom: React.FC<BoutiqueRoomProps> = ({
  lang,
  selectedCatId,
  outfits,
  unlockedAccessories,
  onSelectCat,
  onSetAccessory,
  onSetOutfit,
  onResetOutfit,
  onNavigate,
}) => {
  const [activeSlot, setActiveSlot] = useState<AccessorySlot>('hat');
  const [expression, setExpression] = useState<CatExpression>('happy');
  const [popAnim, setPopAnim] = useState(false);

  const cat = CAT_MAP[selectedCatId];
  const outfit = outfits[selectedCatId];

  const itemsInSlot = useMemo(
    () => ACCESSORIES.filter((item) => item.slot === activeSlot),
    [activeSlot],
  );

  const triggerPop = () => {
    setPopAnim(false);
    window.requestAnimationFrame(() => setPopAnim(true));
  };

  const handleEquip = (slot: AccessorySlot, itemId: string) => {
    audioEngine.playTap();
    onSetAccessory(selectedCatId, slot, itemId);
    triggerPop();
  };

  const handleRandomize = () => {
    audioEngine.playTreat();
    const pick = (slot: AccessorySlot) => {
      const pool = ACCESSORIES.filter(
        (a) => a.slot === slot && unlockedAccessories.has(`${a.slot}:${a.id}`),
      );
      return pool[Math.floor(Math.random() * pool.length)]?.id ?? 'none';
    };
    onSetOutfit(selectedCatId, {
      hat: pick('hat'),
      scarf: pick('scarf'),
      face: pick('face'),
      prop: pick('prop'),
      aura: pick('aura'),
    });
    triggerPop();
  };

  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <section className="stationery-card rounded-[26px] px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#5b414c]">
              🎀 {t(UI.boutiqueHeading, lang)}
            </h2>
            <p className="night-muted text-xs font-semibold text-[#8c6b79] sm:text-sm">
              {t(UI.boutiqueSub, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              audioEngine.playTap();
              onNavigate('cards');
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#a68cf7] to-[#8d71e8] px-3.5 py-2 text-xs font-extrabold text-white shadow-sm transition hover:brightness-105 active:scale-95"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>{t(UI.makeCardWithCat, lang)}</span>
          </button>
        </div>

        {/* Cat Selector Strip */}
        <div className="no-scrollbar mt-3 flex items-center gap-2 overflow-x-auto pb-1">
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
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-extrabold transition active:scale-95 ${
                  active
                    ? 'border-[#ff8ebb] bg-[#ffe7f2] text-[#a33b6d] shadow-2xs'
                    : 'border-[#f4dbe7] bg-white text-[#7e5e6d] hover:border-[#e6b9cf]'
                }`}
              >
                <span
                  className="inline-block h-3 w-3 rounded-full border border-[#664652]/30"
                  style={{ backgroundColor: c.coatColor }}
                />
                <span>{t(c.name, lang)}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Studio Grid — Sticky Preview on Phone! */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Live Mirror Preview */}
        <section className="stationery-card sticky-mirror-surface sticky top-[104px] z-20 rounded-[28px] p-3.5 shadow-md sm:p-5 lg:top-24 lg:col-span-5 lg:self-start">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-[#ffe8f2] px-3 py-1 text-xs font-extrabold text-[#b84b7d]">
              ✨ {t(cat.name, lang)}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleRandomize}
                className="inline-flex items-center gap-1 rounded-full border border-[#f2c6dc] bg-[#fff5fa] px-2.5 py-1 text-[11px] font-extrabold text-[#ad4878] transition hover:bg-[#ffe4f0] active:scale-95"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>{t(UI.randomize, lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  onResetOutfit(selectedCatId);
                  triggerPop();
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[#e3d7f7] bg-[#f7f3ff] px-2.5 py-1 text-[11px] font-extrabold text-[#745aa8] transition hover:bg-[#ece4ff] active:scale-95"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{t(UI.resetOutfit, lang)}</span>
              </button>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-center rounded-[22px] border-2 border-dashed border-[#f3d1e3] bg-gradient-to-b from-[#fff8fb] via-[#f5f0ff] to-[#e9faf5] py-2 sm:py-5">
            <div
              onAnimationEnd={() => setPopAnim(false)}
              className={popAnim ? 'animate-purr-bounce' : ''}
            >
              <ChibiCatSvg
                catId={selectedCatId}
                outfit={outfit}
                expression={expression}
                className="h-44 w-44 sm:h-60 sm:w-60"
              />
            </div>
          </div>

          {/* Expression Switcher */}
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className="night-muted shrink-0 text-[11px] font-extrabold text-[#9b7688]">
              {t(UI.expressionLabel, lang)}:
            </span>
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
                    ? 'bg-[#ff8ebb] text-white shadow-2xs'
                    : 'bg-[#fff2f8] text-[#8d6478] hover:bg-[#ffe4f0]'
                }`}
              >
                {t(UI.expressions[exp], lang)}
              </button>
            ))}
          </div>
        </section>

        {/* Wardrobe Picker */}
        <section className="stationery-card rounded-[28px] p-4 sm:p-5 lg:col-span-7">
          {/* Category Tabs */}
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-2">
            {SLOTS.map((slot) => {
              const active = slot.id === activeSlot;
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => {
                    audioEngine.playTap();
                    setActiveSlot(slot.id);
                  }}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-2xl border-2 px-3.5 py-2 text-xs font-extrabold transition active:scale-95 ${
                    active
                      ? 'border-[#ff8ebb] bg-gradient-to-r from-[#ffe8f2] to-[#f1eaff] text-[#6d3d56] shadow-2xs'
                      : 'border-[#f5dfe9] bg-white text-[#8c6b79] hover:border-[#e6bfd4]'
                  }`}
                >
                  <span>{slot.emoji}</span>
                  <span>{t(UI.slots[slot.id], lang)}</span>
                </button>
              );
            })}
          </div>

          {/* Items Grid */}
          <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {itemsInSlot.map((item) => {
              const isUnlocked = unlockedAccessories.has(`${item.slot}:${item.id}`);
              const isEquipped = outfit[item.slot] === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (!isUnlocked) {
                      audioEngine.playTap();
                      onNavigate('advent');
                      return;
                    }
                    handleEquip(item.slot, item.id);
                  }}
                  className={`relative flex flex-col items-center justify-center rounded-2xl border-2 p-3 text-center transition active:scale-95 ${
                    !isUnlocked
                      ? 'border-dashed border-[#e8cfe0] bg-[#faf4f8] text-[#9b7b8b]'
                      : isEquipped
                        ? 'border-[#ff8ebb] bg-gradient-to-b from-[#fff0f7] to-[#f3ecff] shadow-sm'
                        : 'border-[#f4dce8] bg-white hover:-translate-y-0.5 hover:border-[#eab6cf]'
                  }`}
                >
                  {isEquipped && (
                    <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#ff8ebb] text-white shadow-2xs">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                  )}

                  {!isUnlocked && (
                    <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#f0dfea] text-[#966f83]">
                      <Lock className="h-3 w-3" />
                    </span>
                  )}

                  <span className={`text-3xl ${!isUnlocked ? 'opacity-50 grayscale' : ''}`}>
                    {item.emoji}
                  </span>
                  <span className="mt-1.5 text-xs font-extrabold text-[#5b414c]">
                    {t(item.name, lang)}
                  </span>

                  {!isUnlocked && item.unlockAdventDay && (
                    <span className="mt-1 inline-flex items-center gap-0.5 rounded-full bg-[#ffeaf3] px-2 py-0.5 text-[10px] font-extrabold text-[#b85582]">
                      <Sparkles className="h-2.5 w-2.5" />
                      {t(UI.unlockAtDay, lang)} {item.unlockAdventDay}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#f2d6e6] bg-[#fff8fb] px-3.5 py-2.5 text-xs">
            <span className="font-semibold text-[#8c6b79]">
              🎁 {lang === 'en' ? 'Want rare holiday items?' : 'Muốn mở thêm phụ kiện Noel hiếm?'}
            </span>
            <button
              type="button"
              onClick={() => {
                audioEngine.playTap();
                onNavigate('advent');
              }}
              className="font-extrabold text-[#c44e82] hover:underline"
            >
              {t(UI.goToAdvent, lang)}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
