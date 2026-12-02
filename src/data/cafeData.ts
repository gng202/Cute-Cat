import type {
  AccessoryItem,
  AdventDay,
  BiText,
  CafeTreat,
  CardTheme,
  CatCharacter,
  CatId,
  CatOutfit,
  GalleryPostcard,
  PlacedOrnament,
  StickerItem,
  TreeOrnamentKind,
  TreeState,
} from '../types';

export const CATS: CatCharacter[] = [
  {
    id: 'mewmew',
    name: { en: 'Mew Mew', vi: 'Mew Mew' },
    role: { en: 'Café Owner & Star Mascot', vi: 'Chủ Tiệm & Ngôi Sao Mèo' },
    personality: { en: 'Fluffy, magical & endlessly affectionate', vi: 'Bông mây, diệu kỳ & siêu quấn chủ' },
    bio: {
      en: 'A cotton-candy pink & cream cloud cat with strawberry ear tips, lavender-sparkle eyes, and the warmest holiday purr in town!',
      vi: 'Bé mèo mây kẹo bông hồng kem với chóp tai hồng dâu, đôi mắt tím lấp lánh và tiếng rừ rừ ấm áp nhất mùa đông!',
    },
    favoriteTreat: { en: 'Strawberry Cat Shortcake', vi: 'Bánh Kem Dâu Tai Mèo' },
    coatColor: '#fff2f7',
    earInnerColor: '#ff9ec8',
    accentColor: '#ff9cc6',
    eyeColor: '#b774e8',
    pattern: 'cloud',
    isMascot: true,
    defaultOutfit: {
      hat: 'ribbon-crown',
      scarf: 'jingle-bow',
      face: 'heart-cheeks',
      prop: 'cocoa',
      aura: 'sparkles',
    },
    badgeBg: '#ffe2f0',
    petMessages: [
      { en: 'Mew mew!! Welcome home to my cozy Christmas café! 👑💗', vi: 'Meo meo!! Chào mừng bạn về với tiệm mèo Giáng Sinh của Mew Mew! 👑💗' },
      { en: 'Mew mew~ my cloud tail wags extra fast when you pet me! ✨', vi: 'Meo meo~ chiếc đuôi mây của Mew Mew vẫy tít mù mỗi khi bạn vuốt ve nè! ✨' },
      { en: 'Purr-purr~ you make this winter sparkle like cotton candy! 🎀', vi: 'Rừ rừ~ có bạn ở đây mùa đông ngọt lịm như kẹo bông luôn đó! 🎀' },
    ],
    treatMessages: [
      { en: 'Mew mew!! Best Christmas treat in the whole snowy world! 🍓✨', vi: 'Meo meo!! Món ngon Giáng Sinh tuyệt đỉnh nhất thế giới tuyết! 🍓✨' },
      { en: 'Mew~ sharing sweet winter magic with you makes me so happy! 💕', vi: 'Meo~ chia sẻ phép màu mùa đông cùng bạn làm Mew Mew vui quá chừng! 💕' },
    ],
  },
  {
    id: 'mochi',
    name: { en: 'Mochi', vi: 'Mochi' },
    role: { en: 'Chief Cocoa Barista', vi: 'Bếp Trưởng Ca Cao Nóng' },
    personality: { en: 'Fluffy, dreamy & extra purry', vi: 'Bông xù, mơ màng & hay rừ rừ' },
    bio: {
      en: 'A cloud-soft Ragdoll who secretly adds two extra cat marshmallows to every mug of peppermint cocoa.',
      vi: 'Bé Ragdoll mềm như mây, lúc nào cũng lén bỏ thêm hai viên marshmallow hình mèo vào từng tách ca cao bạc hà.',
    },
    favoriteTreat: { en: 'Peppermint Cat Cocoa', vi: 'Ca Cao Bạc Hà Mèo Bông' },
    coatColor: '#fffbf7',
    earInnerColor: '#ffc2dc',
    accentColor: '#d7c0b7',
    eyeColor: '#6ca6dc',
    pattern: 'ragdoll',
    defaultOutfit: {
      hat: 'pink-santa',
      scarf: 'mint-knit',
      face: 'rosy',
      prop: 'cocoa',
      aura: 'snow',
    },
    badgeBg: '#ffe6f1',
    petMessages: [
      { en: 'Purrrr~ your hands are as warm as fresh cocoa! ☃️💗', vi: 'Rừ rừ~ tay bạn ấm như tách ca cao mới pha vậy! ☃️💗' },
      { en: 'Mew~ extra marshmallows for my favorite human!', vi: 'Meo~ tặng thêm marshmallow cho người bạn thương nhất!' },
      { en: 'Hehe, behind the ears please~ ✨', vi: 'Hihi, gãi sau tai thêm chút nữa đi mà~ ✨' },
    ],
    treatMessages: [
      { en: 'Yum!! Sweetest winter sip ever! 🎀', vi: 'Ngon xỉu!! Món mùa đông tuyệt nhất quả đất! 🎀' },
      { en: 'Mmm~ my whiskers are covered in whipped cream!', vi: 'Ưm~ ria mép Mochi dính đầy kem tươi rồi nè!' },
    ],
  },
  {
    id: 'matcha',
    name: { en: 'Matcha', vi: 'Matcha' },
    role: { en: 'Tree Decorator Extraordinaire', vi: 'Nghệ Nhân Trang Trí Cây Thông' },
    personality: { en: 'Playful, bubbly & sparkles-obsessed', vi: 'Tinh nghịch, rộn ràng & mê đồ lấp lánh' },
    bio: {
      en: 'A pastel calico kitten who hangs golden bells on the mint Christmas tree—and occasionally naps inside the ribbon box.',
      vi: 'Bé mèo tam thể pastel chuyên treo chuông vàng lên cây thông bạc hà — rồi thỉnh thoảng ngủ quên luôn trong hộp ruy băng.',
    },
    favoriteTreat: { en: '3D Cat Foam Matcha', vi: 'Matcha Latte Bọt Mèo 3D' },
    coatColor: '#fff7eb',
    earInnerColor: '#ffb7cf',
    accentColor: '#f5b895',
    eyeColor: '#56a88a',
    pattern: 'calico',
    defaultOutfit: {
      hat: 'mini-tree',
      scarf: 'gold-bell',
      face: 'star-freckles',
      prop: 'bell',
      aura: 'sparkles',
    },
    badgeBg: '#e4f8f1',
    petMessages: [
      { en: 'Jingle jingle! Let’s hang another star together! 🌟', vi: 'Leng keng! Cùng treo thêm ngôi sao nữa nhé! 🌟' },
      { en: 'Mew! You found my ticklish chin spot~', vi: 'Meo! Bạn tìm trúng chỗ nhột dưới cằm rồi~' },
      { en: 'Purr-fect! I’m glowing brighter than the fairy lights!', vi: 'Rừ rừ~ Matcha còn sáng hơn cả dây đèn nhấp nháy nữa!' },
    ],
    treatMessages: [
      { en: 'Woohoo! Energy for 100 more ornaments! 🎄', vi: 'Hoan hô! Nạp đầy năng lượng để treo thêm 100 quả châu! 🎄' },
      { en: 'So minty and cozy~ thank youuu!', vi: 'Thơm mát ấm áp quá trời~ cảm ơn bạn nhaaa!' },
    ],
  },
  {
    id: 'yuzu',
    name: { en: 'Yuzu', vi: 'Yuzu' },
    role: { en: 'Gingerbread Head Baker', vi: 'Thợ Làm Bánh Quy Gừng Trưởng' },
    personality: { en: 'Cheerful, rosy-cheeked & sweet', vi: 'Vui vẻ, má hồng & siêu ngọt ngào' },
    bio: {
      en: 'A peachy-orange tabby who wakes up before sunrise to frost sparkling paw-print cookies for every café visitor.',
      vi: 'Bé mèo mướp cam đào luôn thức dậy trước bình minh để vẽ kem lấp lánh lên từng chiếc bánh quy hình chân mèo.',
    },
    favoriteTreat: { en: 'Sparkle Paw Gingerbread', vi: 'Bánh Gừng Chân Mèo Lấp Lánh' },
    coatColor: '#ffdcb8',
    earInnerColor: '#ffaec9',
    accentColor: '#e89d6b',
    eyeColor: '#c97b3c',
    pattern: 'tabby',
    defaultOutfit: {
      hat: 'beret',
      scarf: 'candy-scarf',
      face: 'heart-cheeks',
      prop: 'candy-cane',
      aura: 'hearts',
    },
    badgeBg: '#ffefe0',
    petMessages: [
      { en: 'Fresh cookies coming right up—after five more pets! 🍪', vi: 'Bánh mới sắp ra lò — cho Yuzu thêm năm cái xoa đầu đã! 🍪' },
      { en: 'Hehe~ careful, there’s powdered sugar on my nose!', vi: 'Hihi~ coi chừng mũi Yuzu đang dính đường bột đó!' },
      { en: 'My heart feels just like a warm oven~ 🧡', vi: 'Trái tim Yuzu ấm áp như lò nướng bánh vậy~ 🧡' },
    ],
    treatMessages: [
      { en: 'Chef’s kiss!! Wait—I’m supposed to be the chef! 👩‍🍳', vi: 'Đỉnh của chóp!! Ủa khoan, Yuzu mới là đầu bếp mà! 👩‍🍳' },
      { en: 'Cronch cronch~ pure winter magic!', vi: 'Rộp rộp~ phép màu mùa đông là đây chứ đâu!' },
    ],
  },
  {
    id: 'taro',
    name: { en: 'Taro', vi: 'Taro' },
    role: { en: 'Advent Mail Carrier', vi: 'Người Đưa Thư Lịch Noel' },
    personality: { en: 'Gentle, shy & secret romantic', vi: 'Dịu dàng, bẽn lẽn & cực lãng mạn' },
    bio: {
      en: 'A plush lavender Scottish Fold who folds pastel postcards with tiny paws and always gets adorably tangled in fairy lights.',
      vi: 'Bé mèo tai cụp màu khoai môn chuyên gấp bưu thiếp pastel bằng đôi bàn chân nhỏ xíu và hay bị rối trong dây đèn lấp lánh.',
    },
    favoriteTreat: { en: 'Sleeping Kitten Macarons', vi: 'Macaron Mèo Ngủ Ngọt Ngào' },
    coatColor: '#e3d9f5',
    earInnerColor: '#f7b8d8',
    accentColor: '#b7a6dc',
    eyeColor: '#7a5ea8',
    pattern: 'fold',
    defaultOutfit: {
      hat: 'earmuffs',
      scarf: 'lavender-star',
      face: 'round-glasses',
      prop: 'gift-box',
      aura: 'fairy',
    },
    badgeBg: '#f0e9ff',
    petMessages: [
      { en: 'Eep~ my folded ears get extra warm when you pet me! 💜', vi: 'Ui~ đôi tai cụp của Taro ấm bừng lên mỗi khi bạn xoa đầu đó! 💜' },
      { en: 'I delivered a secret Christmas wish just for you~ 💌', vi: 'Taro có mang một điều ước Giáng Sinh bí mật dành riêng cho bạn nè~ 💌' },
      { en: 'Soft pats make the snowflakes dance slower...', vi: 'Những cái vuốt ve êm ái làm tuyết rơi dịu dàng hơn hẳn...' },
    ],
    treatMessages: [
      { en: 'Aww, you remembered my favorite lavender macaron! 🌸', vi: 'Ôi, bạn nhớ món macaron khoai môn Taro mê nhất luôn! 🌸' },
      { en: 'Mew~ thank you for taking care of the mail kitty!', vi: 'Meo~ cảm ơn bạn đã chăm sóc chú mèo đưa thư nha!' },
    ],
  },
  {
    id: 'berry',
    name: { en: 'Berry', vi: 'Berry' },
    role: { en: 'Ribbon & Gift Wrapper', vi: 'Chuyên Gia Gói Quà & Thắt Nơ' },
    personality: { en: 'Sassy-sweet, festive & fashionable', vi: 'Điệu đà, lễ hội & mê thời trang' },
    bio: {
      en: 'A rosy-cocoa tuxedo kitty with snowy white mittens who insists every Christmas parcel deserves a satin pink bow.',
      vi: 'Bé mèo tuxedo nâu dâu mang đôi vớ trắng tinh, luôn khẳng định hộp quà Noel nào cũng phải có chiếc nơ lụa hồng thật xinh.',
    },
    favoriteTreat: { en: 'Strawberry Cat Shortcake', vi: 'Bánh Kem Dâu Tai Mèo' },
    coatColor: '#8e6b78',
    earInnerColor: '#ffb7d5',
    accentColor: '#fff7fa',
    eyeColor: '#df5c8a',
    pattern: 'tuxedo',
    defaultOutfit: {
      hat: 'antlers',
      scarf: 'red-bow',
      face: 'rosy',
      prop: 'yarn',
      aura: 'hearts',
    },
    badgeBg: '#ffe3ee',
    petMessages: [
      { en: 'Careful not to mess up my ribbon—okay fine, keep petting! 🎀', vi: 'Cẩn thận kẻo rối nơ của Berry nhé—thôi được rồi, vuốt nữa đi! 🎀' },
      { en: 'Stylish AND cuddly—that’s the Berry guarantee~ 💅🐾', vi: 'Vừa sành điệu vừa êm mềm — đúng chuẩn Berry luôn~ 💅🐾' },
      { en: 'Purr~ you have fabulous taste in Christmas kitties!', vi: 'Rừ rừ~ gu chọn mèo Giáng Sinh của bạn đỉnh thật đó!' },
    ],
    treatMessages: [
      { en: 'Ooh, strawberry frosting!! Simply divine! 🍓', vi: 'Ôi, kem dâu tây!! Tuyệt mỹ không chê vào đâu được! 🍓' },
      { en: 'Now THIS is how you spoil a café icon~ ✨', vi: 'Đúng kiểu chiều chuộng ngôi sao của tiệm mèo rồi đó~ ✨' },
    ],
  },
  {
    id: 'pudding',
    name: { en: 'Pudding', vi: 'Pudding' },
    role: { en: 'Fireplace Purr Musician', vi: 'Nhạc Công Hộp Nhạc Bên Lò Sưởi' },
    personality: { en: 'Calm, melodic & snuggly', vi: 'Điềm tĩnh, yêu nhạc & thích ôm ấp' },
    bio: {
      en: 'A caramel-cream Siamese whose gentle purring matches the exact rhythm of the café’s wooden Christmas music box.',
      vi: 'Bé mèo Xiêm kem caramel có tiếng rừ rừ dịu nhẹ khớp từng nhịp với chiếc hộp nhạc Giáng Sinh bằng gỗ trong tiệm.',
    },
    favoriteTreat: { en: 'Honey Snow Pudding Parfait', vi: 'Parfait Pudding Tuyết Mật Ong' },
    coatColor: '#fff5e4',
    earInnerColor: '#f8bdd2',
    accentColor: '#9e7668',
    eyeColor: '#5c9be0',
    pattern: 'siamese',
    defaultOutfit: {
      hat: 'halo',
      scarf: 'cloud-scarf',
      face: 'rosy',
      prop: 'cocoa',
      aura: 'sparkles',
    },
    badgeBg: '#fff3de',
    petMessages: [
      { en: 'Hmm~ purr-la-la~ let’s listen to the snowfall together 🎵', vi: 'Ưm~ rừ là la~ cùng nhau nghe tiếng tuyết rơi nhé 🎵' },
      { en: 'You’re welcome to nap by the cushions anytime~ ☁️', vi: 'Lúc nào bạn mệt cứ ghé nệm êm nằm cạnh Pudding nhé~ ☁️' },
      { en: 'My little music-box heart is humming for you ✨', vi: 'Trái tim hộp nhạc nhỏ xíu của Pudding đang ngân nga vì bạn đó ✨' },
    ],
    treatMessages: [
      { en: 'Sweet like a winter lullaby~ thank you! 🍮', vi: 'Ngọt như khúc hát ru mùa đông vậy~ cảm ơn bạn nha! 🍮' },
      { en: 'Warm tummy, happy melody~ 🎶', vi: 'No bụng ấm lòng, giai điệu cũng vui tươi hơn~ 🎶' },
    ],
  },
];

export const CAT_MAP: Record<CatId, CatCharacter> = CATS.reduce((acc, cat) => {
  acc[cat.id] = cat;
  return acc;
}, {} as Record<CatId, CatCharacter>);

export const DEFAULT_OUTFITS: Record<CatId, CatOutfit> = CATS.reduce((acc, cat) => {
  acc[cat.id] = { ...cat.defaultOutfit };
  return acc;
}, {} as Record<CatId, CatOutfit>);

export const ACCESSORIES: AccessoryItem[] = [
  // HATS
  { id: 'none', slot: 'hat', name: { en: 'No Hat', vi: 'Không Đội Mũ' }, emoji: '✨' },
  { id: 'ribbon-crown', slot: 'hat', name: { en: 'Golden Ribbon Crown', vi: 'Vương Miện Nơ Vàng' }, emoji: '👑' },
  { id: 'pink-santa', slot: 'hat', name: { en: 'Pink Santa Hat', vi: 'Mũ Noel Hồng' }, emoji: '🎅' },
  { id: 'antlers', slot: 'hat', name: { en: 'Reindeer Antlers', vi: 'Sừng Tuần Lộc' }, emoji: '🦌' },
  { id: 'mini-tree', slot: 'hat', name: { en: 'Mini Tree Band', vi: 'Bờm Cây Thông' }, emoji: '🎄' },
  { id: 'beret', slot: 'hat', name: { en: 'Baker Beret', vi: 'Mũ Nồi Thợ Bánh' }, emoji: '🥐' },
  { id: 'earmuffs', slot: 'hat', name: { en: 'Fluffy Earmuffs', vi: 'Bịt Tai Bông' }, emoji: '🎧' },
  { id: 'halo', slot: 'hat', name: { en: 'Golden Halo', vi: 'Vòng Thiên Thần' }, emoji: '👼' },
  { id: 'snowflake-tiara', slot: 'hat', name: { en: 'Snowflake Tiara', vi: 'Vương Miện Tuyết' }, emoji: '💎', unlockAdventDay: 4 },
  { id: 'ginger-crown', slot: 'hat', name: { en: 'Gingerbread Crown', vi: 'Mũ Bánh Gừng' }, emoji: '🍪', unlockAdventDay: 11 },
  { id: 'velvet-hood', slot: 'hat', name: { en: 'Snow Bunny Hood', vi: 'Mũ Tai Thỏ Tuyết' }, emoji: '🐰', unlockAdventDay: 19 },

  // SCARVES
  { id: 'none', slot: 'scarf', name: { en: 'No Scarf', vi: 'Không Quàng Khăn' }, emoji: '✨' },
  { id: 'jingle-bow', slot: 'scarf', name: { en: 'Mew Jingle Bow', vi: 'Nơ Chuông Mew Mew' }, emoji: '🎀' },
  { id: 'mint-knit', slot: 'scarf', name: { en: 'Mint Knit Scarf', vi: 'Khăn Len Bạc Hà' }, emoji: '🧣' },
  { id: 'candy-scarf', slot: 'scarf', name: { en: 'Candy Cane Scarf', vi: 'Khăn Kẹo Gậy' }, emoji: '🍬' },
  { id: 'lavender-star', slot: 'scarf', name: { en: 'Lavender Star Scarf', vi: 'Khăn Tím Ngôi Sao' }, emoji: '💜' },
  { id: 'red-bow', slot: 'scarf', name: { en: 'Satin Pink Bow', vi: 'Nơ Lụa Hồng' }, emoji: '🩷' },
  { id: 'gold-bell', slot: 'scarf', name: { en: 'Gold Bell Collar', vi: 'Vòng Chuông Vàng' }, emoji: '🔔' },
  { id: 'cloud-scarf', slot: 'scarf', name: { en: 'Fluffy Cloud Scarf', vi: 'Khăn Mây Bông' }, emoji: '☁️' },
  { id: 'royal-cape', slot: 'scarf', name: { en: 'Santa Velvet Cape', vi: 'Áo Choàng Noel' }, emoji: '🧥', unlockAdventDay: 7 },
  { id: 'starry-ribbon', slot: 'scarf', name: { en: 'Starlight Ribbon', vi: 'Ruy Băng Ánh Sao' }, emoji: '🌟', unlockAdventDay: 16 },

  // FACE / CHEEKS & GLASSES
  { id: 'rosy', slot: 'face', name: { en: 'Rosy Blush', vi: 'Má Hồng Đào' }, emoji: '🌸' },
  { id: 'star-freckles', slot: 'face', name: { en: 'Star Freckles', vi: 'Tàn Nhang Sao' }, emoji: '⭐' },
  { id: 'heart-cheeks', slot: 'face', name: { en: 'Heart Cheeks', vi: 'Má Trái Tim' }, emoji: '💗' },
  { id: 'round-glasses', slot: 'face', name: { en: 'Gold Glasses', vi: 'Kính Tròn Vàng' }, emoji: '👓' },
  { id: 'snow-goggles', slot: 'face', name: { en: 'Pastel Goggles', vi: 'Kính Trượt Tuyết' }, emoji: '🥽' },
  { id: 'peppermint-shades', slot: 'face', name: { en: 'Heart Sunglasses', vi: 'Kính Râm Trái Tim' }, emoji: '🕶️', unlockAdventDay: 13 },
  { id: 'frost-sparkle', slot: 'face', name: { en: 'Frost Shimmer', vi: 'Nhũ Tuyết Long Lanh' }, emoji: '❄️', unlockAdventDay: 22 },

  // HELD PROPS
  { id: 'none', slot: 'prop', name: { en: 'Empty Paws', vi: 'Tay Trống' }, emoji: '🐾' },
  { id: 'cocoa', slot: 'prop', name: { en: 'Cat Cocoa Mug', vi: 'Cốc Ca Cao Mèo' }, emoji: '☕' },
  { id: 'candy-cane', slot: 'prop', name: { en: 'Candy Cane', vi: 'Kẹo Gậy Noel' }, emoji: '🍭' },
  { id: 'gift-box', slot: 'prop', name: { en: 'Pastel Gift Box', vi: 'Hộp Quà Pastel' }, emoji: '🎁' },
  { id: 'yarn', slot: 'prop', name: { en: 'Mint Yarn Ball', vi: 'Cuộn Len Bạc Hà' }, emoji: '🧶' },
  { id: 'bell', slot: 'prop', name: { en: 'Jingle Bell', vi: 'Chuông Vàng' }, emoji: '🔔' },
  { id: 'snowkitty', slot: 'prop', name: { en: 'Mini Snowkitty', vi: 'Mèo Tuyết Nhỏ' }, emoji: '⛄', unlockAdventDay: 9 },
  { id: 'star-wand', slot: 'prop', name: { en: 'Magic Star Wand', vi: 'Đũa Phép Ngôi Sao' }, emoji: '🪄', unlockAdventDay: 18 },
  { id: 'shortcake', slot: 'prop', name: { en: 'Strawberry Cake', vi: 'Bánh Kem Dâu' }, emoji: '🍰', unlockAdventDay: 24 },

  // MAGICAL AURAS
  { id: 'none', slot: 'aura', name: { en: 'Calm Cozy', vi: 'Tối Giản' }, emoji: '🫧' },
  { id: 'snow', slot: 'aura', name: { en: 'Soft Snowflakes', vi: 'Bông Tuyết Rơi' }, emoji: '❄️' },
  { id: 'hearts', slot: 'aura', name: { en: 'Pastel Hearts', vi: 'Tim Pastel Bay' }, emoji: '💕' },
  { id: 'sparkles', slot: 'aura', name: { en: 'Gold Sparkles', vi: 'Sao Vàng Lấp Lánh' }, emoji: '✨' },
  { id: 'fairy', slot: 'aura', name: { en: 'Fairy Lights', vi: 'Đèn Nhấp Nháy' }, emoji: '💡' },
  { id: 'aurora', slot: 'aura', name: { en: 'Cotton Aurora', vi: 'Cực Quang Kẹo Bông' }, emoji: '🌈', unlockAdventDay: 21 },
  { id: 'santa-stars', slot: 'aura', name: { en: 'Christmas Halo', vi: 'Vầng Hào Quang Noel' }, emoji: '🌠', unlockAdventDay: 25 },
];

export const STICKERS: StickerItem[] = [
  { id: 'tree', name: { en: 'Pastel Tree', vi: 'Cây Thông Pastel' }, emoji: '🎄', color: '#dff7ef' },
  { id: 'cocoa', name: { en: 'Cocoa Mug', vi: 'Ca Cao Nóng' }, emoji: '☕', color: '#ffe8f0' },
  { id: 'snowflake', name: { en: 'Snowflake', vi: 'Bông Tuyết' }, emoji: '❄️', color: '#eae6ff' },
  { id: 'paw', name: { en: 'Pink Paw', vi: 'Chân Mèo Hồng' }, emoji: '🐾', color: '#ffe3ef' },
  { id: 'ribbon', name: { en: 'Pink Bow', vi: 'Nơ Hồng Xinh' }, emoji: '🎀', color: '#ffe0ec' },
  { id: 'star', name: { en: 'Gold Star', vi: 'Ngôi Sao Vàng' }, emoji: '⭐', color: '#fff4d4' },
  { id: 'candy', name: { en: 'Candy Cane', vi: 'Kẹo Gậy Ngọt' }, emoji: '🍭', color: '#ffe5ee', unlockAdventDay: 2 },
  { id: 'bell', name: { en: 'Jingle Bell', vi: 'Chuông Giáng Sinh' }, emoji: '🔔', color: '#fff3d6', unlockAdventDay: 6 },
  { id: 'cookie', name: { en: 'Paw Cookie', vi: 'Bánh Gừng Mèo' }, emoji: '🍪', color: '#ffeedb', unlockAdventDay: 10 },
  { id: 'gift', name: { en: 'Magic Gift', vi: 'Hộp Quà Bí Mật' }, emoji: '🎁', color: '#f0e6ff', unlockAdventDay: 14 },
  { id: 'cake', name: { en: 'Berry Cake', vi: 'Bánh Kem Dâu' }, emoji: '🍰', color: '#ffe4ed', unlockAdventDay: 17 },
  { id: 'snowman', name: { en: 'Snowkitty', vi: 'Người Tuyết Mèo' }, emoji: '⛄', color: '#e2f7f3', unlockAdventDay: 23 },
];

export const CAFE_TREATS: CafeTreat[] = [
  {
    id: 'peppermint-cocoa',
    name: { en: 'Peppermint Cat Cocoa', vi: 'Ca Cao Bạc Hà Mèo Bông' },
    desc: {
      en: 'Velvety hot chocolate topped with two smiling vanilla kitten marshmallows and a mini candy cane.',
      vi: 'Sô-cô-la nóng sánh mịn phủ hai bé marshmallow mèo cười tít mắt cùng chiếc kẹo gậy bé xinh.',
    },
    emoji: '☕',
    hearts: 6,
    tag: { en: "Mochi's Pick", vi: 'Món tủ của Mochi' },
    cardColor: '#fff0f6',
  },
  {
    id: 'strawberry-shortcake',
    name: { en: 'Strawberry Cat Shortcake', vi: 'Bánh Kem Dâu Tai Mèo' },
    desc: {
      en: 'Fluffy Japanese sponge cake layered with pink Chantilly cream, sweet winter berries, and chocolate cat ears.',
      vi: 'Bánh bông lan Nhật mềm tan kẹp kem tươi hồng phấn, dâu tây mùa đông và đôi tai mèo sô-cô-la.',
    },
    emoji: '🍰',
    hearts: 8,
    tag: { en: "Mew Mew's Fave", vi: 'Món tủ Mew Mew' },
    cardColor: '#ffeef4',
  },
  {
    id: 'paw-gingerbread',
    name: { en: 'Sparkle Paw Gingerbread', vi: 'Bánh Gừng Chân Mèo Lấp Lánh' },
    desc: {
      en: 'Warm cinnamon-honey cookies glazed with pastel pink and iridescent sugar-frost paw pads.',
      vi: 'Bánh quy quế mật ong nướng ấm phủ đường kính hồng pastel và đệm chân lấp lánh ánh tuyết.',
    },
    emoji: '🍪',
    hearts: 5,
    tag: { en: 'Fresh from Oven', vi: 'Vừa Ra Lò' },
    cardColor: '#fff5e9',
  },
  {
    id: 'matcha-foam-latte',
    name: { en: '3D Cat Foam Matcha', vi: 'Matcha Latte Bọt Mèo 3D' },
    desc: {
      en: 'Creamy Uji matcha whisked with oat milk and crowned with a chubby 3D milk-foam kitten peeking out.',
      vi: 'Trà xanh Uji béo mịn đánh cùng sữa yến mạch, nổi bật với chú mèo bọt sữa 3D ló đầu siêu cưng.',
    },
    emoji: '🍵',
    hearts: 6,
    tag: { en: "Matcha's Special", vi: 'Đặc Biệt Của Matcha' },
    cardColor: '#eafaf4',
  },
  {
    id: 'kitten-macarons',
    name: { en: 'Sleeping Kitten Macarons', vi: 'Macaron Mèo Ngủ Ngọt Ngào' },
    desc: {
      en: 'Pastel lavender-blueberry and strawberry-rose macarons hand-piped with peaceful sleeping kitty faces.',
      vi: 'Macaron việt quất oải hương và dâu hoa hồng được vẽ tay khuôn mặt mèo đang ngủ ngon lành.',
    },
    emoji: '🧁',
    hearts: 7,
    tag: { en: "Taro's Favorite", vi: 'Taro Mê Tít' },
    cardColor: '#f3edff',
  },
  {
    id: 'snow-pudding',
    name: { en: 'Honey Snow Pudding Parfait', vi: 'Parfait Pudding Tuyết Mật Ong' },
    desc: {
      en: 'Silky caramel custard layered with fluffy whipped snow cream, star sprinkles, and a golden sugar bell.',
      vi: 'Pudding caramel mềm mượt xen kẽ kem tuyết bồng bềnh, cốm sao và chuông đường vàng óng.',
    },
    emoji: '🍮',
    hearts: 7,
    tag: { en: 'Cozy Night Treat', vi: 'Món Đêm Ấm Áp' },
    cardColor: '#fff8e7',
  },
];

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const GALLERY_POSTCARDS: GalleryPostcard[] = [
  {
    id: 'mewmew-crown',
    src: publicAsset('art/gallery-mewmew.jpg'),
    title: { en: "Mew Mew's Starlight Crown", vi: 'Vương Miện Ánh Sao Của Mew Mew' },
    caption: {
      en: 'Our flagship cotton-candy cloud kitty curled up beside her sparkling pastel mini tree and pink marshmallow cocoa.',
      vi: 'Bé mèo mây kẹo bông chủ tiệm cuộn tròn bên cây thông mini lấp lánh và tách ca cao marshmallow hồng ngọt ngào.',
    },
    cats: ['mewmew'],
    washiColor: '#ff9ec8',
  },
  {
    id: 'hero-cafe',
    src: publicAsset('art/hero-cafe.jpg'),
    title: { en: 'Mew Mew Winter Lounge', vi: 'Phòng Ấm Tiệm Mèo Mew Mew' },
    caption: {
      en: 'Twinkling fairy lights, a mint frosted tree, and cozy kitties waiting for the snow to sparkle outside.',
      vi: 'Ánh đèn lấp lánh, cây thông bạc hà phủ tuyết và hội mèo tròn xoe đang ngắm tuyết rơi bên khung cửa sổ.',
    },
    cats: ['mewmew', 'mochi', 'matcha', 'yuzu'],
    washiColor: '#ffb7d5',
  },
  {
    id: 'cocoa-time',
    src: publicAsset('art/gallery-cocoa.jpg'),
    title: { en: 'Marshmallow Cocoa Time', vi: 'Giờ Uống Ca Cao Marshmallow' },
    caption: {
      en: 'Mochi and Yuzu sharing steaming cups of peppermint cocoa topped with smiling kitten marshmallows by the frosty window.',
      vi: 'Mochi và Yuzu cùng thưởng thức hai tách ca cao bạc hà nóng hổi với bọt mèo cười xinh bên cửa sổ tuyết rơi.',
    },
    cats: ['mochi', 'yuzu'],
    washiColor: '#b8f2e6',
  },
  {
    id: 'pastel-tree',
    src: publicAsset('art/gallery-tree.jpg'),
    title: { en: 'Trimming the Pastel Tree', vi: 'Cùng Trang Trí Cây Thông Pastel' },
    caption: {
      en: 'Matcha hangs the golden bell while Berry wraps ornaments—and Taro gets joyfully tangled in warm fairy lights!',
      vi: 'Matcha kiễng chân treo chuông vàng, Berry ôm quả châu còn Taro thì vui vẻ quấn tròn trong dây đèn sáng rực!',
    },
    cats: ['matcha', 'taro', 'berry'],
    washiColor: '#d8c7ff',
  },
  {
    id: 'snow-wonderland',
    src: publicAsset('art/gallery-snow.jpg'),
    title: { en: 'Snowy Paw Wonderland', vi: 'Xứ Sở Dấu Chân Tuyết Trắng' },
    caption: {
      en: 'Bundled in earmuffs and tiny snow booties, the café crew builds a winking giant snowkitty under lavender skies.',
      vi: 'Quấn khăn len, đeo bịt tai bông và mang ủng nhỏ xíu, cả hội cùng đắp chú mèo tuyết nháy mắt dưới bầu trời tím hồng.',
    },
    cats: ['pudding', 'matcha', 'berry'],
    washiColor: '#ffd4a8',
  },
  {
    id: 'patisserie',
    src: publicAsset('art/gallery-patisserie.jpg'),
    title: { en: 'Holiday Kitty Patisserie', vi: 'Tiệc Bánh Ngọt Mèo Giáng Sinh' },
    caption: {
      en: 'Strawberry cat-ear shortcake, sleeping kitten macarons, sparkle paw cookies, and one very eager little taster!',
      vi: 'Bánh kem dâu tai mèo, macaron mèo ngủ, bánh quy chân mèo lấp lánh và một vị khách nhỏ mắt long lanh chờ nếm thử!',
    },
    cats: ['yuzu', 'taro'],
    washiColor: '#ffc2dc',
  },
];

export const CARD_THEMES: CardTheme[] = [
  {
    id: 'cotton',
    name: { en: 'Cotton Candy', vi: 'Kẹo Bông Hồng' },
    bgStart: '#fff2f8',
    bgEnd: '#ffd9eb',
    border: '#f7a9cb',
    accent: '#e06396',
    ink: '#5b3c4a',
    badgeBg: '#ffffff',
  },
  {
    id: 'lavender',
    name: { en: 'Snowy Lavender', vi: 'Oải Hương Tuyết' },
    bgStart: '#f5f1ff',
    bgEnd: '#dfd3ff',
    border: '#bfa9f7',
    accent: '#7e63c9',
    ink: '#483b66',
    badgeBg: '#ffffff',
  },
  {
    id: 'mint',
    name: { en: 'Mint Frosting', vi: 'Kem Bạc Hà' },
    bgStart: '#edfcf8',
    bgEnd: '#c8f5e9',
    border: '#8fdcc8',
    accent: '#3b9b83',
    ink: '#31574e',
    badgeBg: '#ffffff',
  },
  {
    id: 'cocoa',
    name: { en: 'Warm Vanilla', vi: 'Vani Ấm Áp' },
    bgStart: '#fffaf2',
    bgEnd: '#ffe6ca',
    border: '#f2be8f',
    accent: '#c97848',
    ink: '#5e4033',
    badgeBg: '#ffffff',
  },
];

export const CARD_PRESETS: BiText[] = [
  {
    en: 'Wishing you a purr-fectly cozy Christmas filled with warm cocoa, soft snow, and endless cuddles! 🎄🐾',
    vi: 'Chúc bạn một mùa Giáng Sinh ấm áp như tách ca cao nóng, dịu êm như tuyết rơi và ngập tràn yêu thương! 🎄🐾',
  },
  {
    en: 'May your December sparkle like fairy lights and feel as soft as Mew Mew’s cloud tail! ✨🐱',
    vi: 'Chúc tháng 12 của bạn lấp lánh như dây đèn sao và êm dịu như chiếc đuôi mây của Mew Mew! ✨🐱',
  },
  {
    en: 'Sending you a giant holiday paw hug and extra marshmallows from Mew Mew Cat Café! 💌☕',
    vi: 'Gửi tặng bạn một cái ôm chân mèo thật chặt cùng thật nhiều marshmallow từ Tiệm Mèo Mew Mew! 💌☕',
  },
  {
    en: 'You are my favorite gift this winter—Merry Christmas & stay sweet always! 🎀💗',
    vi: 'Bạn chính là món quà tuyệt vời nhất mùa đông này — Giáng Sinh an lành và luôn rạng rỡ nhé! 🎀💗',
  },
];

// Pastel Christmas Tree Ornament Catalog
export const TREE_ORNAMENTS: TreeOrnamentKind[] = [
  { id: 'cat-pink', name: { en: 'Mew Pink Bauble', vi: 'Châu Mèo Hồng' }, emoji: '🐱', bg: '#ffd4e8', ring: '#ff8ebb' },
  { id: 'cat-gold', name: { en: 'Gold Kitty Charm', vi: 'Chuông Mèo Vàng' }, emoji: '😺', bg: '#fff0c4', ring: '#f2b84b' },
  { id: 'bow', name: { en: 'Satin Ribbon Bow', vi: 'Nơ Lụa Hồng' }, emoji: '🎀', bg: '#ffe0ee', ring: '#f57eb0' },
  { id: 'candy', name: { en: 'Candy Cane', vi: 'Kẹo Gậy Noel' }, emoji: '🍭', bg: '#ffe6ef', ring: '#ff7fa9' },
  { id: 'bell', name: { en: 'Jingle Bell', vi: 'Chuông Vàng' }, emoji: '🔔', bg: '#fff3ce', ring: '#e8b343' },
  { id: 'star', name: { en: 'Sugar Star', vi: 'Sao Đường Vàng' }, emoji: '⭐', bg: '#fff7d6', ring: '#f0bc4d' },
  { id: 'snowflake', name: { en: 'Crystal Flake', vi: 'Bông Tuyết' }, emoji: '❄️', bg: '#e6f5ff', ring: '#8ec7f5' },
  { id: 'paw', name: { en: 'Pink Paw Tag', vi: 'Chân Mèo Hồng' }, emoji: '🐾', bg: '#ffe6f2', ring: '#f28bb9' },
  { id: 'cookie', name: { en: 'Gingerbread', vi: 'Bánh Gừng' }, emoji: '🍪', bg: '#ffeed9', ring: '#d99862' },
  { id: 'heart', name: { en: 'Cotton Heart', vi: 'Tim Kẹo Bông' }, emoji: '💗', bg: '#ffe2f0', ring: '#f77eb2' },
  { id: 'gift', name: { en: 'Mini Parcel', vi: 'Hộp Quà Nhỏ' }, emoji: '🎁', bg: '#eee5ff', ring: '#a88ef5' },
  { id: 'cocoa', name: { en: 'Mini Cocoa', vi: 'Cốc Ca Cao' }, emoji: '☕', bg: '#f7ebe3', ring: '#c7967d' },
  { id: 'berry', name: { en: 'Sweet Berry', vi: 'Dâu Tây Ngọt' }, emoji: '🍓', bg: '#ffe4ea', ring: '#f06c8e' },
  { id: 'moon', name: { en: 'Dreamy Moon', vi: 'Trăng Mơ Mộng' }, emoji: '🌙', bg: '#f1e9ff', ring: '#b096f5' },
];

export const DEFAULT_TREE_ORNAMENTS: PlacedOrnament[] = [
  { uid: 'seed-1', kindId: 'cat-pink', x: 180, y: 138 },
  { uid: 'seed-2', kindId: 'bow', x: 146, y: 186 },
  { uid: 'seed-3', kindId: 'bell', x: 214, y: 192 },
  { uid: 'seed-4', kindId: 'star', x: 180, y: 224 },
  { uid: 'seed-5', kindId: 'candy', x: 126, y: 256 },
  { uid: 'seed-6', kindId: 'snowflake', x: 232, y: 262 },
  { uid: 'seed-7', kindId: 'paw', x: 168, y: 298 },
  { uid: 'seed-8', kindId: 'gift', x: 214, y: 312 },
];

export const DEFAULT_TREE_STATE: TreeState = {
  style: 'mint',
  topper: 'star',
  lightsOn: true,
  catId: 'mewmew',
  ornaments: DEFAULT_TREE_ORNAMENTS,
};

export const AUTO_TREE_LAYOUT: Omit<PlacedOrnament, 'uid'>[] = [
  { kindId: 'cat-pink', x: 180, y: 124 },
  { kindId: 'star', x: 154, y: 162 },
  { kindId: 'bow', x: 206, y: 166 },
  { kindId: 'snowflake', x: 132, y: 206 },
  { kindId: 'cat-gold', x: 180, y: 204 },
  { kindId: 'candy', x: 226, y: 210 },
  { kindId: 'bell', x: 112, y: 256 },
  { kindId: 'heart', x: 158, y: 252 },
  { kindId: 'berry', x: 204, y: 258 },
  { kindId: 'moon', x: 246, y: 264 },
  { kindId: 'cookie', x: 102, y: 308 },
  { kindId: 'paw', x: 148, y: 304 },
  { kindId: 'gift', x: 196, y: 310 },
  { kindId: 'cocoa', x: 244, y: 312 },
];

const BOX_COLORS = ['#ffe4f0', '#eee6ff', '#dff9f2', '#fff1df', '#ffe9f3'];
const RIBBON_COLORS = ['#ff8ebb', '#a98ef5', '#5ec7ae', '#f5a96b', '#f278a8'];

export const ADVENT_DAYS: AdventDay[] = [
  {
    day: 1,
    title: { en: 'First Snowflake Purr', vi: 'Bông Tuyết Đầu Mùa' },
    fortune: {
      en: 'December begins! Mew Mew wishes every chilly morning brings you a warm mug and a soft reason to smile.',
      vi: 'Tháng 12 gõ cửa rồi! Mew Mew chúc mỗi sáng se lạnh của bạn luôn có một tách trà ấm và thật nhiều nụ cười dịu êm.',
    },
    catId: 'mewmew',
    emoji: '❄️',
    boxColor: BOX_COLORS[0],
    ribbonColor: RIBBON_COLORS[0],
    reward: { type: 'hearts', amount: 8, label: { en: '+8 Affection to All Kitties', vi: '+8 Tim cho Tất Cả Bé Mèo' } },
  },
  {
    day: 2,
    title: { en: 'Candy Cane Whiskers', vi: 'Ria Mèo Kẹo Gậy' },
    fortune: {
      en: 'Sweet surprises are already heading your way—Yuzu tucked a peppermint candy cane right behind the counter!',
      vi: 'Điều ngọt ngào đang trên đường tìm đến bạn đó — Yuzu vừa giấu một cây kẹo gậy bạc hà ngay sau quầy!',
    },
    catId: 'yuzu',
    emoji: '🍭',
    boxColor: BOX_COLORS[1],
    ribbonColor: RIBBON_COLORS[1],
    reward: { type: 'sticker', id: 'candy' },
  },
  {
    day: 3,
    title: { en: 'Cozy Scarf Weather', vi: 'Ngày Quàng Khăn Ấm' },
    fortune: {
      en: 'Wrap up extra snug today! A tiny moment of rest will recharge your whole heart.',
      vi: 'Nhớ quàng khăn thật ấm hôm nay nhé! Một phút nghỉ ngơi nhẹ nhàng sẽ nạp lại năng lượng cho trái tim bạn.',
    },
    catId: 'taro',
    emoji: '🧣',
    boxColor: BOX_COLORS[2],
    ribbonColor: RIBBON_COLORS[2],
    reward: { type: 'hearts', amount: 10, label: { en: '+10 Warm Scarf Hearts', vi: '+10 Tim Khăn Len Ấm' } },
  },
  {
    day: 4,
    title: { en: 'Royal Snowflake Sparkle', vi: 'Vương Miện Tuyết Lấp Lánh' },
    fortune: {
      en: 'You deserve to feel magical like winter royalty—even in fuzzy socks!',
      vi: 'Bạn xứng đáng cảm thấy lung linh như hoàng gia mùa đông — kể cả khi đang mang đôi tất bông ở nhà!',
    },
    catId: 'berry',
    emoji: '👑',
    boxColor: BOX_COLORS[3],
    ribbonColor: RIBBON_COLORS[3],
    reward: { type: 'accessory', id: 'snowflake-tiara' },
  },
  {
    day: 5,
    title: { en: 'Music Box Lullaby', vi: 'Khúc Nhạc Hộp Gỗ' },
    fortune: {
      en: 'Pause and listen closely: Pudding is humming your lucky December melody by the window.',
      vi: 'Dừng lại một nhịp lắng nghe nhé: Pudding đang ngân nga giai điệu may mắn tháng 12 bên khung cửa sổ đó.',
    },
    catId: 'pudding',
    emoji: '🎵',
    boxColor: BOX_COLORS[4],
    ribbonColor: RIBBON_COLORS[4],
    reward: { type: 'hearts', amount: 10, label: { en: '+10 Melody Hearts', vi: '+10 Tim Giai Điệu' } },
  },
  {
    day: 6,
    title: { en: 'Golden Bell Charm', vi: 'Chuông Vàng Leng Keng' },
    fortune: {
      en: 'Ring-a-ling! Good news is chiming closer than you think.',
      vi: 'Leng keng leng keng! Tin vui đang ngân vang và tiến đến gần bạn hơn bạn nghĩ đó.',
    },
    catId: 'matcha',
    emoji: '🔔',
    boxColor: BOX_COLORS[0],
    ribbonColor: RIBBON_COLORS[2],
    reward: { type: 'sticker', id: 'bell' },
  },
  {
    day: 7,
    title: { en: 'Velvet Santa Swirl', vi: 'Áo Choàng Nhung Noel' },
    fortune: {
      en: 'Berry stitched a pastel velvet Santa cape—wear kindness boldly and watch it sparkle back at you!',
      vi: 'Berry vừa may chiếc áo choàng Noel nhung mềm — cứ trao đi sự dịu dàng rồi phép màu sẽ quay lại với bạn!',
    },
    catId: 'berry',
    emoji: '🧥',
    boxColor: BOX_COLORS[1],
    ribbonColor: RIBBON_COLORS[0],
    reward: { type: 'accessory', id: 'royal-cape' },
  },
  {
    day: 8,
    title: { en: 'Extra Marshmallow Day', vi: 'Ngày Thêm Marshmallow' },
    fortune: {
      en: 'Life is sweeter with a little extra fluff—treat yourself to your favorite snack today!',
      vi: 'Cuộc sống ngọt ngào hơn khi có thêm chút bông xốp — hôm nay nhớ tự thưởng món ngon mình thích nha!',
    },
    catId: 'mochi',
    emoji: '☕',
    boxColor: BOX_COLORS[2],
    ribbonColor: RIBBON_COLORS[1],
    reward: { type: 'hearts', amount: 12, label: { en: '+12 Marshmallow Hearts', vi: '+12 Tim Marshmallow' } },
  },
  {
    day: 9,
    title: { en: 'Tiny Snowkitty Friend', vi: 'Bạn Mèo Tuyết Nhỏ Xíu' },
    fortune: {
      en: 'We rolled a tiny snowkitty that never melts! Carry a bit of playful wonder wherever you go.',
      vi: 'Tụi mình vừa nặn một bé mèo tuyết không bao giờ tan! Hãy mang theo chút hồn nhiên này đi khắp nơi nhé.',
    },
    catId: 'matcha',
    emoji: '⛄',
    boxColor: BOX_COLORS[3],
    ribbonColor: RIBBON_COLORS[2],
    reward: { type: 'accessory', id: 'snowkitty' },
  },
  {
    day: 10,
    title: { en: 'Warm Oven Magic', vi: 'Phép Màu Lò Bánh Ấm' },
    fortune: {
      en: 'Cinnamon & vanilla fill the café! Something you’ve been working patiently on is about to turn out wonderfully.',
      vi: 'Hương quế và vani thơm lừng cả tiệm! Điều bạn kiên nhẫn vun đắp bấy lâu sắp nở hoa thật đẹp rồi đó.',
    },
    catId: 'yuzu',
    emoji: '🍪',
    boxColor: BOX_COLORS[4],
    ribbonColor: RIBBON_COLORS[3],
    reward: { type: 'sticker', id: 'cookie' },
  },
  {
    day: 11,
    title: { en: 'Gingerbread Royalty', vi: 'Vương Miện Bánh Gừng' },
    fortune: {
      en: 'Yuzu crowned today National Cute Cookie Day! Unlock the Gingerbread Crown for any kitty.',
      vi: 'Yuzu tuyên bố hôm nay là Ngày Bánh Quy Đáng Yêu! Mở khóa ngay Mũ Bánh Gừng cho các bé mèo.',
    },
    catId: 'yuzu',
    emoji: '🥐',
    boxColor: BOX_COLORS[0],
    ribbonColor: RIBBON_COLORS[3],
    reward: { type: 'accessory', id: 'ginger-crown' },
  },
  {
    day: 12,
    title: { en: 'Halfway to Christmas!', vi: 'Đi Được Nửa Đường Tới Noel!' },
    fortune: {
      en: 'Twelve days of cozy magic down! Celebrate the small wins that brought you here.',
      vi: 'Đã qua 12 ngày mùa đông diệu kỳ rồi! Hãy mỉm cười ăn mừng những niềm vui nhỏ bé đã đồng hành cùng bạn nhé.',
    },
    catId: 'taro',
    emoji: '🌟',
    boxColor: BOX_COLORS[1],
    ribbonColor: RIBBON_COLORS[1],
    reward: { type: 'hearts', amount: 15, label: { en: '+15 Halfway Celebration Hearts', vi: '+15 Tim Mừng Nửa Chặng Đường' } },
  },
  {
    day: 13,
    title: { en: 'Sweetheart Shades', vi: 'Kính Râm Trái Tim' },
    fortune: {
      en: 'The snow is shining so bright you’ll need rosy heart sunglasses! Keep looking at the bright side.',
      vi: 'Tuyết sáng lấp lánh quá nên phải đeo kính trái tim thôi! Luôn nhìn về phía rực rỡ nhất nha.',
    },
    catId: 'berry',
    emoji: '🕶️',
    boxColor: BOX_COLORS[2],
    ribbonColor: RIBBON_COLORS[4],
    reward: { type: 'accessory', id: 'peppermint-shades' },
  },
  {
    day: 14,
    title: { en: 'Secret Pastel Parcel', vi: 'Hộp Quà Pastel Bí Mật' },
    fortune: {
      en: 'Taro wrapped an extra-special sticker for your holiday cards—send a kind note to someone you miss!',
      vi: 'Taro vừa gói một chiếc sticker siêu xinh cho xưởng thiệp — hãy gửi lời chúc tới người bạn đang nhớ nhé!',
    },
    catId: 'taro',
    emoji: '🎁',
    boxColor: BOX_COLORS[3],
    ribbonColor: RIBBON_COLORS[1],
    reward: { type: 'sticker', id: 'gift' },
  },
  {
    day: 15,
    title: { en: 'Purr-fect Nap Forecast', vi: 'Dự Báo Giấc Ngủ Êm' },
    fortune: {
      en: 'Forecast calls for 100% chance of cozy blankets and peaceful dreams tonight.',
      vi: 'Dự báo thời tiết tối nay có 100% cơ hội chăn ấm nệm êm và những giấc mơ ngọt ngào.',
    },
    catId: 'pudding',
    emoji: '☁️',
    boxColor: BOX_COLORS[4],
    ribbonColor: RIBBON_COLORS[0],
    reward: { type: 'hearts', amount: 12, label: { en: '+12 Cozy Blanket Hearts', vi: '+12 Tim Chăn Ấm' } },
  },
  {
    day: 16,
    title: { en: 'Starlight Satin Ribbon', vi: 'Ruy Băng Ánh Sao' },
    fortune: {
      en: 'Tie a starlight ribbon around your biggest wish—the winter sky is listening!',
      vi: 'Buộc chiếc ruy băng ánh sao quanh điều ước lớn nhất của bạn nhé — bầu trời mùa đông đang lắng nghe đó!',
    },
    catId: 'matcha',
    emoji: '🎀',
    boxColor: BOX_COLORS[0],
    ribbonColor: RIBBON_COLORS[1],
    reward: { type: 'accessory', id: 'starry-ribbon' },
  },
  {
    day: 17,
    title: { en: 'Strawberry Shortcake Day', vi: 'Tiệc Bánh Kem Dâu' },
    fortune: {
      en: 'Every day deserves a tiny celebration—here’s a sweet strawberry cake sticker for your cards!',
      vi: 'Mỗi ngày đều xứng đáng có một buổi tiệc nhỏ — tặng bạn sticker bánh kem dâu để trang trí thiệp nè!',
    },
    catId: 'mochi',
    emoji: '🍰',
    boxColor: BOX_COLORS[1],
    ribbonColor: RIBBON_COLORS[0],
    reward: { type: 'sticker', id: 'cake' },
  },
  {
    day: 18,
    title: { en: 'Kitten Star Wand', vi: 'Đũa Phép Ngôi Sao Mèo' },
    fortune: {
      en: 'Swish and sparkle! You already have the magic to brighten someone’s whole week.',
      vi: 'Vẩy nhẹ một cái là lấp lánh ngay! Chính bạn đã mang phép màu làm bừng sáng cả tuần của ai đó rồi.',
    },
    catId: 'taro',
    emoji: '🪄',
    boxColor: BOX_COLORS[2],
    ribbonColor: RIBBON_COLORS[1],
    reward: { type: 'accessory', id: 'star-wand' },
  },
  {
    day: 19,
    title: { en: 'Fluffy Snow Bunny Hood', vi: 'Mũ Tai Thỏ Tuyết Bông' },
    fortune: {
      en: 'A cat wearing a snow bunny hood?! Maximum cuteness achieved—stay playful and warm!',
      vi: 'Mèo đội mũ tai thỏ tuyết luôn á?! Đạt mức độ đáng yêu tối đa rồi — luôn vui tươi ấm áp nhé!',
    },
    catId: 'mochi',
    emoji: '🐰',
    boxColor: BOX_COLORS[3],
    ribbonColor: RIBBON_COLORS[4],
    reward: { type: 'accessory', id: 'velvet-hood' },
  },
  {
    day: 20,
    title: { en: 'Five Sleeps to Go!', vi: 'Chỉ Còn 5 Đêm Nữa Thôi!' },
    fortune: {
      en: 'The fairy lights are glowing extra bright! Gather your favorite songs and cozy treats.',
      vi: 'Đèn Giáng Sinh đang sáng rực hơn bao giờ hết! Chuẩn bị sẵn bản nhạc yêu thích và bánh ngọt thôi nào.',
    },
    catId: 'pudding',
    emoji: '✨',
    boxColor: BOX_COLORS[4],
    ribbonColor: RIBBON_COLORS[2],
    reward: { type: 'hearts', amount: 15, label: { en: '+15 Countdown Sparkle Hearts', vi: '+15 Tim Đếm Ngược Lung Linh' } },
  },
  {
    day: 21,
    title: { en: 'Winter Solstice Aurora', vi: 'Cực Quang Đêm Đông Chí' },
    fortune: {
      en: 'On the longest winter night, pastel cotton-candy auroras dance across Mew Mew Café!',
      vi: 'Trong đêm mùa đông dài nhất năm, dải cực quang kẹo bông pastel đang khiêu vũ trên mái Tiệm Mèo Mew Mew!',
    },
    catId: 'taro',
    emoji: '🌈',
    boxColor: BOX_COLORS[0],
    ribbonColor: RIBBON_COLORS[1],
    reward: { type: 'accessory', id: 'aurora' },
  },
  {
    day: 22,
    title: { en: 'Frost Shimmer Glow', vi: 'Ánh Nhũ Tuyết Long Lanh' },
    fortune: {
      en: 'Every frosty morning holds delicate beauty—unlock Frost Shimmer blush for your kitties!',
      vi: 'Mỗi sớm mai sương tuyết đều ẩn chứa vẻ đẹp tinh khôi — mở khóa má nhũ tuyết cho các bé mèo nha!',
    },
    catId: 'berry',
    emoji: '💎',
    boxColor: BOX_COLORS[1],
    ribbonColor: RIBBON_COLORS[2],
    reward: { type: 'accessory', id: 'frost-sparkle' },
  },
  {
    day: 23,
    title: { en: 'Snowkitty Postcard Stamp', vi: 'Tem Mèo Tuyết Bưu Thiếp' },
    fortune: {
      en: 'Almost Christmas Eve! Don’t forget to craft a sweet postcard for someone special.',
      vi: 'Sắp đến Đêm Giáng Sinh rồi! Đừng quên ghé Xưởng Thiệp tạo một tấm bưu thiếp gửi người thương nha.',
    },
    catId: 'matcha',
    emoji: '💌',
    boxColor: BOX_COLORS[2],
    ribbonColor: RIBBON_COLORS[0],
    reward: { type: 'sticker', id: 'snowman' },
  },
  {
    day: 24,
    title: { en: 'Christmas Eve Feast', vi: 'Đêm Tiệc Giáng Sinh' },
    fortune: {
      en: 'All seven kittens are gathered around the strawberry shortcake waiting for midnight bells. Sweet Eve wishes!',
      vi: 'Cả bảy bé mèo đang quây quần bên bánh kem dâu chờ tiếng chuông nửa đêm. Chúc bạn Đêm Giáng Sinh thật ngọt ngào!',
    },
    catId: 'yuzu',
    emoji: '🎄',
    boxColor: BOX_COLORS[3],
    ribbonColor: RIBBON_COLORS[4],
    reward: { type: 'accessory', id: 'shortcake' },
  },
  {
    day: 25,
    title: { en: 'Merry Christmas from Mew Mew!', vi: 'Giáng Sinh An Lành Từ Mew Mew!' },
    fortune: {
      en: 'Mew mew!! Merry Christmas!! Thank you for filling Mew Mew Cat Café with purrs, warmth, and pastel joy all season long! 🎄💗🐱',
      vi: 'Meo meo!! Chúc Mừng Giáng Sinh!! Cảm ơn bạn đã mang tiếng cười, hơi ấm và niềm vui pastel đến Tiệm Mèo Mew Mew suốt mùa đông! 🎄💗🐱',
    },
    catId: 'mewmew',
    emoji: '🌠',
    boxColor: '#ffe3f1',
    ribbonColor: '#f2b84b',
    reward: { type: 'accessory', id: 'santa-stars' },
  },
];

export function getAccessoryById(id: string): AccessoryItem | undefined {
  return ACCESSORIES.find((a) => a.id === id);
}

export function getStickerById(id: string): StickerItem | undefined {
  return STICKERS.find((s) => s.id === id);
}

export function getTreeOrnamentKind(id: string): TreeOrnamentKind {
  return TREE_ORNAMENTS.find((item) => item.id === id) ?? TREE_ORNAMENTS[0];
}
