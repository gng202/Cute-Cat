import type { BiText, Lang } from '../types';

export function t(text: BiText, lang: Lang): string {
  return text[lang];
}

export const UI = {
  brandTitle: { en: 'Mew Mew', vi: 'Mew Mew' },
  brandSubtitle: { en: 'Christmas Cat Café', vi: 'Tiệm Mèo Giáng Sinh' },
  countdownTitle: { en: 'Christmas in', vi: 'Đếm ngược Noel' },
  christmasToday: { en: 'Merry Christmas!', vi: 'Giáng Sinh An Lành!' },
  days: { en: 'd', vi: 'ngày' },
  hours: { en: 'h', vi: 'giờ' },
  mins: { en: 'm', vi: 'phút' },
  secs: { en: 's', vi: 'giây' },

  // Navigation rooms (5 roomy mobile-first tabs)
  rooms: {
    lounge: { en: 'Lounge', vi: 'Phòng Mèo' },
    advent: { en: 'Advent', vi: 'Lịch 25 Ngày' },
    cafe: { en: 'Café', vi: 'Quán & Ảnh' },
    playroom: { en: 'Playroom', vi: 'Góc Chơi' },
    cards: { en: 'Cards', vi: 'Thiệp Noel' },
  },

  // Playroom sub-tabs
  playroomTabs: {
    boutique: { en: 'Dress-Up', vi: 'Tủ Đồ Mèo' },
    tree: { en: 'Cat Tree', vi: 'Cây Thông Noel' },
  },

  // Header controls
  musicPlay: { en: 'Music Box', vi: 'Hộp Nhạc' },
  musicPlaying: { en: 'Playing', vi: 'Đang Phát' },
  musicNext: { en: 'Next melody', vi: 'Đổi bài nhạc' },
  musicBannerCta: {
    en: 'Tap to start cozy Christmas music box 🎵',
    vi: 'Chạm để bật hộp nhạc Giáng Sinh ấm áp 🎵',
  },
  snowOn: { en: 'Snow On', vi: 'Tuyết Rơi' },
  snowOff: { en: 'Snow Off', vi: 'Tắt Tuyết' },
  sfxOn: { en: 'Cute SFX On', vi: 'Âm Thanh Bật' },
  sfxOff: { en: 'SFX Muted', vi: 'Tắt Hiệu Ứng' },
  nightMode: { en: 'Starry Night', vi: 'Đêm Sao' },
  dayMode: { en: 'Pastel Day', vi: 'Ban Ngày' },

  // Mascot & Peeking Mew Mew Buddy
  mascotBadge: { en: 'Café Star', vi: 'Ngôi Sao Tiệm' },
  buddyMew: { en: 'Mew Mew!', vi: 'Meo Meo!' },
  buddyPurr: { en: 'Purr~', vi: 'Rừ Rừ~' },
  buddyJingle: { en: 'Jingle!', vi: 'Leng Keng!' },
  buddyHide: { en: 'Tuck away', vi: 'Thu gọn' },
  buddyPeek: { en: 'Call Mew Mew', vi: 'Gọi Mew Mew' },
  buddyQuips: [
    { en: 'Mew mew! Wishing you extra cozy snow today~ 💗', vi: 'Meo meo! Chúc bạn một ngày tuyết rơi siêu ấm áp nha~ 💗' },
    { en: 'Mew mew! Did you decorate our pastel Christmas tree yet? 🎄', vi: 'Meo meo! Bạn đã trang trí cây thông pastel của tiệm chưa? 🎄' },
    { en: 'Purr~ try Starry Night mode to watch the fairy lights glow! ✨', vi: 'Rừ rừ~ thử bật Chế Độ Đêm Sao để ngắm đèn lung linh nha! ✨' },
    { en: 'Mew mew! Tap my crown for extra holiday sparkles~ 👑', vi: 'Meo meo! Chạm vương miện để nhận thêm phép màu Noel nhé~ 👑' },
  ],

  // Lounge
  loungeHeroTag: { en: 'Pastel Winter Wonderland', vi: 'Xứ Sở Mèo Mùa Đông' },
  loungeHeroTitle: {
    en: 'Welcome to Mew Mew Christmas Cat Café',
    vi: 'Chào Mừng Đến Tiệm Mèo Giáng Sinh Mew Mew',
  },
  loungeHeroDesc: {
    en: 'Pet Mew Mew & friends, unwrap daily Advent gifts, decorate our pastel Christmas tree, and send holiday cards.',
    vi: 'Vuốt ve Mew Mew cùng hội mèo, mở lịch Giáng Sinh 25 ngày, trang trí cây thông pastel và gửi thiệp Noel ngọt ngào.',
  },
  tapToPet: { en: 'Tap kitty to pet!', vi: 'Chạm để vuốt ve bé!' },
  petCountLabel: { en: 'Affection', vi: 'Độ Thân Thiết' },
  level: { en: 'Lv.', vi: 'Cấp' },
  feedTreatsTitle: { en: 'Share a Holiday Treat', vi: 'Đút Món Ngon Giáng Sinh' },
  chooseKitty: { en: 'Invite a Kitty to the Cushion', vi: 'Chọn Bé Mèo Lên Nệm Êm' },
  dressThisCat: { en: 'Dress Up', vi: 'Phối Đồ' },
  decorateTreeCta: { en: 'Decorate Tree', vi: 'Trang Trí Cây' },
  makeCardWithCat: { en: 'Make Card', vi: 'Tạo Thiệp' },
  affectionTitles: [
    { en: 'Curious Kitten', vi: 'Bé Mèo Tò Mò' },
    { en: 'Shy Purrer', vi: 'Mèo Hay Ngại Ngùng' },
    { en: 'Cocoa Buddy', vi: 'Bạn Uống Ca Cao' },
    { en: 'Cozy Lap Cat', vi: 'Mèo Thích Nằm Lòng' },
    { en: 'Snowflake Sweetheart', vi: 'Bé Bông Tuyết Ngọt Ngào' },
    { en: 'Christmas Bestie', vi: 'Bạn Thân Mùa Giáng Sinh' },
  ],

  // Advent Calendar
  adventHeading: { en: '25 Days of Kitty Surprises', vi: '25 Ngày Quà Bất Ngờ Của Mèo' },
  adventSub: {
    en: 'Unwrap daily fortunes, Boutique accessories, and Card Studio stickers!',
    vi: 'Mở mỗi ngày để nhận lời chúc mèo cưng, phụ kiện tủ đồ và sticker làm thiệp!',
  },
  openedCount: { en: 'Opened', vi: 'Đã Mở' },
  santasKeyLabel: { en: "Santa's Magic Key", vi: 'Chìa Khóa Ông Già Noel' },
  santasKeyHint: {
    en: 'Unlock all 25 days to peek anytime',
    vi: 'Mở khóa cả 25 ô để khám phá ngay bất cứ lúc nào',
  },
  dayLabel: { en: 'Dec', vi: 'Ngày' },
  readyToOpen: { en: 'Tap to open!', vi: 'Mở quà!' },
  lockedUntil: { en: 'Opens Dec', vi: 'Mở ngày' },
  openedBadge: { en: 'Opened', vi: 'Đã mở' },
  adventModalTitle: { en: 'Day', vi: 'Ngày' },
  adventFortuneLabel: { en: "Today's Kitty Fortune", vi: 'Lời Chúc Mèo Hôm Nay' },
  adventRewardLabel: { en: 'Unlocked Gift', vi: 'Quà Mở Khóa' },
  tryInBoutique: { en: 'Try in Dress-Up', vi: 'Thử Ở Tủ Đồ' },
  useInCards: { en: 'Use in Card Studio', vi: 'Dùng Làm Thiệp' },
  claimedHearts: { en: 'Added to all kitties!', vi: 'Đã tặng tim cho cả tiệm!' },
  close: { en: 'Close', vi: 'Đóng' },
  lockedToast: {
    en: "Turn on Santa's Magic Key above to peek at future days early!",
    vi: 'Bật Chìa Khóa Ông Già Noel ở trên để mở trước các ngày sắp tới nha!',
  },

  // Café & Gallery
  cafeHeading: { en: 'Meet Mew Mew & Holiday Baristas', vi: 'Gặp Gỡ Mew Mew & Hội Mèo Pha Chế' },
  cafeSub: {
    en: 'Every kitten wears the outfit you styled for them in the Playroom!',
    vi: 'Mỗi bé mèo đều mặc đúng bộ đồ bạn đã phối trong Góc Chơi đó!',
  },
  favoriteTreat: { en: 'Loves', vi: 'Món khoái khẩu' },
  visitInLounge: { en: 'Pet in Lounge', vi: 'Gặp Ở Phòng Mèo' },
  menuHeading: { en: 'Winter Patisserie Menu', vi: 'Thực Đơn Bánh Ngọt Mùa Đông' },
  menuSub: {
    en: 'Freshly baked by Yuzu, Mochi & Mew Mew — tap any treat to serve it right away!',
    vi: 'Mới ra lò bởi Yuzu, Mochi & Mew Mew — chạm để mang ra đãi bé mèo ngay!',
  },
  serveTreat: { en: 'Serve in Lounge', vi: 'Đãi Bé Ngay' },
  galleryHeading: { en: 'Winter Postcard Gallery', vi: 'Bộ Sưu Tập Bưu Thiếp Mùa Đông' },
  gallerySub: {
    en: 'Tap any cozy postcard to view it up close.',
    vi: 'Chạm vào từng tấm bưu thiếp để ngắm toàn cảnh nhé.',
  },

  // Boutique
  boutiqueHeading: { en: 'Cat Dress-Up Boutique', vi: 'Tủ Đồ Giáng Sinh Cho Mèo' },
  boutiqueSub: {
    en: 'Your outfit syncs live to the Lounge, Café, Cat Tree, and Card Studio!',
    vi: 'Trang phục đồng bộ ngay lập tức sang Phòng Mèo, Quán, Cây Thông và Thiệp Noel!',
  },
  slots: {
    hat: { en: 'Hats', vi: 'Mũ & Nơ' },
    scarf: { en: 'Scarves', vi: 'Khăn Choàng' },
    face: { en: 'Cheeks', vi: 'Má & Kính' },
    prop: { en: 'Treats', vi: 'Phụ Kiện Tay' },
    aura: { en: 'Magic', vi: 'Hiệu Ứng' },
  },
  randomize: { en: 'Surprise Me', vi: 'Phối Ngẫu Nhiên' },
  resetOutfit: { en: 'Reset', vi: 'Mặc Định' },
  unlockAtDay: { en: 'Advent Day', vi: 'Mở Ngày' },
  goToAdvent: { en: 'Unlock in Advent →', vi: 'Mở ở Lịch 25 Ngày →' },
  expressionLabel: { en: 'Mood', vi: 'Biểu Cảm' },
  expressions: {
    happy: { en: 'Happy', vi: 'Vui Vẻ' },
    blush: { en: 'Blush', vi: 'Ngại Ngùng' },
    wink: { en: 'Wink', vi: 'Nháy Mắt' },
    sparkle: { en: 'Sparkle', vi: 'Long Lanh' },
    cozy: { en: 'Cozy', vi: 'Êm Ái' },
  },

  // Pastel Christmas Tree Decorator
  treeHeading: { en: 'Pastel Cat Christmas Tree', vi: 'Trang Trí Cây Thông Mèo Pastel' },
  treeSub: {
    en: 'Pick an ornament below and tap anywhere on the tree to hang it! Tap an ornament on the tree to remove it.',
    vi: 'Chọn món đồ bên dưới rồi chạm bất kỳ chỗ nào trên cây để treo! Chạm vào đồ đang treo để gỡ ra.',
  },
  treeTapHint: {
    en: 'Tap tree boughs to hang',
    vi: 'Chạm tán cây để treo',
  },
  treeOrnamentsCount: { en: 'Ornaments', vi: 'Đồ Trang Trí' },
  treeStyleLabel: { en: 'Tree Color', vi: 'Màu Cây Thông' },
  treeStyles: {
    mint: { en: 'Mint Frost', vi: 'Bạc Hà Tuyết' },
    pink: { en: 'Cotton Pink', vi: 'Hồng Kẹo Bông' },
    snow: { en: 'Snowy White', vi: 'Tuyết Trắng' },
  },
  treeTopperLabel: { en: 'Topper', vi: 'Đỉnh Cây' },
  treeToppers: {
    star: { en: 'Gold Star', vi: 'Sao Vàng' },
    crown: { en: 'Mew Crown', vi: 'Vương Miện' },
    bow: { en: 'Pink Bow', vi: 'Nơ Hồng' },
    snowflake: { en: 'Crystal', vi: 'Bông Tuyết' },
  },
  treeLightsOn: { en: 'Fairy Lights On', vi: 'Đèn Đang Bật' },
  treeLightsOff: { en: 'Lights Off', vi: 'Tắt Đèn' },
  treeKittyLabel: { en: 'Kitty by the Presents', vi: 'Bé Mèo Bên Hộp Quà' },
  treeOrnamentsLabel: { en: 'Ornament Box', vi: 'Hộp Đồ Trang Trí' },
  treeAutoDecorate: { en: 'Magic Decorate', vi: 'Trang Trí Tự Động' },
  treeUndo: { en: 'Undo', vi: 'Hoàn Tác' },
  treeClear: { en: 'Clear', vi: 'Dọn Cây' },
  treeSavePng: { en: 'Save Tree PNG', vi: 'Lưu Ảnh Cây PNG' },
  treePngSaved: {
    en: 'Your pastel Christmas tree snapshot is saved! 🎄✨',
    vi: 'Đã lưu ảnh cây thông Giáng Sinh pastel siêu xinh! 🎄✨',
  },
  treeMaxToast: {
    en: 'Tree is full of sparkle (28 ornaments max)! Tap any ornament to swap it ✨',
    vi: 'Cây đã rực rỡ tối đa (28 món)! Chạm vào món bất kỳ trên cây để đổi nhé ✨',
  },

  // Card Studio
  cardsHeading: { en: 'Christmas Card Studio', vi: 'Xưởng Thiệp Giáng Sinh Mèo Cưng' },
  cardsSub: {
    en: 'Design a cozy pastel cat postcard — save as PNG or share an animated gift envelope link!',
    vi: 'Tự tay thiết kế thiệp mèo pastel — tải ảnh PNG sắc nét hoặc gửi link phong bì quà động!',
  },
  pickCat: { en: 'Star Kitty', vi: 'Bé Mèo Nhân Vật Chính' },
  pickTheme: { en: 'Stationery Style', vi: 'Phong Cách Giấy Thiệp' },
  pickStickers: { en: 'Stickers (up to 4)', vi: 'Sticker Trang Trí (tối đa 4)' },
  toLabel: { en: 'To', vi: 'Gửi đến' },
  fromLabel: { en: 'From', vi: 'Từ' },
  messageLabel: { en: 'Holiday Message', vi: 'Lời Chúc Giáng Sinh' },
  toPlaceholder: { en: 'My Favorite Person', vi: 'Người Thương Của Mình' },
  fromPlaceholder: { en: 'Mew Mew & Friends', vi: 'Mew Mew & Hội Mèo' },
  presetLabel: { en: 'Quick Wishes', vi: 'Mẫu Lời Chúc Nhanh' },
  downloadPng: { en: 'Save PNG Postcard', vi: 'Tải Ảnh PNG' },
  copyShareLink: { en: 'Copy Gift Envelope Link', vi: 'Sao Chép Link Phong Bì Quà' },
  previewEnvelope: { en: 'Preview Envelope', vi: 'Xem Thử Phong Bì' },
  linkCopied: {
    en: 'Gift envelope link copied! Send it to a friend 💌',
    vi: 'Đã sao chép link phong bì quà! Gửi ngay cho người thương nha 💌',
  },
  pngSaved: {
    en: 'Postcard saved as PNG! ✨',
    vi: 'Đã lưu thiệp ảnh PNG siêu nét! ✨',
  },
  exporting: { en: 'Drawing postcard...', vi: 'Đang vẽ thiệp PNG...' },

  // Animated Gift Envelope Modal
  envelopeHeader: { en: 'A Special Holiday Delivery!', vi: 'Một Bức Thư Giáng Sinh Đặc Biệt!' },
  envelopeFor: { en: 'For', vi: 'Dành tặng' },
  envelopeFrom: { en: 'From', vi: 'Gửi từ' },
  envelopeTapHint: { en: 'Tap the paw wax seal to open!', vi: 'Chạm dấu sáp chân mèo để mở thư!' },
  envelopeEnterCafe: { en: 'Visit Mew Mew Cat Café & Make Your Own', vi: 'Ghé Tiệm Mèo Mew Mew & Tự Tạo Thiệp' },
} as const;
