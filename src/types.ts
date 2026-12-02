export type Lang = 'en' | 'vi';

export interface BiText {
  en: string;
  vi: string;
}

export type RoomId = 'lounge' | 'advent' | 'cafe' | 'playroom' | 'cards';

export type PlayroomTab = 'boutique' | 'tree';

export type CatId = 'mewmew' | 'mochi' | 'matcha' | 'yuzu' | 'taro' | 'berry' | 'pudding';

export type CatExpression = 'happy' | 'blush' | 'wink' | 'sparkle' | 'cozy';

export type AccessorySlot = 'hat' | 'scarf' | 'face' | 'prop' | 'aura';

export interface CatOutfit {
  hat: string;
  scarf: string;
  face: string;
  prop: string;
  aura: string;
}

export interface CatCharacter {
  id: CatId;
  name: BiText;
  role: BiText;
  personality: BiText;
  bio: BiText;
  favoriteTreat: BiText;
  coatColor: string;
  earInnerColor: string;
  accentColor: string;
  eyeColor: string;
  pattern: 'cloud' | 'ragdoll' | 'calico' | 'tabby' | 'fold' | 'tuxedo' | 'siamese';
  defaultOutfit: CatOutfit;
  petMessages: BiText[];
  treatMessages: BiText[];
  badgeBg: string;
  isMascot?: boolean;
}

export interface AccessoryItem {
  id: string;
  slot: AccessorySlot;
  name: BiText;
  emoji: string;
  unlockAdventDay?: number;
}

export interface StickerItem {
  id: string;
  name: BiText;
  emoji: string;
  color: string;
  unlockAdventDay?: number;
}

export type AdventReward =
  | { type: 'accessory'; id: string }
  | { type: 'sticker'; id: string }
  | { type: 'hearts'; amount: number; label: BiText };

export interface AdventDay {
  day: number;
  title: BiText;
  fortune: BiText;
  catId: CatId;
  ribbonColor: string;
  boxColor: string;
  emoji: string;
  reward: AdventReward;
}

export interface CafeTreat {
  id: string;
  name: BiText;
  desc: BiText;
  emoji: string;
  hearts: number;
  tag: BiText;
  cardColor: string;
}

export interface GalleryPostcard {
  id: string;
  src: string;
  title: BiText;
  caption: BiText;
  cats: CatId[];
  washiColor: string;
}

export type CardThemeId = 'cotton' | 'lavender' | 'mint' | 'cocoa';

export interface CardTheme {
  id: CardThemeId;
  name: BiText;
  bgStart: string;
  bgEnd: string;
  border: string;
  accent: string;
  ink: string;
  badgeBg: string;
}

export interface SharedCardPayload {
  catId: CatId;
  outfit: CatOutfit;
  expression: CatExpression;
  theme: CardThemeId;
  stickers: string[];
  to: string;
  from: string;
  message: string;
  lang: Lang;
}

// Pastel Christmas Tree Decorator types
export type TreeStyleId = 'mint' | 'pink' | 'snow';
export type TreeTopperId = 'star' | 'crown' | 'bow' | 'snowflake';

export interface TreeOrnamentKind {
  id: string;
  name: BiText;
  emoji: string;
  bg: string;
  ring: string;
}

export interface PlacedOrnament {
  uid: string;
  kindId: string;
  x: number; // 0..360 SVG coordinates
  y: number; // 0..420 SVG coordinates
}

export interface TreeState {
  style: TreeStyleId;
  topper: TreeTopperId;
  lightsOn: boolean;
  catId: CatId;
  ornaments: PlacedOrnament[];
}

export interface PersistedState {
  lang: Lang;
  nightMode: boolean;
  snowEnabled: boolean;
  sfxEnabled: boolean;
  santasKey: boolean;
  buddyMinimized: boolean;
  selectedCatId: CatId;
  outfits: Record<CatId, CatOutfit>;
  affection: Record<CatId, number>;
  openedAdventDays: number[];
  totalPets: number;
  tree: TreeState;
}
