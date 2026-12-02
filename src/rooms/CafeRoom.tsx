import React, { useState } from 'react';
import { Coffee, Crown, Heart, Image as ImageIcon, Sparkles, X } from 'lucide-react';
import { ChibiCatSvg } from '../components/ChibiCatSvg';
import { CAFE_TREATS, CAT_MAP, CATS, GALLERY_POSTCARDS } from '../data/cafeData';
import { t, UI } from '../data/i18n';
import { getAffectionLevel } from '../hooks/useCafeState';
import type { CatId, CatOutfit, GalleryPostcard, Lang } from '../types';
import { audioEngine } from '../utils/audio';

interface CafeRoomProps {
  lang: Lang;
  outfits: Record<CatId, CatOutfit>;
  affection: Record<CatId, number>;
  onVisitCatInLounge: (catId: CatId) => void;
  onServeTreatInLounge: (treatId: string) => void;
}

export const CafeRoom: React.FC<CafeRoomProps> = ({
  lang,
  outfits,
  affection,
  onVisitCatInLounge,
  onServeTreatInLounge,
}) => {
  const [lightboxCard, setLightboxCard] = useState<GalleryPostcard | null>(null);

  return (
    <div className="space-y-6">
      {/* Quick Section Jump Pills */}
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
        <a
          href="#cafe-baristas"
          className="pressable stationery-pill shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#6d4557]"
        >
          {t(UI.cafeHeading, lang)}
        </a>
        <a
          href="#cafe-menu"
          className="pressable stationery-pill shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#6d4557]"
        >
          {t(UI.menuHeading, lang)}
        </a>
        <a
          href="#cafe-gallery"
          className="pressable stationery-pill shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#6d4557]"
        >
          {t(UI.galleryHeading, lang)}
        </a>
      </div>

      {/* 1. Meet Our Holiday Baristas */}
      <section id="cafe-baristas" className="scroll-mt-28 space-y-3">
        <div className="px-0.5">
          <h2 className="font-display text-2xl font-semibold text-[#453039]">
            {t(UI.cafeHeading, lang)}
          </h2>
          <p className="night-muted mt-0.5 text-xs font-semibold text-[#755b66] sm:text-sm">
            {t(UI.cafeSub, lang)}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {CATS.map((cat) => {
            const pts = affection[cat.id] ?? 0;
            const { level } = getAffectionLevel(pts);
            return (
              <article
                key={cat.id}
                className="stationery-card hover-lift flex flex-col justify-between rounded-[22px] p-4"
              >
                <div>
                  <div
                    className="relative flex flex-col items-center rounded-2xl border border-[#efe2e8] py-2.5"
                    style={{ backgroundColor: cat.badgeBg }}
                  >
                    {cat.isMascot && (
                      <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-[#fdf4df] px-2.5 py-0.5 text-[10px] font-bold text-[#946416] ring-1 ring-[#efd79d]">
                        <Crown className="h-3 w-3" />
                        {t(UI.mascotBadge, lang)}
                      </span>
                    )}
                    <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[#b53e68]">
                      <Heart className="h-3 w-3 fill-[#c94a76] text-[#c94a76]" />
                      {t(UI.level, lang)} {level}
                    </span>
                    <ChibiCatSvg
                      catId={cat.id}
                      outfit={outfits[cat.id]}
                      expression="happy"
                      className="h-36 w-36"
                    />
                  </div>

                  <div className="mt-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-[#453039]">
                        {t(cat.name, lang)}
                      </h3>
                      <span className="rounded-full bg-[#f5eef8] px-2.5 py-0.5 text-[11px] font-bold text-[#694d99]">
                        {t(cat.role, lang)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-bold text-[#b85880]">
                      {t(cat.personality, lang)}
                    </p>
                    <p className="night-muted mt-1.5 text-xs leading-relaxed font-medium text-[#694f5c]">
                      {t(cat.bio, lang)}
                    </p>
                    <p className="mt-2.5 rounded-xl border border-[#efe2e8] bg-[#faf5f7] px-2.5 py-1.5 text-[11px] font-bold text-[#755363]">
                      {t(UI.favoriteTreat, lang)}: {t(cat.favoriteTreat, lang)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playTap();
                    onVisitCatInLounge(cat.id);
                  }}
                  className="pressable mt-3.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#c94a76] py-2.5 text-xs font-bold text-white hover:bg-[#b53d67]"
                >
                  <Heart className="h-3.5 w-3.5 fill-white" />
                  <span>{t(UI.visitInLounge, lang)}</span>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2. Winter Patisserie Menu */}
      <section id="cafe-menu" className="stationery-card scroll-mt-28 rounded-[22px] p-4 sm:p-6">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#453039]">
              {t(UI.menuHeading, lang)}
            </h2>
            <p className="night-muted mt-0.5 text-xs font-semibold text-[#755b66] sm:text-sm">
              {t(UI.menuSub, lang)}
            </p>
          </div>
          <Coffee className="hidden h-6 w-6 shrink-0 text-[#b88b9f] sm:block" strokeWidth={1.7} />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CAFE_TREATS.map((treat) => (
            <div
              key={treat.id}
              className="flex flex-col justify-between rounded-2xl border border-[#ebdce3] bg-[#fffdfc] p-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ebdce3] text-2xl"
                    style={{ backgroundColor: treat.cardColor }}
                  >
                    {treat.emoji}
                  </span>
                  <div className="flex flex-col items-end gap-1">
                    <span className="rounded-full bg-[#faf2f6] px-2.5 py-0.5 text-[10px] font-bold text-[#9e4f73]">
                      {t(treat.tag, lang)}
                    </span>
                    <span className="text-xs font-bold tabular-nums text-[#c94a76]">
                      +{treat.hearts} ♥
                    </span>
                  </div>
                </div>
                <h3 className="font-display mt-3 text-base font-semibold text-[#453039]">
                  {t(treat.name, lang)}
                </h3>
                <p className="mt-1 text-xs leading-relaxed font-medium text-[#6f5561]">
                  {t(treat.desc, lang)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  onServeTreatInLounge(treat.id);
                }}
                className="pressable mt-3.5 flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#e7d4de] bg-[#faf5f7] py-2 text-xs font-bold text-[#7a425b] hover:bg-[#f5e7ee]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#c28b2c]" strokeWidth={1.9} />
                <span>{t(UI.serveTreat, lang)}</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Winter Postcard Gallery */}
      <section id="cafe-gallery" className="scroll-mt-28 space-y-3">
        <div className="px-0.5">
          <h2 className="font-display text-2xl font-semibold text-[#453039]">
            {t(UI.galleryHeading, lang)}
          </h2>
          <p className="night-muted mt-0.5 text-xs font-semibold text-[#755b66] sm:text-sm">
            {t(UI.gallerySub, lang)}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2">
          {GALLERY_POSTCARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                audioEngine.playTap();
                setLightboxCard(card);
              }}
              className="washi-tape pressable hover-lift stationery-card group flex flex-col overflow-visible rounded-[22px] p-3 text-left"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[15px] border border-[#efe2e8]">
                <img
                  src={card.src}
                  alt={t(card.title, lang)}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-bold text-[#614351] backdrop-blur-xs">
                  <ImageIcon className="h-3 w-3" />
                  {lang === 'en' ? 'View' : 'Xem'}
                </span>
              </div>

              <div className="mt-3 px-1">
                <h3 className="font-display text-lg font-semibold text-[#453039]">
                  {t(card.title, lang)}
                </h3>
                <p className="night-muted mt-1 text-xs leading-relaxed font-medium text-[#6f5561]">
                  {t(card.caption, lang)}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {card.cats.map((cid) => (
                    <span
                      key={cid}
                      className="rounded-full border border-[#ebdce3] px-2.5 py-0.5 text-[11px] font-bold text-[#5e424f]"
                      style={{ backgroundColor: CAT_MAP[cid].badgeBg }}
                    >
                      {t(CAT_MAP[cid].name, lang)}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#281922]/65 p-4 backdrop-blur-xs"
          onClick={() => setLightboxCard(null)}
        >
          <div
            className="animate-pop-in sheet-scroll stationery-card relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-[24px] !bg-[#fffdfc] p-3.5 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxCard(null)}
              aria-label={t(UI.close, lang)}
              className="pressable absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#ebdce3] bg-white/95 text-[#5b414c] shadow-sm hover:bg-[#faf2f6]"
            >
              <X className="h-4.5 w-4.5" />
            </button>
            <img
              src={lightboxCard.src}
              alt={t(lightboxCard.title, lang)}
              className="w-full rounded-[16px] object-cover"
            />
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-xl font-semibold !text-[#453039]">
                {t(lightboxCard.title, lang)}
              </h3>
              <p className="mt-1 text-sm leading-relaxed font-medium text-[#6b505d]">
                {t(lightboxCard.caption, lang)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
