export type RouteKey = 'home' | 'catalogue' | 'patterns' | 'blog';

export type CategoryFilter = 'all' | 'bags' | 'wearables' | 'amigurumi' | 'home';
export type FiberFilter = 'all' | 'cotton' | 'merino' | 'chenille';
export type PriceFilter = 'all' | 'under1200' | '1200to2500' | '2500plus';
export type TopicFilter = 'all' | 'pattern' | 'stitch' | 'care';

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryFilter, 'all'>;
  categoryLabel: string;
  fiber: Exclude<FiberFilter, 'all'>;
  fiberLabel: string;
  price: number;
  dimension: string;
  shortDesc: string;
  longDesc: string;
  image: string;
  imageAlt: string;
  bgClass: string;
  options: string[];
  optionLabel: string;
  careNote: string;
  materials: string;
  batchNote: string;
  featured?: boolean;
}

export interface StitchSymbol {
  abbr: string;
  name: string;
  symbol: string;
  meaning: string;
}

export interface Guide {
  id: number;
  code: string;
  topic: Exclude<TopicFilter, 'all'>;
  topicLabel: string;
  readTime: string;
  level: string;
  meta: string;
  title: string;
  shortDesc: string;
  image: string;
  imageAlt: string;
  bgClass: string;
  paragraphs: string[];
  details?: string[];
  materials?: string[];
  stitchKey?: StitchSymbol[];
}

export interface BagItem {
  key: string;
  productId: string;
  option: string;
  qty: number;
}

export const FREE_TOTE_THRESHOLD = 2999;
export const STANDARD_SHIPPING_FEE = 149;

export const STUDIO_IMAGES = {
  heroLeft:
    'https://lh3.googleusercontent.com/aida/ALJJyrD1LHiMJdR5st9ggSwP3eQ18pwtRAiNYnGb9xQd8D94Ck1A0gasxmiP5IhxwLYgNiVxqX7gdrJ-cxGiqlG4jK4_JSZk2wOwf8ZTTCJC01-sm-iwcEHKw9BSECQBD-xi-afCXAkVliGNr1kTalaUA-lx8JLKmNl5iiPM-CBeaNmqXodW-w9-erD8WLoJyP1DMZce6RnlgByIdx4StJ-QIPICK6nyFfAC5eKkaHPxrHQLn62CatV0cH2VTd7B',
  heroRight:
    'https://lh3.googleusercontent.com/aida/ALJJyrAf58gdpt-hOrSPOMmt02fq8cYZYo5y-Xq5LR5HrQ-Erq1bZwAW4pS1IFmDILKE_IHTlvjM0O486bIcmGLHJBLQEsvyinw2M-kNAeQAUcL-cDkBLTNhtoAudXtLhqIQI5-94PifZA5KpvCjeYn1zhAcNR1i_oQ-HUDn4qRa4vq0dPAIzRTPxeKVvYmAavjPx_cPRIg7lhRMzpAiDiI807qOQYBnr585VeMlVe7qKPHZhJwrtHO_JTFamp-X1g',
  blanketThrow:
    'https://lh3.googleusercontent.com/aida/ALJJyrC9UAxGLJytutZ8Y-ZPCy8wp12PcxAF_ypglc34qWTmjoNAi07ArUxry1NFK7K9ygEl6yZ5SkoWDA-WpcSPQKmAOmVTRqK6LlXGAZmUDENy0x3E-YBqOv9V3pA5u-JHj0gwzmJC_fVeAwv8OITLm-v8FAYrLXTmSZSyOFj-OciWwC_jPsyzo9Ki_yjafkyl250x9baOGfexcX69SIGcFCp0WPiiv2WtDrXYZFq013BD-YyvXBs_yi7_CSiJI5ko',
  bagTote:
    'https://lh3.googleusercontent.com/aida/ALJJyrApJCNPdBFxnB9pAw-_UKhE6mEY3mBWeHTyfOBRFOMgs9x8m5nqdwUlsnrFU-qf2MOXlePXK9-JatVYdYHWVPJg3ElSud4w3WBGFGjj1Aqra0_CSulrQoaXhBaCfOIL4xTDg2yKk-pbCYqEfNoprv4WqGVM66n1DqdZyge27WiIbZ1j8qWxMvuWfWZzAEY9Bz4YM905SvzW9WiIClwNpW77svsKTFHQg5__Dr8b_1kSWkYmwM3aNe74zxg',
  cardigan:
    'https://lh3.googleusercontent.com/aida/ALJJyrDuV3kdQGbElLvHSs_R6DqXphQd_wueMy3psQREUPpPnMQMHFcL5K3h5bWiUWv97gMwzwVV_sP-XVJsZ5J_bijSdnm6klzN2K2t8mTyNRyyF--jTmGaMXzw62IeDqFPwjh1TSgBrElsP_LfRiiSNEk2RxXI8GeQywA7CgB-6KOxxgZ9lfLVc4n2EbtFZqEyy-0D8OcludXPISXwtZwPjqSXDepeBD-s5TLAMLdZJ46OWlsORRT-W9F7unM',
  plushBear:
    'https://lh3.googleusercontent.com/aida/ALJJyrDMJUN1SJbQTUwgBpCfh03dJ7obnWktlYfyOQckajeLRhY1CIUhJtzmTJU1tO7QqPAaaFU2yt5ADBwfLmUe2wUHgyhGy8tu8Zk-fqj5m2QRgoVfIsw0wwe0NmRlcRjVfOr26zbrVs0ntd2XBsYFmZna7iZ-TeSGQJ612ToeQLN0tCCc1UwGa-YeduXZteFvogj7J67dw-rkmR1Pp9B_Zr1wXH__zKRV9JleOz8k41fvD8VKX0XljJ93FAahlw',
  bucketHat:
    'https://lh3.googleusercontent.com/aida/ALJJyrDqAZmVg0ZbZoZygZ-Gtong3MQPxBx0e7qvaUHO6iGc2AEotd2wk-pgidLg7LjlX8kGc9MCXzkFWYRIg65THqACY_smpiXqKghCz_h-okGP6Fsvi3--8blLEXJlll32fjPD9vM2YuCy1kCra7YVJkLB9yyPb9zxRfwa9ddU6ycS9SjKWiU4_xsx9qV7hnN6MkX7HSXmMLYn9jzEflarRJr6Jlwhgn-Ar2dlobm9keVqAXMTLPGsNW52zp0Cwg',
  studioYarn:
    'https://lh3.googleusercontent.com/aida/ALJJyrCSNDcudwBT9FqLcjCmVrpGJM0pIRTVh6W0oXfhkjw2LNZ81UHwOxcyQ7W3MFWyDevzs2HLgwQKLDuU4yZ2R2EiUjMUVcbOWXrgo68ARDIMGX6IJcAvQJg69m1xs4A3y8BF0K55CRCkPB37liD7x7Wtk_E6dAo1sKDsIYLZWf9CNsjsItT6_xS9JNzmd4LENLv9GdPQ-BCKtNFfjyRa-aAaVrt8mE5O6gPxSsRaIV0-BZ9Bg_17fBNaOAAPiYo',
  plushFrog:
    'https://lh3.googleusercontent.com/aida/ALJJyrD43WT6wOXhhsY81BwM1ANalVvfxfeh0QmrbrC9vyWzvM6wiLwZE6k9Njkamc_fyTTwUqR75X1WYQ3dM5ALSfni_5nWxyzAcbWox2Z4WUtvcqrFbSvZqRkdE2JJ1Qg6Z9OhecCivYpICk2fUwCIypcDrGcEYNrAYyk1maBJKCTJ5YLuiMkd_VJVvHVD4SdjA2AJlS7UkJerzoBPHYHZ2xf9tIq8bUDlivdbzZTBLV23op7-kw7iBVWUxdst',
};

export const PRODUCTS: Product[] = [
  {
    id: 'daisy-market-tote',
    name: 'Daisy Market Tote',
    category: 'bags',
    categoryLabel: 'BAGS',
    fiber: 'cotton',
    fiberLabel: 'COMBED COTTON',
    price: 1899,
    dimension: '15" × 14"',
    shortDesc: 'Granny-square tote with reinforced straps and inner pocket.',
    longDesc:
      'Stitched from 13 hand-blocked daisy granny squares joined with a flat slip-stitch seam. Lined with unbleached organic cotton canvas and finished with double-layered straps so heavy produce and books never stretch the base.',
    image: STUDIO_IMAGES.bagTote,
    imageAlt: 'Daisy Granny-Square Crochet Market Tote',
    bgClass: 'bg-butter',
    optionLabel: 'Colorway',
    options: ['Marigold & Cream', 'Sage & Butter'],
    careNote: 'Cold gentle wash inside a mesh bag; reshape straps and dry flat.',
    materials: '100% OEKO-TEX combed Pima cotton, organic canvas lining',
    batchNote: 'Small weekly batch · ships in 2 business days',
    featured: true,
  },
  {
    id: 'marigold-cardigan',
    name: 'Marigold Cardigan',
    category: 'wearables',
    categoryLabel: 'WEARABLES',
    fiber: 'merino',
    fiberLabel: 'MERINO WOOL',
    price: 4499,
    dimension: 'XS – XXL',
    shortDesc: 'Chunky striped cardigan with horn buttons and drop shoulders.',
    longDesc:
      'Relaxed boxy silhouette worked in thick-and-thin half-double crochet stripes of marigold, cream, and terracotta. Steam-blocked for soft drape with deep ribbed cuffs and natural corozo buttons.',
    image: STUDIO_IMAGES.cardigan,
    imageAlt: 'Marigold & Terracotta Striped Crochet Cardigan',
    bgClass: 'bg-light-surface-container-low',
    optionLabel: 'Size',
    options: ['XS/S', 'M/L', 'XL/XXL'],
    careNote: 'Hand-soak in cool water with mild wool wash; towel-press and dry flat.',
    materials: '80% mulesing-free merino wool, 20% combed cotton',
    batchNote: 'Made to batch · 14 hours of handwork per piece',
    featured: true,
  },
  {
    id: 'barnaby-plush-bear',
    name: 'Barnaby Plush Bear',
    category: 'amigurumi',
    categoryLabel: 'AMIGURUMI',
    fiber: 'cotton',
    fiberLabel: 'COMBED COTTON',
    price: 1299,
    dimension: '9" Tall',
    shortDesc: 'Soft heirloom bear with embroidered nose and striped scarf.',
    longDesc:
      'Worked in tight single-crochet rounds so the carded cotton fiberfill stays neatly tucked inside for years of cuddles. Features hand-embroidered eyes and nose with a removable knitted striped scarf.',
    image: STUDIO_IMAGES.plushBear,
    imageAlt: 'Barnaby Crochet Amigurumi Bear with Scarf',
    bgClass: 'bg-coral',
    optionLabel: 'Scarf Color',
    options: ['Coral Stripe', 'Periwinkle Stripe'],
    careNote: 'Spot-clean with cool water and mild castile soap; air dry in indirect light.',
    materials: '100% soft combed cotton, carded cotton fiberfill',
    batchNote: 'Child-safe embroidered features · all ages',
    featured: true,
  },
  {
    id: 'wavy-bucket-hat',
    name: 'Wavy Bucket Hat',
    category: 'wearables',
    categoryLabel: 'WEARABLES',
    fiber: 'cotton',
    fiberLabel: 'PACKABLE',
    price: 1199,
    dimension: 'S/M & M/L',
    shortDesc: 'Breathable wavy-stripe sun hat that folds flat in any bag.',
    longDesc:
      'Crocheted in crisp mercerized cotton with subtle wavy stripes that hold a gently flared brim without wire. Lightweight enough for warm afternoons and packs completely flat in a tote or carry-on.',
    image: STUDIO_IMAGES.bucketHat,
    imageAlt: 'Wavy Stripe Crochet Cotton Bucket Hat',
    bgClass: 'bg-periwinkle',
    optionLabel: 'Size',
    options: ['S/M (55–57 cm)', 'M/L (58–60 cm)'],
    careNote: 'Cold gentle hand wash; reshape brim while damp and air dry flat.',
    materials: '100% mercerized combed cotton',
    batchNote: 'Ready to ship · folds flat for travel',
    featured: true,
  },
  {
    id: 'meadow-frog-plush',
    name: 'Meadow Frog Plush',
    category: 'amigurumi',
    categoryLabel: 'AMIGURUMI',
    fiber: 'chenille',
    fiberLabel: 'PLUSH CHENILLE',
    price: 1099,
    dimension: '7" Tall',
    shortDesc: 'Plump sage-green frog with rosy stitched cheeks.',
    longDesc:
      'Squishy desk and bedtime companion crocheted in velvety matte chenille yarn. Firmly stuffed base lets Meadow Frog sit upright on bookshelves, nightstands, or playroom ledges.',
    image: STUDIO_IMAGES.plushFrog,
    imageAlt: 'Handmade sage green crochet frog plushie',
    bgClass: 'bg-marigold',
    optionLabel: 'Cheek Stitch',
    options: ['Coral Blush', 'Terracotta Blush'],
    careNote: 'Spot-clean gently with damp microfiber cloth; brush lightly once dry.',
    materials: 'OEKO-TEX matte cotton-blend chenille, polyester cloud fill',
    batchNote: 'Matching free studio pattern available in Library',
  },
  {
    id: 'waffle-stitch-throw',
    name: 'Waffle-Stitch Throw',
    category: 'home',
    categoryLabel: 'HOME',
    fiber: 'merino',
    fiberLabel: 'MERINO WOOL',
    price: 4999,
    dimension: '50" × 65"',
    shortDesc: 'Deep textured waffle blanket in warm terracotta and cream.',
    longDesc:
      'Plush, dimensional waffle-stitch throw designed to trap cozy warmth without feeling heavy. Finished with a clean single-crochet border in contrasting cream to anchor couch corners and reading chairs.',
    image: STUDIO_IMAGES.blanketThrow,
    imageAlt: 'Handmade terracotta and cream waffle-stitch crochet throw blanket on wooden chair',
    bgClass: 'bg-sage',
    optionLabel: 'Palette',
    options: ['Terracotta & Cream', 'Sage & Butter'],
    careNote: 'Cold wool cycle or gentle hand soak; dry flat over two towels.',
    materials: '100% mulesing-free combed merino blend',
    batchNote: 'Heirloom weight · approx. 1.6 kg finished blanket',
  },
  {
    id: 'checkered-crossbody',
    name: 'Checkered Crossbody',
    category: 'bags',
    categoryLabel: 'BAGS',
    fiber: 'cotton',
    fiberLabel: 'COMBED COTTON',
    price: 1599,
    dimension: '9" × 7"',
    shortDesc: 'Zip-lined everyday crossbody with adjustable cotton strap.',
    longDesc:
      'Compact tapestry-crochet bag woven with tight stitches to hold its boxy shape. Fully lined with a brass zip closure, interior card slot, and sturdy strap that adjusts from shoulder to crossbody carry.',
    image: STUDIO_IMAGES.bagTote,
    imageAlt: 'Checkered Mini Crochet Crossbody Bag',
    bgClass: 'bg-butter',
    optionLabel: 'Strap Length',
    options: ['Standard (44")', 'Tall (50")'],
    careNote: 'Spot-clean lining and shell; hand wash cold only if deeply soiled.',
    materials: '100% combed Pima cotton, brass zipper, cotton webbing core',
    batchNote: 'Reinforced strap anchors prevent sag',
  },
  {
    id: 'ribbed-merino-beanie',
    name: 'Ribbed Merino Beanie',
    category: 'wearables',
    categoryLabel: 'WEARABLES',
    fiber: 'merino',
    fiberLabel: 'MERINO WOOL',
    price: 999,
    dimension: 'One Size',
    shortDesc: 'Stretchy fisherman-rib cuff beanie in soft merino.',
    longDesc:
      'Worked sideways in back-loop-only slip stitches for generous knit-like stretch and breathable warmth. Wear it cuffed neatly above the ears or slightly relaxed.',
    image: STUDIO_IMAGES.heroRight,
    imageAlt: 'Ribbed Merino Crochet Beanie',
    bgClass: 'bg-sage',
    optionLabel: 'Colorway',
    options: ['Oat Cream', 'Brick Rust', 'Meadow Sage'],
    careNote: 'Hand-soak cool with wool wash; reshape flat.',
    materials: '100% superfine mulesing-free merino',
    batchNote: 'Zero-itch soft finish for cool mornings',
  },
  {
    id: 'scalloped-coaster-set',
    name: 'Scalloped Coaster Set',
    category: 'home',
    categoryLabel: 'HOME',
    fiber: 'cotton',
    fiberLabel: 'COMBED COTTON',
    price: 799,
    dimension: 'Set of 4',
    shortDesc: 'Set of 4 absorbent cotton coasters in marigold, sage, and coral.',
    longDesc:
      'Thick, absorbent table coasters edged with playful scalloped shell stitches. Bound flat with steam so mugs and iced glasses rest steadily without wobbling.',
    image: STUDIO_IMAGES.studioYarn,
    imageAlt: 'Scalloped Cotton Crochet Coaster Set',
    bgClass: 'bg-periwinkle',
    optionLabel: 'Assortment',
    options: ['Studio Mix (4 hues)', 'Cream & Marigold'],
    careNote: 'Machine wash cold in mesh bag; lay flat to keep scalloped edges crisp.',
    materials: '100% unmercerized absorbent cotton',
    batchNote: 'Gift-ready tied in reusable cotton twine',
  },
];

export const GUIDES: Guide[] = [
  {
    id: 0,
    code: '01',
    topic: 'stitch',
    topicLabel: 'STITCH LIBRARY',
    readTime: '4 MIN READ',
    level: 'BEGINNER',
    meta: '01 · STITCH LIBRARY · 4 MIN READ · US TERMS',
    title: 'Reading a Crochet Stitch Chart Without Guesswork',
    shortDesc: 'A visual key to chains, slip stitches, double crochets, and magic rings.',
    image: STUDIO_IMAGES.studioYarn,
    imageAlt: 'Crochet hooks and cotton yarn skeins on sunlit studio workbench',
    bgClass: 'bg-butter',
    paragraphs: [
      'Crochet charts read from the center outward for motifs and from bottom to top for flat rows. An open oval represents a chain stitch, a solid dot marks a slip stitch, and a tall T with one crossbar represents a US double crochet.',
      'Follow the row numbers printed at the right edge on odd rows and the left edge on even rows so your stitch count stays aligned. Whenever a chart feels crowded, trace one round at a time with a highlighter or stitch marker.',
    ],
    details: [
      'Check whether the pattern uses US or UK terminology before starting.',
      'Mark the right side of the first row with a locking stitch marker.',
      'Count finished clusters at the end of every round before joining.',
    ],
    stitchKey: [
      { abbr: 'ch', name: 'Chain', symbol: '○', meaning: 'Foundation loop or turning height' },
      { abbr: 'sl st', name: 'Slip Stitch', symbol: '•', meaning: 'Joins rounds or moves yarn flat' },
      { abbr: 'sc', name: 'Single Crochet', symbol: '×', meaning: 'Tight, sturdy fabric for bags & toys' },
      { abbr: 'hdc', name: 'Half Double Crochet', symbol: 'T', meaning: 'Soft drape for cardigans & scarves' },
      { abbr: 'dc', name: 'Double Crochet', symbol: 'Ŧ', meaning: 'Tall stitch for granny squares' },
    ],
  },
  {
    id: 1,
    code: '02',
    topic: 'pattern',
    topicLabel: 'BEGINNER PATTERN',
    readTime: '5 MIN READ',
    level: '3.5MM HOOK',
    meta: '02 · BEGINNER PATTERN · 5 MIN READ · 3.5MM HOOK',
    title: 'Meadow Frog Amigurumi Pattern',
    shortDesc: 'Complete round-by-round pattern using worsted cotton and a 3.5mm hook.',
    image: STUDIO_IMAGES.plushFrog,
    imageAlt: 'Meadow Frog Amigurumi',
    bgClass: 'bg-marigold',
    paragraphs: [
      'Round 1: 6 sc in magic ring (6). Round 2: inc in each st around (12). Round 3: *sc, inc* around (18). Continue increasing evenly to 36 stitches for a plump, palm-sized body.',
      'Stuff firmly with carded cotton fiberfill before closing the base, then embroider rosy cheeks with two strands of coral yarn. Shape the eye bumps gently with your thumbs before weaving in the final tail.',
    ],
    materials: [
      'Worsted combed cotton in Meadow Sage (60 g)',
      'Scrap Coral yarn for stitched blush cheeks',
      '3.5mm aluminum or wooden crochet hook',
      'Locking stitch marker, tapestry needle, cotton fiberfill',
    ],
    details: [
      'Rounds 4–6: Increase evenly by 6 stitches per round to 36 sc.',
      'Rounds 7–13: 1 sc in each stitch around (36 sc).',
      'Round 14: *4 sc, dec* around (30 sc). Repeat decreasing by 6 per round until 6 sc remain.',
      'Fasten off leaving a 6" tail and sew through the front loops to cinch shut.',
    ],
  },
  {
    id: 2,
    code: '03',
    topic: 'care',
    topicLabel: 'CARE & WASHING',
    readTime: '3 MIN READ',
    level: 'GARMENT CARE',
    meta: '03 · CARE & WASHING · 3 MIN READ',
    title: 'Washing & Blocking Cotton Crochet',
    shortDesc: 'How to keep market totes, bucket hats, and throws crisp for years.',
    image: STUDIO_IMAGES.blanketThrow,
    imageAlt: 'Waffle-stitch crochet throw blanket',
    bgClass: 'bg-sage',
    paragraphs: [
      'Place cotton market totes and bucket hats inside a zippered mesh laundry bag and wash on a cold, gentle cycle with mild detergent. Natural combed cotton relaxes smoothly in cool water without shrinking.',
      'Never wring or tumble dry. Press excess water out with a clean bath towel, reshape the brim or straps on a flat surface, and let air dry away from direct harsh afternoon sun.',
    ],
    details: [
      'For granny-square bags, pin corners lightly on a clean towel while damp.',
      'Store heavy merino cardigans folded flat rather than on wire hangers.',
      'Steam-blocking from 2 inches away refreshes waffle-stitch texture between washes.',
    ],
  },
  {
    id: 3,
    code: '04',
    topic: 'pattern',
    topicLabel: 'BEGINNER PATTERN',
    readTime: '6 MIN READ',
    level: '4.5MM HOOK',
    meta: '04 · BEGINNER PATTERN · 6 MIN READ · 4.5MM HOOK',
    title: '13-Square Daisy Market Tote',
    shortDesc: 'Join-as-you-go layout diagram and sturdy double-strap instructions.',
    image: STUDIO_IMAGES.bagTote,
    imageAlt: 'Daisy Granny-Square Market Tote',
    bgClass: 'bg-butter',
    paragraphs: [
      'Work 13 classic granny squares: marigold centers, cream petal clusters, and a sage green outer border. Arrange them on a flat table in a diagonal diamond layout before stitching your first seam.',
      'Join squares using a flat slip-stitch seam on the wrong side, then work 3 rounds of single crochet along the top rim and 65-chain reinforced handles to eliminate strap stretch.',
    ],
    materials: [
      'Combed Pima cotton in Cream (150 g), Marigold (50 g), Sage (100 g)',
      '4.5mm crochet hook for firm bag tension',
      '1/2 yard organic cotton canvas for optional lining',
    ],
    details: [
      'Each finished daisy square should measure 4.5" × 4.5" after light steam blocking.',
      'Fold corner squares inward along the diagonal to form the gusseted sides.',
      'Reinforce handle joins with an extra slip-stitch pass inside the top rim.',
    ],
  },
  {
    id: 4,
    code: '05',
    topic: 'stitch',
    topicLabel: 'STITCH LIBRARY',
    readTime: '4 MIN READ',
    level: 'INTERMEDIATE',
    meta: '05 · STITCH LIBRARY · 4 MIN READ',
    title: 'Invisible Color Changes in the Round',
    shortDesc: 'Avoid jagged color jogs on striped bucket hats and amigurumi.',
    image: STUDIO_IMAGES.bucketHat,
    imageAlt: 'Wavy Stripe Crochet Bucket Hat',
    bgClass: 'bg-periwinkle',
    paragraphs: [
      'When working in continuous spirals, complete the final yarn-over of the last stitch before a stripe using the new color. Slip stitch into the first stitch of the next round and pull tight.',
      'This simple step eliminates the stair-step jog on striped bucket hats and amigurumi sweaters, leaving crisp editorial stripes all the way around.',
    ],
    details: [
      'Start the new yarn leaving a 4" tail to knot securely on the inside.',
      'Work your first stitch in the new color slightly looser so it blends evenly.',
      'For thick stripes, carry unused yarn neatly behind the first 3 stitches instead of cutting.',
    ],
  },
  {
    id: 5,
    code: '06',
    topic: 'care',
    topicLabel: 'CARE & WASHING',
    readTime: '3 MIN READ',
    level: 'PLUSH CARE',
    meta: '06 · CARE & WASHING · 3 MIN READ',
    title: 'Spot-Cleaning Stuffed Amigurumi',
    shortDesc: 'Gentle soap, cool water, and air-drying tips so plushies stay plump.',
    image: STUDIO_IMAGES.plushBear,
    imageAlt: 'Barnaby Plush Bear',
    bgClass: 'bg-coral',
    paragraphs: [
      'Dampen a soft microfiber cloth with cool water and a drop of gentle castile soap. Dab any surface smudges without saturating the inner stuffing.',
      'Blot dry with a clean towel and set the plushie in indirect morning sunlight to refresh. Avoid rubbing aggressively on chenille yarn to preserve its soft matte pile.',
    ],
    details: [
      'Remove scarves or accessories before washing and clean separately.',
      'For deeper refreshes, seal the plushie in a pillowcase with baking soda for 20 minutes, then shake off outdoors.',
      'Never hang amigurumi by the ears or limbs while damp.',
    ],
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
