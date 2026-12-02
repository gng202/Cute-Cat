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

const SLOTS: AccessorySlot[] = ['hat', 'scarf', 'face', 'prop', 'aura'];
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
      <section className="stationery-card rounded-[22px] px-4 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#453039]">
              {t(UI.boutiqueHeading, lang)}
            </h2>
            <p className="night-muted mt-0.5 text-xs font-semibold text-[#755b66] sm:text-sm">
              {t(UI.boutiqueSub, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              audioEngine.playTap();
              onNavigate('cards');
            }}
            className="pressable inline-flex items-center gap-1.5 rounded-full bg-[#c94a76] px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#b53d67]"
          >
            <Mail className="h-3.5 w-3.5" strokeWidth={1.9} />
            <span>{t(UI.makeCardWithCat, lang)}</span>
          </button>
        </div>

        <div className="no-scrollbar mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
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
                className={`pressable inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${
                  active
                    ? 'border-[#c94a76] bg-[#fcebf1] text-[#b33c66]'
                    : 'border-[#ebdce3] bg-white text-[#6e5460]'
                }`}
              >
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full border border-[#5c3f4b]/25"
                  style={{ backgroundColor: c.coatColor }}
                />
                <span>{t(c.name, lang)}</span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Sticky Live Mirror Preview */}
        <section className="stationery-card sticky-mirror-surface sticky top-[102px] z-20 rounded-[22px] p-3.5 sm:p-5 lg:top-24 lg:col-span-5 lg:self-start">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-[#fcebf1] px-3 py-1 text-xs font-bold text-[#b33c66]">
              {t(cat.name, lang)}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleRandomize}
                className="pressable inline-flex items-center gap-1 rounded-full border border-[#e7d4de] bg-white px-2.5 py-1 text-[11px] font-bold text-[#6d4557] hover:bg-[#fcf2f6]"
              >
                <Shuffle className="h-3.5 w-3.5" strokeWidth={1.9} />
                <span>{t(UI.randomize, lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  onResetOutfit(selectedCatId);
                  triggerPop();
                }}
                className="pressable inline-flex items-center gap-1 rounded-full border border-[#e7d4de] bg-white px-2.5 py-1 text-[11px] font-bold text-[#6d4557] hover:bg-[#fcf2f6]"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.9} />
                <span>{t(UI.resetOutfit, lang)}</span>
              </button>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-center rounded-[18px] border border-[#efe2e8] bg-gradient-to-b from-[#fdf8fa] to-[#f6f1f8] py-2 sm:py-5">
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

          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className="night-muted shrink-0 text-[11px] font-bold text-[#8a6d7b]">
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
                className={`pressable shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                  expression === exp
                    ? 'bg-[#c94a76] text-white'
                    : 'border border-[#ebdce3] bg-[#faf5f7] text-[#6e5460]'
                }`}
              >
                {t(UI.expressions[exp], lang)}
              </button>
            ))}
          </div>
        </section>

        {/* Wardrobe Picker */}
        <section className="stationery-card rounded-[22px] p-4 sm:p-5 lg:col-span-7">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-2">
            {SLOTS.map((slot) => {
              const active = slot === activeSlot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    audioEngine.playTap();
                    setActiveSlot(slot);
                  }}
                  className={`pressable shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold ${
                    active
                      ? 'border-[#c94a76] bg-[#c94a76] text-white'
                      : 'border-[#ebdce3] bg-white text-[#6e5460] hover:bg-[#faf2f6]'
                  }`}
                >
                  {t(UI.slots[slot], lang)}
                </button>
              );
            })}
          </div>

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
                  className={`pressable hover-lift relative flex flex-col items-center justify-center rounded-2xl border p-3 text-center ${
                    !isUnlocked
                      ? 'border-dashed border-[#dac4d1] bg-[#f7f0f4] text-[#8a6d7b]'
                      : isEquipped
                        ? 'border-[#c94a76] bg-[#fdf3f7]'
                        : 'border-[#ebdce3] bg-[#fffdfc]'
                  }`}
                >
                  {isEquipped && (
                    <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#c94a76] text-white">
                      <Check className="h-3 w-3 stroke-[2.8]" />
                    </span>
                  )}

                  {!isUnlocked && (
                    <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#ece0e7] text-[#846775]">
                      <Lock className="h-3 w-3" />
                    </span>
                  )}

                  <span className={`text-2xl ${!isUnlocked ? 'opacity-45 grayscale' : ''}`}>
                    {item.emoji}
                  </span>
                  <span className="mt-1.5 text-xs font-bold text-[#453039]">
                    {t(item.name, lang)}
                  </span>

                  {!isUnlocked && item.unlockAdventDay && (
                    <span className="mt-1 inline-flex items-center gap-0.5 rounded-full bg-[#fcebf1] px-2 py-0.5 text-[10px] font-bold text-[#b33c66]">
                      <Sparkles className="h-2.5 w-2.5" />
                      {t(UI.unlockAtDay, lang)} {item.unlockAdventDay}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#ebdce3] bg-[#faf5f7] px-3.5 py-2.5 text-xs">
            <span className="font-semibold text-[#755b66]">
              {lang === 'en' ? 'Want rare holiday items?' : 'Muốn mở thêm phụ kiện Noel hiếm?'}
            </span>
            <button
              type="button"
              onClick={() => {
                audioEngine.playTap();
                onNavigate('advent');
              }}
              className="pressable font-bold text-[#c94a76] hover:underline"
            >
              {t(UI.goToAdvent, lang)}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
