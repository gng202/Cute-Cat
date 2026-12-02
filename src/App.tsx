import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Coffee,
  Gift,
  Home,
  Mail,
  Moon,
  Music,
  Pause,
  Play,
  Shirt,
  SkipForward,
  Snowflake,
  Sparkles,
  Sun,
  TreePine,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { FairyLightsBar } from './components/FairyLightsBar';
import { GiftEnvelopeModal } from './components/GiftEnvelopeModal';
import { PeekingMewMew } from './components/PeekingMewMew';
import { SnowfallOverlay } from './components/SnowfallOverlay';
import { t, UI } from './data/i18n';
import {
  getUnlockedAdventMaxDay,
  useCafeState,
  useChristmasCountdown,
} from './hooks/useCafeState';
import { AdventRoom } from './rooms/AdventRoom';
import { BoutiqueRoom } from './rooms/BoutiqueRoom';
import { CafeRoom } from './rooms/CafeRoom';
import { CardStudioRoom } from './rooms/CardStudioRoom';
import { LoungeRoom } from './rooms/LoungeRoom';
import { TreeDecoratorRoom } from './rooms/TreeDecoratorRoom';
import type { CatId, PlayroomTab, RoomId, SharedCardPayload } from './types';
import { audioEngine, type MusicTrack } from './utils/audio';
import { readCardFromHash } from './utils/cardShare';

const ROOM_ITEMS: { id: RoomId; icon: React.FC<{ className?: string }> }[] = [
  { id: 'lounge', icon: Home },
  { id: 'advent', icon: Gift },
  { id: 'cafe', icon: Coffee },
  { id: 'playroom', icon: Sparkles },
  { id: 'cards', icon: Mail },
];

export function App() {
  const {
    state,
    setLang,
    toggleNightMode,
    toggleSnow,
    toggleSfx,
    toggleSantasKey,
    toggleBuddyMinimized,
    selectCat,
    addAffection,
    setCatAccessory,
    setCatOutfit,
    resetCatOutfit,
    openAdventDay,
    setTreeStyle,
    setTreeTopper,
    toggleTreeLights,
    setTreeCat,
    addTreeOrnament,
    removeTreeOrnament,
    undoTreeOrnament,
    clearTreeOrnaments,
    autoDecorateTree,
    unlockedAccessories,
    unlockedStickers,
  } = useCafeState();

  const countdown = useChristmasCountdown();
  const [activeRoom, setActiveRoom] = useState<RoomId>('lounge');
  const [playroomTab, setPlayroomTab] = useState<PlayroomTab>('boutique');
  const [pendingTreatId, setPendingTreatId] = useState<string | null>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<MusicTrack>(audioEngine.getTrack());
  const [musicPromptDismissed, setMusicPromptDismissed] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [envelopeCard, setEnvelopeCard] = useState<SharedCardPayload | null>(() =>
    readCardFromHash(),
  );

  const lang = state.lang;
  const nightMode = state.nightMode;

  useEffect(() => {
    const onHashChange = () => {
      const parsed = readCardFromHash();
      if (parsed) {
        setEnvelopeCard(parsed);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    return () => audioEngine.stopMusic();
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  const handleToggleMusic = () => {
    const playing = audioEngine.toggleMusic();
    setMusicPlaying(playing);
    setMusicPromptDismissed(true);
  };

  const handleNextTrack = () => {
    const next = audioEngine.nextTrack();
    setCurrentTrack(next);
    if (!musicPlaying) {
      audioEngine.startMusic();
      setMusicPlaying(true);
    }
    setMusicPromptDismissed(true);
    showToast(`🎵 ${lang === 'vi' ? next.nameVi : next.nameEn}`);
  };

  const handleNavigate = (room: RoomId, nextPlayroomTab?: PlayroomTab) => {
    setActiveRoom(room);
    if (nextPlayroomTab) {
      setPlayroomTab(nextPlayroomTab);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVisitCatInLounge = (catId: CatId) => {
    selectCat(catId);
    handleNavigate('lounge');
  };

  const handleServeTreatInLounge = (treatId: string) => {
    setPendingTreatId(treatId);
    handleNavigate('lounge');
  };

  const hasUnopenedToday = useMemo(() => {
    const todayMax = getUnlockedAdventMaxDay(new Date());
    for (let d = 1; d <= todayMax; d += 1) {
      if (!state.openedAdventDays.includes(d)) return true;
    }
    return false;
  }, [state.openedAdventDays]);

  const handleCloseEnvelope = () => {
    setEnvelopeCard(null);
    if (window.location.hash.startsWith('#card=')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  return (
    <div
      className={`kawaii-bg relative min-h-screen pb-24 transition-colors duration-500 md:pb-12 ${
        nightMode ? 'night-theme' : ''
      }`}
    >
      {/* Gentle Falling Pastel Snow */}
      <SnowfallOverlay enabled={state.snowEnabled} />

      {/* Sticky Pastel Stationery Header */}
      <header className="night-header sticky top-0 z-40 border-b-2 border-[#f7d8e8] bg-[#fff7fb]/92 backdrop-blur-md transition-colors duration-500">
        <FairyLightsBar />
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 pb-2.5 pt-0.5 sm:px-5">
          {/* Brand Crest */}
          <button
            type="button"
            onClick={() => {
              audioEngine.playMewMew();
              handleNavigate('lounge');
            }}
            className="flex items-center gap-2 text-left transition active:scale-95"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-gradient-to-br from-[#ffb7d5] via-[#ffd4e8] to-[#d8c7ff] text-xl shadow-sm">
              🐱
            </span>
            <div className="leading-tight">
              <div className="flex items-center gap-1">
                <span className="font-display night-ink text-lg font-extrabold text-[#5b414c] sm:text-xl">
                  {t(UI.brandTitle, lang)}
                </span>
                <span className="text-sm">🎄</span>
              </div>
              <p className="night-muted text-[11px] font-bold text-[#a4758a]">
                {t(UI.brandSubtitle, lang)}
              </p>
            </div>
          </button>

          {/* Desktop Countdown Pill */}
          <div className="hidden items-center gap-2 rounded-full border border-[#f5cde0] bg-white/92 px-3.5 py-1.5 text-xs font-extrabold text-[#7d4e66] shadow-2xs lg:flex">
            <span>❄️</span>
            {countdown.isChristmas ? (
              <span className="text-[#d64a84]">{t(UI.christmasToday, lang)}</span>
            ) : (
              <>
                <span className="text-[#a4758a]">{t(UI.countdownTitle, lang)}</span>
                <span className="tabular-nums text-[#cf4d84]">
                  {countdown.days}
                  {t(UI.days, lang)} {String(countdown.hours).padStart(2, '0')}
                  {t(UI.hours, lang)} {String(countdown.minutes).padStart(2, '0')}
                  {t(UI.mins, lang)} {String(countdown.seconds).padStart(2, '0')}
                  {t(UI.secs, lang)}
                </span>
              </>
            )}
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-1.5">
            {/* Music Box Toggle + Next Track */}
            <div className="flex items-center overflow-hidden rounded-full border border-[#f3c9de] bg-white shadow-2xs">
              <button
                type="button"
                onClick={handleToggleMusic}
                aria-label={musicPlaying ? t(UI.musicPlaying, lang) : t(UI.musicPlay, lang)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-extrabold transition ${
                  musicPlaying
                    ? 'bg-gradient-to-r from-[#ff94c0] to-[#f47cac] text-white'
                    : 'text-[#8c5270] hover:bg-[#fff0f7]'
                }`}
              >
                {musicPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">
                  {musicPlaying
                    ? lang === 'vi'
                      ? currentTrack.nameVi
                      : currentTrack.nameEn
                    : t(UI.musicPlay, lang)}
                </span>
              </button>
              {musicPlaying && (
                <button
                  type="button"
                  onClick={handleNextTrack}
                  title={t(UI.musicNext, lang)}
                  aria-label={t(UI.musicNext, lang)}
                  className="border-l border-[#f6d9e8] bg-[#fff5fa] px-2 py-1.5 text-[#a74d78] transition hover:bg-[#ffe4f0]"
                >
                  <SkipForward className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Day Pastel / Starry Winter Night Mode Toggle */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playTap();
                toggleNightMode();
              }}
              title={nightMode ? t(UI.dayMode, lang) : t(UI.nightMode, lang)}
              aria-label={nightMode ? t(UI.dayMode, lang) : t(UI.nightMode, lang)}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition active:scale-95 ${
                nightMode
                  ? 'border-[#f4cd6d] bg-[#3b295e] text-[#ffe17d] shadow-xs'
                  : 'border-[#f2d2e3] bg-[#fff5fa] text-[#9b6cb8]'
              }`}
            >
              {nightMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Snow Toggle */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playTap();
                toggleSnow();
              }}
              title={state.snowEnabled ? t(UI.snowOn, lang) : t(UI.snowOff, lang)}
              aria-label={state.snowEnabled ? t(UI.snowOn, lang) : t(UI.snowOff, lang)}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition active:scale-95 ${
                state.snowEnabled
                  ? 'border-[#c8e7ff] bg-[#edf7ff] text-[#5594c7]'
                  : 'border-[#edd7e3] bg-white text-[#b496a5]'
              }`}
            >
              <Snowflake className="h-4 w-4" />
            </button>

            {/* SFX Toggle */}
            <button
              type="button"
              onClick={toggleSfx}
              title={state.sfxEnabled ? t(UI.sfxOn, lang) : t(UI.sfxOff, lang)}
              aria-label={state.sfxEnabled ? t(UI.sfxOn, lang) : t(UI.sfxOff, lang)}
              className={`hidden h-8 w-8 items-center justify-center rounded-full border transition active:scale-95 sm:flex ${
                state.sfxEnabled
                  ? 'border-[#e0d3fc] bg-[#f4efff] text-[#7a5dc4]'
                  : 'border-[#edd7e3] bg-white text-[#b496a5]'
              }`}
            >
              {state.sfxEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>

            {/* Bilingual EN / VI Switcher */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playTap();
                setLang(lang === 'en' ? 'vi' : 'en');
              }}
              aria-label="Switch language"
              className="flex items-center rounded-full border border-[#f2c8dd] bg-white p-0.5 text-[11px] font-extrabold shadow-2xs"
            >
              <span
                className={`rounded-full px-2 py-1 transition ${
                  lang === 'en' ? 'bg-[#ff8ebb] text-white' : 'text-[#9e7488]'
                }`}
              >
                EN
              </span>
              <span
                className={`rounded-full px-2 py-1 transition ${
                  lang === 'vi' ? 'bg-[#a68cf7] text-white' : 'text-[#9e7488]'
                }`}
              >
                VI
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Compact Countdown Bar */}
        <div className="night-subbar flex items-center justify-center gap-2 border-t border-[#fce6f0] bg-white/75 px-3 py-1 text-[11px] font-extrabold text-[#7d4e66] lg:hidden">
          <span>❄️</span>
          {countdown.isChristmas ? (
            <span className="text-[#ff8ebb]">{t(UI.christmasToday, lang)}</span>
          ) : (
            <>
              <span className="night-muted text-[#a4758a]">{t(UI.countdownTitle, lang)}:</span>
              <span className={`tabular-nums ${nightMode ? 'text-[#ffb7d5]' : 'text-[#cf4d84]'}`}>
                {countdown.days}
                {t(UI.days, lang)} • {String(countdown.hours).padStart(2, '0')}
                {t(UI.hours, lang)} {String(countdown.minutes).padStart(2, '0')}
                {t(UI.mins, lang)} {String(countdown.seconds).padStart(2, '0')}
                {t(UI.secs, lang)}
              </span>
            </>
          )}
        </div>
      </header>

      {/* Cozy Music Box Invite Ribbon */}
      {!musicPlaying && !musicPromptDismissed && (
        <div className="mx-auto mt-3 max-w-5xl px-3 sm:px-5">
          <div className="flex items-center justify-between gap-2 rounded-2xl border-2 border-[#f4cde0] bg-gradient-to-r from-[#fff0f7] via-[#f4efff] to-[#e9faf5] px-3.5 py-2 shadow-xs">
            <button
              type="button"
              onClick={handleToggleMusic}
              className="flex flex-1 items-center gap-2 text-left text-xs font-extrabold text-[#7d4963]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ff8ebb] text-white shadow-2xs">
                <Music className="h-3.5 w-3.5" />
              </span>
              <span>{t(UI.musicBannerCta, lang)}</span>
            </button>
            <button
              type="button"
              onClick={() => setMusicPromptDismissed(true)}
              aria-label="Dismiss"
              className="rounded-full px-2 py-0.5 text-xs font-bold text-[#a88295] hover:bg-white/60"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Desktop Scalloped Room Tabs */}
      <nav
        aria-label="Café rooms"
        className="mx-auto mt-4 hidden max-w-5xl justify-center px-5 md:flex"
      >
        <div className="stationery-pill inline-flex items-center gap-1.5 rounded-full p-1.5">
          {ROOM_ITEMS.map(({ id, icon: Icon }) => {
            const active = activeRoom === id;
            const showDot = id === 'advent' && hasUnopenedToday;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  handleNavigate(id);
                }}
                className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-extrabold transition active:scale-95 ${
                  active
                    ? 'bg-gradient-to-r from-[#ff8ebb] to-[#f479ac] text-white shadow-md shadow-[#ff9ec6]/40'
                    : nightMode
                      ? 'text-[#e5d4f2] hover:bg-white/10'
                      : 'text-[#7c5869] hover:bg-[#fff0f7]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{t(UI.rooms[id], lang)}</span>
                {showDot && !active && (
                  <span className="absolute right-2.5 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#ff5c9e]" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Room Content */}
      <main className="mx-auto mt-3.5 max-w-5xl px-3 sm:px-5 md:mt-5">
        {activeRoom === 'lounge' && (
          <LoungeRoom
            lang={lang}
            selectedCatId={state.selectedCatId}
            outfits={state.outfits}
            affection={state.affection}
            pendingTreatId={pendingTreatId}
            onClearPendingTreat={() => setPendingTreatId(null)}
            onSelectCat={selectCat}
            onPetCat={(id) => addAffection(id, 1, true)}
            onFeedCat={(id, hearts) => addAffection(id, hearts, false)}
            onNavigate={handleNavigate}
          />
        )}

        {activeRoom === 'advent' && (
          <AdventRoom
            lang={lang}
            openedDays={state.openedAdventDays}
            santasKey={state.santasKey}
            outfits={state.outfits}
            onToggleSantasKey={toggleSantasKey}
            onOpenDay={openAdventDay}
            onShowToast={showToast}
            onNavigate={handleNavigate}
          />
        )}

        {activeRoom === 'cafe' && (
          <CafeRoom
            lang={lang}
            outfits={state.outfits}
            affection={state.affection}
            onVisitCatInLounge={handleVisitCatInLounge}
            onServeTreatInLounge={handleServeTreatInLounge}
          />
        )}

        {activeRoom === 'playroom' && (
          <div className="space-y-4">
            {/* Playroom 2-Pill Sub-Switcher: Dress-Up | Cat Tree */}
            <div className="flex justify-center">
              <div className="stationery-pill inline-grid w-full max-w-sm grid-cols-2 gap-1.5 rounded-full p-1.5">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playTap();
                    setPlayroomTab('boutique');
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition active:scale-95 sm:text-sm ${
                    playroomTab === 'boutique'
                      ? 'bg-gradient-to-r from-[#ff8ebb] to-[#f479ac] text-white shadow-sm'
                      : nightMode
                        ? 'text-[#e5d4f2] hover:bg-white/10'
                        : 'text-[#835a6d] hover:bg-[#fff0f7]'
                  }`}
                >
                  <Shirt className="h-4 w-4" />
                  <span>{t(UI.playroomTabs.boutique, lang)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playTap();
                    setPlayroomTab('tree');
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition active:scale-95 sm:text-sm ${
                    playroomTab === 'tree'
                      ? 'bg-gradient-to-r from-[#5fc7a9] to-[#49b394] text-white shadow-sm'
                      : nightMode
                        ? 'text-[#e5d4f2] hover:bg-white/10'
                        : 'text-[#5b7e73] hover:bg-[#eafaf4]'
                  }`}
                >
                  <TreePine className="h-4 w-4" />
                  <span>{t(UI.playroomTabs.tree, lang)}</span>
                </button>
              </div>
            </div>

            {playroomTab === 'boutique' ? (
              <BoutiqueRoom
                lang={lang}
                selectedCatId={state.selectedCatId}
                outfits={state.outfits}
                unlockedAccessories={unlockedAccessories}
                onSelectCat={selectCat}
                onSetAccessory={setCatAccessory}
                onSetOutfit={setCatOutfit}
                onResetOutfit={resetCatOutfit}
                onNavigate={handleNavigate}
              />
            ) : (
              <TreeDecoratorRoom
                lang={lang}
                nightMode={nightMode}
                tree={state.tree}
                outfits={state.outfits}
                onSetStyle={setTreeStyle}
                onSetTopper={setTreeTopper}
                onToggleLights={toggleTreeLights}
                onSetCat={setTreeCat}
                onAddOrnament={addTreeOrnament}
                onRemoveOrnament={removeTreeOrnament}
                onUndo={undoTreeOrnament}
                onClear={clearTreeOrnaments}
                onAutoDecorate={autoDecorateTree}
                onShowToast={showToast}
              />
            )}
          </div>
        )}

        {activeRoom === 'cards' && (
          <CardStudioRoom
            lang={lang}
            selectedCatId={state.selectedCatId}
            outfits={state.outfits}
            unlockedStickers={unlockedStickers}
            onSelectCat={selectCat}
            onPreviewEnvelope={(card) => setEnvelopeCard(card)}
            onShowToast={showToast}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Cozy Footer */}
      <footer className="night-muted mx-auto mt-10 hidden max-w-5xl px-5 text-center text-xs font-bold text-[#a47c90] md:block">
        🐾 Mew Mew Christmas Cat Café • Winter 2026 •{' '}
        {lang === 'vi'
          ? 'Chúc bạn một mùa Giáng Sinh ngọt ngào và ấm áp!'
          : 'Wishing you a purr-fectly cozy pastel Christmas!'}
      </footer>

      {/* Peeking Corner Mew Mew Buddy + Mini Soundboard */}
      <PeekingMewMew
        lang={lang}
        outfit={state.outfits.mewmew}
        minimized={state.buddyMinimized}
        onToggleMinimized={toggleBuddyMinimized}
      />

      {/* Mobile-First Thumb Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="night-bottom-nav pb-safe fixed inset-x-0 bottom-0 z-40 border-t-2 border-[#f6d5e6] bg-[#fff9fc]/95 px-2 pt-1.5 shadow-[0_-8px_24px_-8px_rgba(170,108,139,0.22)] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
          {ROOM_ITEMS.map(({ id, icon: Icon }) => {
            const active = activeRoom === id;
            const showDot = id === 'advent' && hasUnopenedToday;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  handleNavigate(id);
                }}
                className={`relative flex flex-col items-center justify-center rounded-2xl py-1.5 transition active:scale-90 ${
                  active
                    ? nightMode
                      ? 'bg-[#4f3975] text-[#ffb7d5]'
                      : 'bg-gradient-to-b from-[#ffe4f0] to-[#f1eaff] text-[#c74980]'
                    : nightMode
                      ? 'text-[#c4b1da]'
                      : 'text-[#957183]'
                }`}
              >
                <div className="relative">
                  <Icon className={`h-5 w-5 ${active ? 'scale-110' : ''} transition-transform`} />
                  {showDot && (
                    <span className="absolute -right-1 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#ff5c9e]" />
                  )}
                </div>
                <span className="mt-0.5 text-[10px] leading-tight font-extrabold">
                  {t(UI.rooms[id], lang)}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Animated Gift-Envelope Modal */}
      {envelopeCard && (
        <GiftEnvelopeModal
          card={envelopeCard}
          lang={lang}
          onClose={handleCloseEnvelope}
          onShowToast={showToast}
        />
      )}

      {/* Pastel Toast Notification */}
      {toast && (
        <div className="animate-pop-in fixed bottom-22 left-1/2 z-50 -translate-x-1/2 rounded-full border-2 border-white bg-[#5b414c]/95 px-4 py-2 text-center text-xs font-extrabold text-white shadow-lg md:bottom-8">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
