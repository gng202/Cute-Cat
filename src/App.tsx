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

const ROOM_ITEMS: { id: RoomId; icon: React.FC<{ className?: string; strokeWidth?: number }> }[] = [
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

  // Native mobile polish: sync browser status-bar theme-color to active Day/Night header color
  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', nightMode ? '#1b1528' : '#faf5f2');
    }
  }, [nightMode]);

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
    const id = window.setTimeout(() => setToast(null), 3000);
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
    showToast(lang === 'vi' ? next.nameVi : next.nameEn);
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
      className={`kawaii-bg relative min-h-[100dvh] pb-24 transition-colors duration-300 md:pb-12 ${
        nightMode ? 'night-theme' : ''
      }`}
    >
      <SnowfallOverlay enabled={state.snowEnabled} />

      {/* Sticky Stationery Header */}
      <header className="night-header sticky top-0 z-40 border-b border-[#ebdce3] bg-[#faf5f2]/94 backdrop-blur-md transition-colors duration-300">
        <FairyLightsBar />
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 pb-2.5 pt-0.5 sm:px-5">
          {/* Bespoke Vector Brand Crest (zero OS emojis) */}
          <button
            type="button"
            onClick={() => {
              audioEngine.playMewMew();
              handleNavigate('lounge');
            }}
            className="pressable flex items-center gap-2.5 text-left"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#e8cad8] bg-[#fcebf1]">
              <svg viewBox="0 0 36 36" className="h-6 w-6" aria-hidden="true">
                <path
                  d="M8 15 L10 7 L16 12 Q18 11.5 20 12 L26 7 L28 15 Q30 22 25 27 Q18 31 11 27 Q6 22 8 15 Z"
                  fill="#fffdfc"
                  stroke="#5c3f4b"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <circle cx="14" cy="19.5" r="1.6" fill="#5c3f4b" />
                <circle cx="22" cy="19.5" r="1.6" fill="#5c3f4b" />
                <circle cx="11.2" cy="22" r="1.8" fill="#f59dc1" />
                <circle cx="24.8" cy="22" r="1.8" fill="#f59dc1" />
                <path d="M16 22 Q18 24 20 22" fill="none" stroke="#5c3f4b" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </span>
            <div className="leading-tight">
              <span className="font-display night-ink block text-lg font-semibold text-[#453039] sm:text-xl">
                {t(UI.brandTitle, lang)}
              </span>
              <p className="night-muted text-[11px] font-semibold text-[#8a6d7b]">
                {t(UI.brandSubtitle, lang)}
              </p>
            </div>
          </button>

          {/* Desktop Countdown Pill */}
          <div className="hidden items-center gap-2 rounded-full border border-[#ebdce3] bg-white/94 px-3.5 py-1.5 text-xs font-bold text-[#6d4557] lg:flex">
            <Snowflake className="h-3.5 w-3.5 text-[#c94a76]" strokeWidth={1.9} />
            {countdown.isChristmas ? (
              <span className="text-[#c94a76]">{t(UI.christmasToday, lang)}</span>
            ) : (
              <>
                <span className="text-[#8a6d7b]">{t(UI.countdownTitle, lang)}</span>
                <span className="tabular-nums text-[#b53e68]">
                  {countdown.days}
                  {t(UI.days, lang)} {String(countdown.hours).padStart(2, '0')}
                  {t(UI.hours, lang)} {String(countdown.minutes).padStart(2, '0')}
                  {t(UI.mins, lang)} {String(countdown.seconds).padStart(2, '0')}
                  {t(UI.secs, lang)}
                </span>
              </>
            )}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-1.5">
            {/* Music Box */}
            <div className="flex items-center overflow-hidden rounded-full border border-[#e7d4de] bg-white">
              <button
                type="button"
                onClick={handleToggleMusic}
                aria-label={musicPlaying ? t(UI.musicPlaying, lang) : t(UI.musicPlay, lang)}
                className={`pressable inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold ${
                  musicPlaying
                    ? 'bg-[#c94a76] text-white'
                    : 'text-[#6d4557] hover:bg-[#fcf2f6]'
                }`}
              >
                {musicPlaying ? (
                  <Pause className="h-3.5 w-3.5" strokeWidth={2} />
                ) : (
                  <Play className="h-3.5 w-3.5" strokeWidth={2} />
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
                  className="pressable border-l border-[#ebdce3] bg-[#faf5f7] px-2 py-1.5 text-[#8a4d68] hover:bg-[#f5e5ee]"
                >
                  <SkipForward className="h-3.5 w-3.5" strokeWidth={2} />
                </button>
              )}
            </div>

            {/* Day / Starry Night */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playTap();
                toggleNightMode();
              }}
              title={nightMode ? t(UI.dayMode, lang) : t(UI.nightMode, lang)}
              aria-label={nightMode ? t(UI.dayMode, lang) : t(UI.nightMode, lang)}
              className={`pressable flex h-8 w-8 items-center justify-center rounded-full border ${
                nightMode
                  ? 'border-[#e5c273] bg-[#2f234a] text-[#ffe17d]'
                  : 'border-[#e7d4de] bg-white text-[#7b588e]'
              }`}
            >
              {nightMode ? <Sun className="h-4 w-4" strokeWidth={1.9} /> : <Moon className="h-4 w-4" strokeWidth={1.9} />}
            </button>

            {/* Snow */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playTap();
                toggleSnow();
              }}
              title={state.snowEnabled ? t(UI.snowOn, lang) : t(UI.snowOff, lang)}
              aria-label={state.snowEnabled ? t(UI.snowOn, lang) : t(UI.snowOff, lang)}
              className={`pressable flex h-8 w-8 items-center justify-center rounded-full border ${
                state.snowEnabled
                  ? 'border-[#c5dff5] bg-[#eef6fd] text-[#4a85b8]'
                  : 'border-[#e7d4de] bg-white text-[#a48d98]'
              }`}
            >
              <Snowflake className="h-4 w-4" strokeWidth={1.9} />
            </button>

            {/* SFX */}
            <button
              type="button"
              onClick={toggleSfx}
              title={state.sfxEnabled ? t(UI.sfxOn, lang) : t(UI.sfxOff, lang)}
              aria-label={state.sfxEnabled ? t(UI.sfxOn, lang) : t(UI.sfxOff, lang)}
              className={`pressable hidden h-8 w-8 items-center justify-center rounded-full border sm:flex ${
                state.sfxEnabled
                  ? 'border-[#e7d4de] bg-white text-[#c94a76]'
                  : 'border-[#e7d4de] bg-white text-[#a48d98]'
              }`}
            >
              {state.sfxEnabled ? (
                <Volume2 className="h-4 w-4" strokeWidth={1.9} />
              ) : (
                <VolumeX className="h-4 w-4" strokeWidth={1.9} />
              )}
            </button>

            {/* EN / VI */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playTap();
                setLang(lang === 'en' ? 'vi' : 'en');
              }}
              aria-label="Switch language"
              className="pressable flex items-center rounded-full border border-[#e7d4de] bg-white p-0.5 text-[11px] font-bold"
            >
              <span
                className={`rounded-full px-2 py-1 transition-colors duration-150 ${
                  lang === 'en' ? 'bg-[#c94a76] text-white' : 'text-[#8a6d7b]'
                }`}
              >
                EN
              </span>
              <span
                className={`rounded-full px-2 py-1 transition-colors duration-150 ${
                  lang === 'vi' ? 'bg-[#c94a76] text-white' : 'text-[#8a6d7b]'
                }`}
              >
                VI
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Countdown Strip */}
        <div className="night-subbar flex items-center justify-center gap-2 border-t border-[#efe2e8] bg-[#fffdfc]/85 px-3 py-1 text-[11px] font-bold text-[#755b66] lg:hidden">
          <Snowflake className="h-3 w-3 text-[#c94a76]" strokeWidth={2} />
          {countdown.isChristmas ? (
            <span className="text-[#c94a76]">{t(UI.christmasToday, lang)}</span>
          ) : (
            <>
              <span className="night-muted text-[#8a6d7b]">{t(UI.countdownTitle, lang)}:</span>
              <span className={`tabular-nums ${nightMode ? 'text-[#f7a8c7]' : 'text-[#b53e68]'}`}>
                {countdown.days}
                {t(UI.days, lang)} · {String(countdown.hours).padStart(2, '0')}
                {t(UI.hours, lang)} {String(countdown.minutes).padStart(2, '0')}
                {t(UI.mins, lang)} {String(countdown.seconds).padStart(2, '0')}
                {t(UI.secs, lang)}
              </span>
            </>
          )}
        </div>
      </header>

      {/* Music Box Invitation Bar */}
      {!musicPlaying && !musicPromptDismissed && (
        <div className="mx-auto mt-3 max-w-5xl px-3 sm:px-5">
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#ebdce3] bg-[#fffdfc] px-3.5 py-2 shadow-2xs">
            <button
              type="button"
              onClick={handleToggleMusic}
              className="pressable flex flex-1 items-center gap-2.5 text-left text-xs font-bold text-[#5b3f4c]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#c94a76] text-white">
                <Music className="h-3.5 w-3.5" />
              </span>
              <span>{t(UI.musicBannerCta, lang)}</span>
            </button>
            <button
              type="button"
              onClick={() => setMusicPromptDismissed(true)}
              aria-label="Dismiss"
              className="pressable rounded-full px-2 py-0.5 text-xs font-bold text-[#9a7e8b] hover:bg-[#faf2f6]"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Desktop Segmented Navigation */}
      <nav
        aria-label="Café rooms"
        className="mx-auto mt-4 hidden max-w-5xl justify-center px-5 md:flex"
      >
        <div className="stationery-pill inline-flex items-center gap-1 rounded-full p-1">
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
                className={`pressable relative inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-bold ${
                  active
                    ? 'bg-[#c94a76] text-white shadow-xs'
                    : nightMode
                      ? 'text-[#dfd2ee] hover:bg-white/10'
                      : 'text-[#6e5460] hover:bg-[#faf2f6]'
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={1.9} />
                <span>{t(UI.rooms[id], lang)}</span>
                {showDot && !active && (
                  <span className="absolute right-2.5 top-1.5 h-2 w-2 rounded-full bg-[#c94a76]" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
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
            <div className="flex justify-center">
              <div className="stationery-pill inline-grid w-full max-w-sm grid-cols-2 gap-1 rounded-full p-1">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playTap();
                    setPlayroomTab('boutique');
                  }}
                  className={`pressable inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold sm:text-sm ${
                    playroomTab === 'boutique'
                      ? 'bg-[#c94a76] text-white'
                      : nightMode
                        ? 'text-[#dfd2ee] hover:bg-white/10'
                        : 'text-[#6e5460] hover:bg-[#faf2f6]'
                  }`}
                >
                  <Shirt className="h-4 w-4" strokeWidth={1.9} />
                  <span>{t(UI.playroomTabs.boutique, lang)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playTap();
                    setPlayroomTab('tree');
                  }}
                  className={`pressable inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold sm:text-sm ${
                    playroomTab === 'tree'
                      ? 'bg-[#2f7d68] text-white'
                      : nightMode
                        ? 'text-[#dfd2ee] hover:bg-white/10'
                        : 'text-[#55746a] hover:bg-[#edf8f4]'
                  }`}
                >
                  <TreePine className="h-4 w-4" strokeWidth={1.9} />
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

      <footer className="night-muted mx-auto mt-10 hidden max-w-5xl px-5 text-center text-xs font-semibold text-[#8e7481] md:block">
        Mew Mew Christmas Cat Café · Winter 2026 ·{' '}
        {lang === 'vi'
          ? 'Chúc bạn một mùa Giáng Sinh ngọt ngào và ấm áp'
          : 'Wishing you a warm and gentle Christmas'}
      </footer>

      <PeekingMewMew
        lang={lang}
        outfit={state.outfits.mewmew}
        minimized={state.buddyMinimized}
        onToggleMinimized={toggleBuddyMinimized}
      />

      {/* Native-feeling Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="night-bottom-nav pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-[#ebdce3] bg-[#fffdfc]/96 px-2 pt-1.5 shadow-[0_-6px_20px_-10px_rgba(72,42,56,0.18)] backdrop-blur-md md:hidden"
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
                className={`pressable relative flex flex-col items-center justify-center rounded-xl py-1.5 ${
                  active
                    ? nightMode
                      ? 'bg-[#3c2d5c] text-[#f7a8c7]'
                      : 'bg-[#fcebf1] text-[#b53e68]'
                    : nightMode
                      ? 'text-[#bfb0d4]'
                      : 'text-[#876a78]'
                }`}
              >
                <div className="relative">
                  <Icon className="h-5 w-5" strokeWidth={active ? 2.1 : 1.75} />
                  {showDot && (
                    <span className="absolute -right-1 -top-0.5 h-2 w-2 rounded-full bg-[#c94a76]" />
                  )}
                </div>
                <span className="mt-0.5 text-[10px] leading-tight font-bold">
                  {t(UI.rooms[id], lang)}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {envelopeCard && (
        <GiftEnvelopeModal
          card={envelopeCard}
          lang={lang}
          onClose={handleCloseEnvelope}
          onShowToast={showToast}
        />
      )}

      {toast && (
        <div className="animate-pop-in fixed bottom-22 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/25 bg-[#3b2832]/95 px-4 py-2 text-center text-xs font-bold text-white shadow-lg md:bottom-8">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
