import React, { useState } from 'react';
import { Coffee, Heart, Image as ImageIcon, Sparkles, X } from 'lucide-react';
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
      {/* Quick Section Jump Pills for Mobile */}
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
        <a
          href="#cafe-baristas"
          className="stationery-pill shrink-0 rounded-full px-3.5 py-1.5 text-xs font-extrabold text-[#7d4e66] transition hover:bg-[#ffe8f2]"
        >
          🐱 {t(UI.cafeHeading, lang)}
        </a>
        <a
          href="#cafe-menu"
          className="stationery-pill shrink-0 rounded-full px-3.5 py-1.5 text-xs font-extrabold text-[#5a6c94] transition hover:bg-[#efeaff]"
        >
          🍰 {t(UI.menuHeading, lang)}
        </a>
        <a
          href="#cafe-gallery"
          className="stationery-pill shrink-0 rounded-full px-3.5 py-1.5 text-xs font-extrabold text-[#3b836f] transition hover:bg-[#e3faf4]"
        >
          🖼️ {t(UI.galleryHeading, lang)}
        </a>
      </div>

      {/* 1. Meet Our Holiday Baristas */}
      <section id="cafe-baristas" className="scroll-mt-24 space-y-3">
        <div className="px-1">
          <h2 className="font-display text-2xl font-extrabold text-[#5b414c]">
            🐱 {t(UI.cafeHeading, lang)}
          </h2>
          <p className="text-xs font-semibold text-[#8c6b79] sm:text-sm">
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
                className="stationery-card flex flex-col justify-between rounded-[26px] p-4 transition hover:-translate-y-0.5"
              >
                <div>
                  <div
                    className="relative flex flex-col items-center rounded-2xl border border-white/80 py-2"
                    style={{ backgroundColor: cat.badgeBg }}
                  >
                    {cat.isMascot && (
                      <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-[#ffe17d] px-2.5 py-0.5 text-[10px] font-extrabold text-[#7d4e08] shadow-2xs">
                        👑 {t(UI.mascotBadge, lang)}
                      </span>
                    )}
                    <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-extrabold text-[#c75285] shadow-2xs">
                      <Heart className="h-3 w-3 fill-[#ff82b5] text-[#ff82b5]" />
                      {t(UI.level, lang)} {level}
                    </span>
                    <ChibiCatSvg
                      catId={cat.id}
                      outfit={outfits[cat.id]}
                      expression="happy"
                      className="h-36 w-36"
                    />
                  </div>

                  <div className="mt-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-extrabold text-[#5b414c]">
                        {t(cat.name, lang)}
                      </h3>
                      <span className="rounded-full bg-[#f4eeff] px-2.5 py-0.5 text-[11px] font-bold text-[#6e55b5]">
                        {t(cat.role, lang)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-bold text-[#b8678c]">
                      ✨ {t(cat.personality, lang)}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#6f5260]">
                      {t(cat.bio, lang)}
                    </p>
                    <p className="mt-2 rounded-xl bg-[#fff6fa] px-2.5 py-1.5 text-[11px] font-bold text-[#8c5a72]">
                      ☕ {t(UI.favoriteTreat, lang)}: {t(cat.favoriteTreat, lang)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playTap();
                    onVisitCatInLounge(cat.id);
                  }}
                  className="mt-3.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#ff93bf] to-[#f47cac] py-2 text-xs font-extrabold text-white shadow-xs transition hover:brightness-105 active:scale-95"
                >
                  <Heart className="h-3.5 w-3.5 fill-white" />
                  <span>{t(UI.visitInLounge, lang)}</span>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2. Seasonal Winter Patisserie Menu */}
      <section id="cafe-menu" className="stationery-card scroll-mt-24 rounded-[30px] p-4 sm:p-6">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#5b414c]">
              🍰 {t(UI.menuHeading, lang)}
            </h2>
            <p className="text-xs font-semibold text-[#8c6b79] sm:text-sm">
              {t(UI.menuSub, lang)}
            </p>
          </div>
          <Coffee className="hidden h-7 w-7 shrink-0 text-[#d88eb0] sm:block" />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CAFE_TREATS.map((treat) => (
            <div
              key={treat.id}
              style={{ backgroundColor: treat.cardColor }}
              className="flex flex-col justify-between rounded-2xl border-2 border-white p-3.5 shadow-xs ring-1 ring-[#f3d4e4]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl shadow-2xs">
                    {treat.emoji}
                  </span>
                  <div className="flex flex-col items-end gap-1">
                    <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#b45581]">
                      {t(treat.tag, lang)}
                    </span>
                    <span className="text-xs font-extrabold text-[#df5b93]">
                      +{treat.hearts} 💗
                    </span>
                  </div>
                </div>
                <h3 className="font-display mt-2.5 text-base font-extrabold text-[#5b414c]">
                  {t(treat.name, lang)}
                </h3>
                <p className="mt-1 text-xs leading-relaxed font-medium text-[#755765]">
                  {t(treat.desc, lang)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  onServeTreatInLounge(treat.id);
                }}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#f2c6dc] bg-white py-2 text-xs font-extrabold text-[#a74773] transition hover:bg-[#ffeaf3] active:scale-95"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#f0a843]" />
                <span>{t(UI.serveTreat, lang)}</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Collectible Winter Postcard Gallery */}
      <section id="cafe-gallery" className="scroll-mt-24 space-y-3">
        <div className="px-1">
          <h2 className="font-display text-2xl font-extrabold text-[#5b414c]">
            🖼️ {t(UI.galleryHeading, lang)}
          </h2>
          <p className="text-xs font-semibold text-[#8c6b79] sm:text-sm">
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
              className="washi-tape stationery-card group flex flex-col overflow-visible rounded-[26px] p-3 text-left transition hover:-translate-y-1 active:scale-[0.99]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-[#f5d8e7]">
                <img
                  src={card.src}
                  alt={t(card.title, lang)}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-[#744e61] shadow-xs backdrop-blur-xs">
                  <ImageIcon className="h-3.5 w-3.5" />
                  {lang === 'en' ? 'Zoom' : 'Phóng to'}
                </span>
              </div>

              <div className="mt-3 px-1">
                <h3 className="font-display text-lg font-extrabold text-[#5b414c]">
                  {t(card.title, lang)}
                </h3>
                <p className="mt-1 text-xs leading-relaxed font-medium text-[#7a5a68]">
                  {t(card.caption, lang)}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {card.cats.map((cid) => (
                    <span
                      key={cid}
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-bold text-[#6e4b5c]"
                      style={{ backgroundColor: CAT_MAP[cid].badgeBg }}
                    >
                      🐾 {t(CAT_MAP[cid].name, lang)}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Postcard Lightbox Modal */}
      {lightboxCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#412835]/65 p-4 backdrop-blur-xs"
          onClick={() => setLightboxCard(null)}
        >
          <div
            className="animate-pop-in stationery-card relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[28px] p-3.5 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxCard(null)}
              aria-label={t(UI.close, lang)}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#6b4658] shadow-md transition hover:bg-[#ffe8f2]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxCard.src}
              alt={t(lightboxCard.title, lang)}
              className="w-full rounded-[20px] object-cover"
            />
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-xl font-extrabold text-[#5b414c]">
                {t(lightboxCard.title, lang)}
              </h3>
              <p className="mt-1 text-sm leading-relaxed font-medium text-[#755563]">
                {t(lightboxCard.caption, lang)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
