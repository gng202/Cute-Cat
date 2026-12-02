import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ACCESSORIES,
  ADVENT_DAYS,
  AUTO_TREE_LAYOUT,
  CAT_MAP,
  DEFAULT_OUTFITS,
  DEFAULT_TREE_STATE,
  STICKERS,
} from '../data/cafeData';
import type {
  AccessorySlot,
  CatId,
  CatOutfit,
  Lang,
  PersistedState,
  TreeStyleId,
  TreeTopperId,
} from '../types';
import { audioEngine } from '../utils/audio';

const STORAGE_KEY = 'mew_mew_xmas_cafe_v2';
const LEGACY_KEY = 'mew_mew_xmas_cafe_v1';

const INITIAL_AFFECTION: Record<CatId, number> = {
  mewmew: 16,
  mochi: 12,
  matcha: 8,
  yuzu: 8,
  taro: 6,
  berry: 6,
  pudding: 10,
};

function deepClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function createInitialState(): PersistedState {
  return {
    lang: 'en',
    nightMode: false,
    snowEnabled: true,
    sfxEnabled: true,
    santasKey: false,
    buddyMinimized: false,
    selectedCatId: 'mewmew',
    outfits: deepClone(DEFAULT_OUTFITS),
    affection: { ...INITIAL_AFFECTION },
    openedAdventDays: [],
    totalPets: 0,
    tree: deepClone(DEFAULT_TREE_STATE),
  };
}

function loadState(): PersistedState {
  if (typeof window === 'undefined') return createInitialState();
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const base = createInitialState();
    const validSelected =
      parsed.selectedCatId && parsed.selectedCatId in CAT_MAP
        ? parsed.selectedCatId
        : base.selectedCatId;
    const validTreeCat =
      parsed.tree?.catId && parsed.tree.catId in CAT_MAP
        ? parsed.tree.catId
        : base.tree.catId;

    return {
      ...base,
      ...parsed,
      selectedCatId: validSelected,
      outfits: {
        ...base.outfits,
        ...(parsed.outfits ?? {}),
      },
      affection: {
        ...base.affection,
        ...(parsed.affection ?? {}),
      },
      openedAdventDays: Array.isArray(parsed.openedAdventDays) ? parsed.openedAdventDays : [],
      tree: {
        ...base.tree,
        ...(parsed.tree ?? {}),
        catId: validTreeCat,
        ornaments: Array.isArray(parsed.tree?.ornaments)
          ? parsed.tree.ornaments
          : base.tree.ornaments,
      },
    };
  } catch {
    return createInitialState();
  }
}

export function getAffectionLevel(points: number): {
  level: number;
  progress: number;
  nextTarget: number;
  titleIdx: number;
} {
  const perLevel = 15;
  const level = Math.min(10, Math.floor(points / perLevel) + 1);
  const currentInLevel = points % perLevel;
  const progress = level >= 10 ? 100 : Math.round((currentInLevel / perLevel) * 100);
  const titleIdx = Math.min(5, Math.floor((level - 1) / 2));
  return { level, progress, nextTarget: perLevel, titleIdx };
}

export function getUnlockedAdventMaxDay(now: Date): number {
  const month = now.getMonth();
  if (month === 11) {
    return Math.min(25, now.getDate());
  }
  return 25;
}

export function useCafeState() {
  const [state, setState] = useState<PersistedState>(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    audioEngine.setSfxEnabled(state.sfxEnabled);
  }, [state.sfxEnabled]);

  const setLang = useCallback((lang: Lang) => {
    setState((prev) => ({ ...prev, lang }));
  }, []);

  const toggleNightMode = useCallback(() => {
    setState((prev) => ({ ...prev, nightMode: !prev.nightMode }));
  }, []);

  const toggleSnow = useCallback(() => {
    setState((prev) => ({ ...prev, snowEnabled: !prev.snowEnabled }));
  }, []);

  const toggleSfx = useCallback(() => {
    setState((prev) => ({ ...prev, sfxEnabled: !prev.sfxEnabled }));
  }, []);

  const toggleSantasKey = useCallback(() => {
    setState((prev) => ({ ...prev, santasKey: !prev.santasKey }));
  }, []);

  const toggleBuddyMinimized = useCallback(() => {
    setState((prev) => ({ ...prev, buddyMinimized: !prev.buddyMinimized }));
  }, []);

  const selectCat = useCallback((catId: CatId) => {
    setState((prev) => ({ ...prev, selectedCatId: catId }));
  }, []);

  const addAffection = useCallback((catId: CatId, amount: number, isPet = false) => {
    setState((prev) => ({
      ...prev,
      affection: {
        ...prev.affection,
        [catId]: (prev.affection[catId] ?? 0) + amount,
      },
      totalPets: isPet ? prev.totalPets + 1 : prev.totalPets,
    }));
  }, []);

  const setCatAccessory = useCallback((catId: CatId, slot: AccessorySlot, itemId: string) => {
    setState((prev) => ({
      ...prev,
      outfits: {
        ...prev.outfits,
        [catId]: {
          ...prev.outfits[catId],
          [slot]: itemId,
        },
      },
    }));
  }, []);

  const setCatOutfit = useCallback((catId: CatId, outfit: CatOutfit) => {
    setState((prev) => ({
      ...prev,
      outfits: {
        ...prev.outfits,
        [catId]: { ...outfit },
      },
    }));
  }, []);

  const resetCatOutfit = useCallback((catId: CatId) => {
    setState((prev) => ({
      ...prev,
      outfits: {
        ...prev.outfits,
        [catId]: { ...DEFAULT_OUTFITS[catId] },
      },
    }));
  }, []);

  const openAdventDay = useCallback((day: number): boolean => {
    let newlyOpened = false;
    setState((prev) => {
      if (prev.openedAdventDays.includes(day)) return prev;
      newlyOpened = true;
      const entry = ADVENT_DAYS.find((d) => d.day === day);
      const nextAffection = { ...prev.affection };
      if (entry && entry.reward.type === 'hearts') {
        const bonus = entry.reward.amount;
        (Object.keys(nextAffection) as CatId[]).forEach((id) => {
          nextAffection[id] = (nextAffection[id] ?? 0) + bonus;
        });
      }
      return {
        ...prev,
        openedAdventDays: [...prev.openedAdventDays, day].sort((a, b) => a - b),
        affection: nextAffection,
      };
    });
    return newlyOpened;
  }, []);

  // Tree Decorator actions
  const setTreeStyle = useCallback((style: TreeStyleId) => {
    setState((prev) => ({ ...prev, tree: { ...prev.tree, style } }));
  }, []);

  const setTreeTopper = useCallback((topper: TreeTopperId) => {
    setState((prev) => ({ ...prev, tree: { ...prev.tree, topper } }));
  }, []);

  const toggleTreeLights = useCallback(() => {
    setState((prev) => ({
      ...prev,
      tree: { ...prev.tree, lightsOn: !prev.tree.lightsOn },
    }));
  }, []);

  const setTreeCat = useCallback((catId: CatId) => {
    setState((prev) => ({ ...prev, tree: { ...prev.tree, catId } }));
  }, []);

  const addTreeOrnament = useCallback((kindId: string, x: number, y: number): boolean => {
    let added = false;
    setState((prev) => {
      if (prev.tree.ornaments.length >= 28) return prev;
      added = true;
      const uid = `orn-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      return {
        ...prev,
        tree: {
          ...prev.tree,
          ornaments: [...prev.tree.ornaments, { uid, kindId, x, y }],
        },
      };
    });
    return added;
  }, []);

  const removeTreeOrnament = useCallback((uid: string) => {
    setState((prev) => ({
      ...prev,
      tree: {
        ...prev.tree,
        ornaments: prev.tree.ornaments.filter((item) => item.uid !== uid),
      },
    }));
  }, []);

  const undoTreeOrnament = useCallback(() => {
    setState((prev) => ({
      ...prev,
      tree: {
        ...prev.tree,
        ornaments: prev.tree.ornaments.slice(0, -1),
      },
    }));
  }, []);

  const clearTreeOrnaments = useCallback(() => {
    setState((prev) => ({
      ...prev,
      tree: {
        ...prev.tree,
        ornaments: [],
      },
    }));
  }, []);

  const autoDecorateTree = useCallback(() => {
    setState((prev) => ({
      ...prev,
      tree: {
        ...prev.tree,
        lightsOn: true,
        ornaments: AUTO_TREE_LAYOUT.map((item, idx) => ({
          ...item,
          uid: `auto-${Date.now()}-${idx}`,
        })),
      },
    }));
  }, []);

  const unlockedAccessories = useMemo(() => {
    const set = new Set<string>();
    ACCESSORIES.forEach((acc) => {
      if (!acc.unlockAdventDay || state.openedAdventDays.includes(acc.unlockAdventDay)) {
        set.add(`${acc.slot}:${acc.id}`);
      }
    });
    return set;
  }, [state.openedAdventDays]);

  const unlockedStickers = useMemo(() => {
    const set = new Set<string>();
    STICKERS.forEach((st) => {
      if (!st.unlockAdventDay || state.openedAdventDays.includes(st.unlockAdventDay)) {
        set.add(st.id);
      }
    });
    return set;
  }, [state.openedAdventDays]);

  return {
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
  };
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isChristmas: boolean;
}

export function useChristmasCountdown(): CountdownParts {
  const compute = (): CountdownParts => {
    const now = new Date();
    const year = now.getFullYear();
    const isXmasDay = now.getMonth() === 11 && now.getDate() === 25;
    if (isXmasDay) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isChristmas: true };
    }
    let target = new Date(year, 11, 25, 0, 0, 0);
    if (now > target) {
      target = new Date(year + 1, 11, 25, 0, 0, 0);
    }
    const diff = Math.max(0, target.getTime() - now.getTime());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { days, hours, minutes, seconds, isChristmas: false };
  };

  const [parts, setParts] = useState<CountdownParts>(compute);

  useEffect(() => {
    const id = window.setInterval(() => {
      setParts(compute());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return parts;
}
