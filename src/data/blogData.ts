export type BlogCategory =
  | 'Our Story'
  | 'Beginner Guides'
  | 'Easy Projects'
  | 'Yarn & Tools'
  | 'Gift Ideas';

export type BlogStatus = 'published' | 'draft';

export interface BlogTableData {
  headers: string[];
  rows: string[][];
}

export interface BlogSubsection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: string[];
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: string[];
  callout?: {
    title: string;
    body: string;
  };
  table?: BlogTableData;
  subsections?: BlogSubsection[];
  internalLink?: {
    label: string;
    slug: string;
    description?: string;
  };
}

export interface BrandDetails {
  studioDisplayName: string;
  foundedNote: string;
  locationNote: string;
  tagline: string;
  makerNote: string;
  founderHeading: string;
  founderName?: string;
  founderIntro: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  order: number;
  title: string;
  seoTitle: string;
  metaDescription: string;
  category: BlogCategory;
  excerpt: string;
  featuredImage: string;
  imageAlt: string;
  bgClass: string;
  author: string;
  publishedDate: string; // YYYY-MM-DD
  updatedDate: string; // YYYY-MM-DD
  readingTime: string;
  keywords: string[];
  status: BlogStatus;
  isBrandStory?: boolean;
  sections: BlogSection[];
  relatedSlugs: string[];
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Our Story',
  'Beginner Guides',
  'Easy Projects',
  'Yarn & Tools',
  'Gift Ideas',
];

export const BLOG_IMAGE_PRESETS = [
  {
    label: 'Crochet Studio Table',
    url: '/src/assets/images/blog_crochet_story_1797829762645.jpg',
    alt: 'Sunlit wooden table with a folded cream and sage cotton crochet blanket, wooden hooks in a ceramic cup, and warm-toned yarn skeins',
    bgClass: 'bg-butter',
  },
  {
    label: 'Beginner Tools & Swatch',
    url: '/src/assets/images/blog_beginner_guide_1797829760977.jpg',
    alt: 'Overhead flatlay of bamboo and brass crochet hooks, stitch markers, tapestry needles, measuring tape, and a cream single crochet swatch on linen',
    bgClass: 'bg-sage',
  },
  {
    label: 'Five Easy Projects Flatlay',
    url: '/src/assets/images/blog_easy_projects_1797829761802.jpg',
    alt: 'Five beginner crochet projects arranged on linen: scalloped sage coaster, striped scarf, daisy granny square, tassel bookmark, and terracotta pouch',
    bgClass: 'bg-marigold',
  },
  {
    label: 'Yarn Fibers & Weights Row',
    url: '/src/assets/images/blog_choose_yarn_1797829761394.jpg',
    alt: 'Row of crochet yarns comparing combed cotton cakes, merino wool hanks, matte chenille, chunky roving, and fine cotton thread beside matching wooden hooks',
    bgClass: 'bg-periwinkle',
  },
  {
    label: 'Handmade Crochet Gifts',
    url: '/src/assets/images/blog_gift_ideas_1797829765063.jpg',
    alt: 'Handmade crochet gifts on linen: wrapped bouquet of tulips and daisies, berry keychain, tiny sage bear plushie, folded cotton tote, and kraft gift tag',
    bgClass: 'bg-coral',
  },
];

export const DEFAULT_BRAND_DETAILS: BrandDetails = {
  studioDisplayName: '',
  foundedNote: '',
  locationNote: '',
  tagline: 'Thoughtfully hand-crocheted pieces made slowly for everyday comfort.',
  makerNote: 'Written and shaped stitch by stitch with patience, care, and respect for natural craft.',
  founderHeading: 'Meet the Maker',
  founderName: 'Vriti Parekh',
  founderIntro:
    'Every handmade creation begins with a little imagination and a lot of care. Our crochet collection celebrates creativity through thoughtfully designed flowers, accessories, plushies, and personalized gifting experiences.',
};

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'article-1-brand-story',
    slug: 'our-crochet-story',
    order: 1,
    isBrandStory: true,
    title: 'Our Crochet Story – The Brand Behind the Handmade Creations',
    seoTitle: 'Our Crochet Story: Behind the Handmade Creations',
    metaDescription:
      'Meet the story, mission, and handmade values behind our crochet creations. Explore slow-crafted pieces made with care, warmth, and lasting natural fibers.',
    category: 'Our Story',
    excerpt:
      'A closer look at why we pick up the hook each day—our inspiration, our values, and what makes slow, handmade crochet feel different in everyday life.',
    featuredImage: '/src/assets/images/blog_crochet_story_1797829762645.jpg',
    imageAlt:
      'Sunlit wooden table holding a folded cream and sage cotton crochet blanket, wooden hooks in a ceramic cup, and warm-toned yarn skeins',
    bgClass: 'bg-butter',
    author: 'Studio Journal',
    publishedDate: '2026-12-01',
    updatedDate: '2026-12-01',
    readingTime: '4 min read',
    keywords: [
      'handmade crochet story',
      'slow craft crochet',
      'artisan crochet creations',
      'small-batch crochet',
      'natural fiber crochet',
    ],
    status: 'published',
    relatedSlugs: ['crochet-for-beginners', 'creative-handmade-crochet-gift-ideas'],
    sections: [
      {
        id: 'welcome',
        heading: 'Welcome to Our Handmade Corner',
        paragraphs: [
          'Every handmade crochet piece begins quietly—a single slip knot, a comfortable hook, and a skein of yarn chosen for how it feels in the hands. Unlike factory-made textiles that roll off a belt in seconds, crochet cannot be replicated by a machine. Every single loop is pulled, shaped, and tensioned by human hands.',
          'This journal is a place to share that slower rhythm with you: the stories behind what we make, practical guides for anyone learning to stitch, and thoughtful ways to care for and gift handmade work.',
        ],
      },
      {
        id: 'story-and-inspiration',
        heading: 'Our Story and Inspiration',
        paragraphs: [
          'Our work began with a simple appreciation for useful, tactile things that bring warmth into daily routines. Inspiration comes from everyday textures and quiet surroundings: soft morning light across natural linen, sturdy market baskets, well-worn heirloom blankets, and color palettes drawn from gardens and kitchens rather than fleeting trends.',
          'Whether designing a carryall bag, a cozy layer to wear, or a small plush keepsake, we ask two questions before stitching a single row: will this feel wonderful to hold, and will it stay beautiful after years of real use?',
        ],
        callout: {
          title: 'Editable Studio Note',
          body: 'You can customize the studio name, founding story, location, and personal maker note anytime inside the Blog Admin editor so this story reflects your exact journey without placeholder text.',
        },
      },
      {
        id: 'mission-and-values',
        heading: 'Our Mission and Values',
        paragraphs: [
          'Our mission is straightforward: to create honest, durable crochet pieces that invite warmth into closets, living spaces, and thoughtful gifting—while sharing clear knowledge that encourages more people to try the craft themselves.',
        ],
        bullets: [
          'Slow Craft Over Shortcuts: Each piece is worked with even, patient tension so seams hold their shape and edges lie flat.',
          'Thoughtful Materials: We favor soft, breathable yarns chosen to suit the exact purpose of each item—sturdy fibers for bags, gentle washable yarns for everyday pieces.',
          'Built for Real Life: Finished items are blocked, steamed, and securely woven so ends stay tucked and daily wear feels effortless.',
          'Kindness to Beginners: Good craft knowledge should never feel intimidating. We love explaining stitches and fiber choices in plain, encouraging language.',
        ],
      },
      {
        id: 'passion-for-crochet',
        heading: 'Why We Love Handmade Crochet',
        paragraphs: [
          'There is something uniquely grounding about turning a simple strand of yarn into a structured object. Crochet invites you to slow down, count softly, and watch texture appear row by row. Even after years of stitching, a well-balanced granny square or a neat waffle stitch still feels like quiet magic.',
          'We also love how deeply personal handmade work is. Slight natural variations in stitch tension and color placement are never flaws—they are the unmistakable signature of time, attention, and genuine care.',
        ],
      },
      {
        id: 'what-makes-it-special',
        heading: 'What Makes Each Creation Special',
        paragraphs: [
          'Before any item leaves the worktable, it receives the small finishing touches that separate a rushed project from a lasting keepsake:',
        ],
        bullets: [
          'Balanced shaping and blocking so blankets drape evenly and bags stand neatly.',
          'Reinforced strap joins and tight stitch work where pieces carry everyday weight.',
          'Carefully embroidered details and secure closures designed with longevity in mind.',
          'Simple, practical washing and care guidance so you always know how to keep your piece looking fresh.',
        ],
        internalLink: {
          label: 'Explore how we pair fibers with projects in our Yarn Guide →',
          slug: 'how-to-choose-yarn-for-crochet',
          description: 'See why cotton, wool, and plush yarns behave so differently off the hook.',
        },
      },
      {
        id: 'invitation',
        heading: 'A Warm Invitation to Explore',
        paragraphs: [
          'Whether you are here looking for a finished piece to bring home, searching for a meaningful handmade gift, or picking up a crochet hook for the very first time, we are genuinely glad you stopped by.',
          'Take your time exploring the finished collection, bookmarking our beginner guides, and dipping into the pattern library whenever inspiration strikes. May you find something cozy, useful, and made to last.',
        ],
        internalLink: {
          label: 'Ready to learn? Read Crochet for Beginners →',
          slug: 'crochet-for-beginners',
          description: 'A gentle step-by-step introduction to hooks, stitches, and your very first swatch.',
        },
      },
    ],
  },
  {
    id: 'article-2-beginners-guide',
    slug: 'crochet-for-beginners',
    order: 2,
    title: 'Crochet for Beginners – A Step-by-Step Guide',
    seoTitle: 'Crochet for Beginners: Step-by-Step Guide to Start',
    metaDescription:
      'Learn how to crochet from scratch with this calm step-by-step guide covering essential tools, basic stitches, first rows, and common beginner mistakes.',
    category: 'Beginner Guides',
    excerpt:
      'Everything you need to sit down with your first hook and ball of yarn—tools worth having, the core stitches to learn first, and simple fixes for early hiccups.',
    featuredImage: '/src/assets/images/blog_beginner_guide_1797829760977.jpg',
    imageAlt:
      'Overhead flatlay of ergonomic bamboo and brass crochet hooks, colorful locking stitch markers, tapestry needles, measuring tape, scissors, and a cream single crochet swatch on linen',
    bgClass: 'bg-sage',
    author: 'Studio Journal',
    publishedDate: '2026-12-04',
    updatedDate: '2026-12-04',
    readingTime: '7 min read',
    keywords: [
      'crochet for beginners',
      'how to crochet step by step',
      'basic crochet stitches',
      'crochet tools for beginners',
      'beginner crochet mistakes',
    ],
    status: 'published',
    relatedSlugs: ['easy-crochet-projects-for-beginners', 'how-to-choose-yarn-for-crochet'],
    sections: [
      {
        id: 'intro',
        heading: 'Starting Slowly Makes Everything Easier',
        paragraphs: [
          'Learning to crochet does not require a huge basket of supplies or complicated patterns. With one comfortable hook, a smooth skein of yarn, and twenty quiet minutes, you can learn the handful of motions behind nearly every handmade scarf, bag, blanket, and toy.',
          'All stitch names in this guide use standard US crochet terminology, since it is the most common phrasing across beginner tutorials and pattern charts.',
        ],
      },
      {
        id: 'essential-tools',
        heading: 'Essential Crochet Tools',
        paragraphs: [
          'Start with a small, reliable toolkit. Choosing smooth, easy-to-see materials helps your hands relax while you build muscle memory.',
        ],
        bullets: [
          'A 4.5 mm or 5.0 mm ergonomic hook: Medium-sized hooks feel natural in the hand and pair easily with worsted-weight yarn.',
          'Smooth, light-colored medium-weight yarn: Cream, butter, soft sage, or sky blue yarn makes individual stitch loops much easier to spot than black or fluffy novelty yarn.',
          'Locking stitch markers: Tiny clips that mark your very first and last stitch of each row so edges stay perfectly straight.',
          'Blunt tapestry (yarn) needle: Used to weave loose yarn tails neatly back into your finished fabric.',
          'Small sharp scissors and a flexible measuring tape: Helpful for clean snips and checking swatch dimensions.',
        ],
        internalLink: {
          label: 'Unsure which yarn skein to buy first? Read our Yarn Guide →',
          slug: 'how-to-choose-yarn-for-crochet',
          description: 'A plain-language breakdown of yarn fibers, weights, and hook pairings.',
        },
      },
      {
        id: 'basic-stitches',
        heading: 'The Basic Crochet Stitches to Learn First',
        paragraphs: [
          'Almost every classic crochet texture grows out of five foundational movements. Practice each one calmly in small swatches before worrying about speed.',
        ],
        table: {
          headers: ['Stitch (US)', 'Abbr.', 'Height & Feel', 'Best Beginner Use'],
          rows: [
            ['Slip Knot', '—', 'Adjustable anchor loop', 'Starting every project on the hook'],
            ['Chain Stitch', 'ch', 'Open braided link', 'Foundation rows and turning edges'],
            ['Slip Stitch', 'sl st', 'Flat, minimal height', 'Joining rounds and neat edging'],
            ['Single Crochet', 'sc', 'Short, dense, sturdy', 'Coasters, pouches, toys, and straps'],
            ['Half Double Crochet', 'hdc', 'Medium, soft, squishy', 'Scarves, beanies, and warm layers'],
            ['Double Crochet', 'dc', 'Tall, open, quick-growing', 'Granny squares, throws, and shawls'],
          ],
        },
      },
      {
        id: 'getting-started',
        heading: 'Getting Started: Your First Practice Swatch',
        paragraphs: [
          'Follow these steps to crochet a neat little square of single crochet stitches. Your very first swatch does not need to look perfect—think of it as a warm-up for your fingers.',
        ],
        steps: [
          'Make a slip knot: Form a loop with your yarn, reach through to pull up a gentle knot, slide it onto your hook, and tighten so it glides easily without pinching.',
          'Hold the hook and yarn comfortably: Grip the hook like a pencil or a butter knife—whichever relaxes your wrist. Drape the working yarn over your opposite index finger to guide gentle tension.',
          'Crochet a foundation chain of 16 stitches: Wrap the yarn over the hook from back to front (yarn over) and pull it through the loop on your hook. Repeat 16 times, keeping loops slightly loose.',
          'Work Row 1 in single crochet: Skip the first chain closest to the hook. Insert the hook into the second chain, yarn over, pull up a loop (2 loops on hook), yarn over again, and pull through both loops. Place a stitch marker in this very first stitch.',
          'Continue across to the end: Work one single crochet into each remaining chain. You should finish Row 1 with 15 stitches total.',
          'Turn and build Row 2: Chain 1, flip your swatch like turning a page in a book, and crochet into the first stitch from the previous row—moving your stitch marker up as you go.',
          'Fasten off after 8 to 10 rows: Snip the yarn leaving a 6-inch tail, pull the tail straight through the final loop, and weave it neatly back and forth with your tapestry needle.',
        ],
      },
      {
        id: 'common-mistakes',
        heading: 'Common Beginner Mistakes (and Easy Fixes)',
        paragraphs: [
          'Every crocheter runs into these exact surprises during the first week. Knowing what causes them turns frustration into an easy fix.',
        ],
        subsections: [
          {
            heading: '1. Edges growing wider or shrinking inward',
            paragraphs: [
              'This almost always happens when the very first or last stitch of a row gets accidentally skipped or worked twice. Keep a locking stitch marker in both edge stitches for your first few projects and count your row every few minutes.',
            ],
          },
          {
            heading: '2. Crocheting way too tightly',
            paragraphs: [
              'When concentrating hard, beginners naturally tug the yarn taut. If your hook squeaks or struggles to enter a stitch, take a breath, drop your shoulders, and try sliding one hook size larger (for instance, from 4.5 mm to 5.0 mm).',
            ],
          },
          {
            heading: '3. Splitting the yarn plies',
            paragraphs: [
              'Pointy hooks sometimes pierce straight through a twisted strand instead of catching the whole stitch. Slightly rounded aluminum or smooth bamboo hooks paired with tightly plied cotton or wool make clean loops much easier.',
            ],
          },
          {
            heading: '4. Skipping the foundation chain count',
            paragraphs: [
              'Forgetting to check your starting chain can leave a scarf unexpectedly narrow. Always lay your foundation chain gently across a table—without stretching it—and measure before beginning Row 1.',
            ],
          },
        ],
        internalLink: {
          label: 'Ready to make something real? Try 5 Easy Crochet Projects →',
          slug: 'easy-crochet-projects-for-beginners',
          description: 'Quick coasters, scarves, granny squares, bookmarks, and pouches with step-by-step instructions.',
        },
      },
    ],
  },
  {
    id: 'article-3-easy-projects',
    slug: 'easy-crochet-projects-for-beginners',
    order: 3,
    title: '5 Easy Crochet Projects for Beginners',
    seoTitle: '5 Easy Crochet Projects for Beginners (With Steps)',
    metaDescription:
      'Make your first finished handmade pieces with 5 easy beginner crochet projects: coasters, scarves, granny squares, bookmarks, and small pouches.',
    category: 'Easy Projects',
    excerpt:
      'Five quick, rewarding projects you can finish in an afternoon or weekend—complete with exact materials, hook sizes, and gentle step-by-step instructions.',
    featuredImage: '/src/assets/images/blog_easy_projects_1797829761802.jpg',
    imageAlt:
      'Cozy flatlay on linen showing five handmade beginner crochet projects: a scalloped sage cotton coaster, striped marigold scarf, daisy granny square, tassel bookmark, and terracotta button pouch',
    bgClass: 'bg-marigold',
    author: 'Studio Journal',
    publishedDate: '2026-12-08',
    updatedDate: '2026-12-08',
    readingTime: '8 min read',
    keywords: [
      'easy crochet projects for beginners',
      'beginner crochet coasters',
      'simple crochet scarf',
      'granny square tutorial',
      'crochet bookmark and pouch',
    ],
    status: 'published',
    relatedSlugs: ['crochet-for-beginners', 'creative-handmade-crochet-gift-ideas'],
    sections: [
      {
        id: 'intro',
        heading: 'Small Wins Build Real Confidence',
        paragraphs: [
          'The quickest way to fall in love with crochet is finishing something you can actually use right away. Each project below relies only on basic US stitches—chains, slip stitches, single crochet, half double crochet, and double crochet—so you can practice clean tension while creating lovely pieces for your desk, bookshelf, or closet.',
        ],
        internalLink: {
          label: 'Need a stitch refresher first? Visit Crochet for Beginners →',
          slug: 'crochet-for-beginners',
          description: 'Review slip knots, chains, and stitch markers before starting Project 1.',
        },
      },
      {
        id: 'project-1-coasters',
        heading: '1. Round Cotton Crochet Coasters',
        paragraphs: [
          'Coasters take less than 30 minutes each, use tiny amounts of leftover yarn, and make wonderful practice for working evenly in the round.',
        ],
        subsections: [
          {
            heading: 'Materials',
            bullets: [
              'Worsted-weight 100% absorbent cotton yarn (approx. 15 g per coaster)',
              '4.0 mm crochet hook',
              'Stitch marker, tapestry needle, and scissors',
            ],
          },
          {
            heading: 'Step-by-Step Instructions',
            steps: [
              'Start with a magic ring (or chain 4 and join with a slip stitch into a tiny loop). Chain 2 (does not count as a stitch).',
              'Round 1: Work 10 double crochets into the ring. Pull the ring snugly closed and join to the top of the first double crochet with a slip stitch (10 dc).',
              'Round 2: Chain 2. Work 2 double crochets into each stitch around. Join with a slip stitch (20 dc).',
              'Round 3: Chain 2. Repeat *2 double crochets in the next stitch, 1 double crochet in the following stitch* around. Join cleanly (30 dc).',
              'Optional scalloped edge: Slip stitch in the next stitch, skip 1 stitch, work 4 double crochets in the next stitch, skip 1 stitch. Repeat around.',
              'Fasten off, weave in both yarn tails securely, and press flat beneath a warm damp cloth to dry.',
            ],
          },
        ],
      },
      {
        id: 'project-2-scarf',
        heading: '2. Simple Striped Half-Double Scarf',
        paragraphs: [
          'A straightforward scarf lets your hands find an effortless, calming rhythm without worrying about shaping or sewing.',
        ],
        subsections: [
          {
            heading: 'Materials',
            bullets: [
              'Medium worsted wool, cotton-blend, or soft acrylic yarn (200 g total, two complementary colors)',
              '5.5 mm crochet hook for cozy, drapey fabric',
              'Tapestry needle and scissors',
            ],
          },
          {
            heading: 'Step-by-Step Instructions',
            steps: [
              'Chain 24 stitches loosely with Color A (roughly 6 to 7 inches wide).',
              'Row 1: Half double crochet in the third chain from the hook and in each chain across (22 hdc).',
              'Row 2: Chain 2, turn. Work 1 half double crochet in the back loop only of each stitch across for a soft ribbed texture.',
              'Switch between Color A and Color B every 4 rows by completing the last yarn-over of a row with the new shade.',
              'Repeat until the scarf reaches your favorite length (around 60 to 65 inches).',
              'Fasten off and weave in all color-change tails cleanly along the matching color stripe.',
            ],
          },
        ],
      },
      {
        id: 'project-3-granny-square',
        heading: '3. Classic Color-Block Granny Square',
        paragraphs: [
          'Granny squares are the joyful building blocks of handmade bags, cardigans, and cozy throws. Learn one square and you unlock dozens of future projects.',
        ],
        subsections: [
          {
            heading: 'Materials',
            bullets: [
              'DK or worsted-weight cotton or wool yarn in 3 colors',
              '4.5 mm crochet hook',
              'Scissors and tapestry needle',
            ],
          },
          {
            heading: 'Step-by-Step Instructions',
            steps: [
              'With Color 1, form a magic ring. Chain 3 (counts as first dc), work 2 dc into the ring, *ch 2, 3 dc* three times, ch 2, and slip stitch to top of starting ch-3. Fasten off.',
              'Join Color 2 in any corner ch-2 space. Chain 3, work 2 dc, ch 2, 3 dc in that same corner space.',
              'Chain 1, then work *(3 dc, ch 2, 3 dc) in the next corner, ch 1* for the remaining three corners. Join and fasten off.',
              'Join Color 3 in a corner space and repeat: work (3 dc, ch 2, 3 dc) in every corner, and a cluster of 3 dc in each flat side space separated by ch 1.',
              'Add extra rounds in any color sequence until your square reaches 4.5 to 5 inches across, then block gently flat.',
            ],
          },
        ],
      },
      {
        id: 'project-4-bookmark',
        heading: '4. Delicate Tassel Crochet Bookmark',
        paragraphs: [
          'Lightweight and fast to stitch, a cotton bookmark gives you practice with neat lace spacing and makes a charming book-lover gift.',
        ],
        subsections: [
          {
            heading: 'Materials',
            bullets: [
              'Fine sport or light DK mercerized cotton yarn (approx. 10 g)',
              '3.0 mm or 3.25 mm crochet hook',
              'Small piece of cardboard (3 inches wide) for making the tassel',
            ],
          },
          {
            heading: 'Step-by-Step Instructions',
            steps: [
              'Chain 8 loosely with light cotton yarn.',
              'Row 1: Single crochet in the second chain from the hook and across (7 sc).',
              'Row 2: Chain 1, turn. Work 1 sc in first stitch, *ch 1, skip 1 stitch, 1 sc in next* twice, ending with 1 sc in final stitch.',
              'Row 3: Chain 1, turn. Work 1 sc in every single crochet and every ch-1 space across (7 sc).',
              'Repeat Rows 2 and 3 until the bookmark measures about 6.5 inches long, then work a tidy border of single crochets around all four edges.',
              'Wrap yarn 10 times around your 3-inch card, tie at the top, trim the bottom loops to form a tassel, and knot firmly to the bottom center.',
            ],
          },
        ],
      },
      {
        id: 'project-5-pouch',
        heading: '5. Small Button-Flap Crochet Pouch',
        paragraphs: [
          'Perfect for earbuds, lip balm, stitch markers, or spare coins, this tiny folded pouch teaches basic construction with just one straight rectangle.',
        ],
        subsections: [
          {
            heading: 'Materials',
            bullets: [
              'Worsted-weight combed cotton yarn (approx. 30 g)',
              '4.0 mm crochet hook',
              'One wooden or coconut button (15–18 mm) and tapestry needle',
            ],
          },
          {
            heading: 'Step-by-Step Instructions',
            steps: [
              'Chain 18 stitches (around 4 inches wide).',
              'Work rows of single crochet back and forth until the rectangle measures roughly 9 inches long.',
              'To create the button loop on the final row, single crochet to the middle stitch, chain 8 (adjust to fit your button), skip 1 stitch, and single crochet to the end.',
              'Fasten off leaving a generous 18-inch tail for seaming.',
              'Fold the bottom third up roughly 3.25 inches to form the pocket, leaving the rounded top third with the chain loop as the flap.',
              'Sew up both side seams tightly with a whipstitch, turn right-side out, and stitch the button onto the front pocket to align neatly with the loop.',
            ],
          },
        ],
        internalLink: {
          label: 'Turn these easy projects into thoughtful presents: Gift Ideas →',
          slug: 'creative-handmade-crochet-gift-ideas',
          description: 'See how flowers, pouches, plushies, and tote bags make memorable handmade gifts.',
        },
      },
    ],
  },
  {
    id: 'article-4-choose-yarn',
    slug: 'how-to-choose-yarn-for-crochet',
    order: 4,
    title: 'How to Choose the Right Yarn for Crochet',
    seoTitle: 'How to Choose the Right Yarn for Crochet Projects',
    metaDescription:
      'Choose the best crochet yarn every time. Understand cotton, wool, and chenille fibers, yarn weights, matching hook sizes, and ideal pairings per project.',
    category: 'Yarn & Tools',
    excerpt:
      'A calm, practical field guide to yarn fibers, weight numbers, and hook pairings—so your finished bag holds its shape and your cozy throw drapes just right.',
    featuredImage: '/src/assets/images/blog_choose_yarn_1797829761394.jpg',
    imageAlt:
      'Warm pale wooden bench displaying crochet yarn types and weights in a tidy row: cotton cakes, merino wool hanks, matte chenille skeins, chunky roving yarn, and fine thread with wooden hooks',
    bgClass: 'bg-periwinkle',
    author: 'Studio Journal',
    publishedDate: '2026-12-12',
    updatedDate: '2026-12-12',
    readingTime: '6 min read',
    keywords: [
      'how to choose crochet yarn',
      'crochet yarn weights guide',
      'choosing crochet hook size',
      'cotton vs wool crochet yarn',
      'best yarn for crochet projects',
    ],
    status: 'published',
    relatedSlugs: ['crochet-for-beginners', 'easy-crochet-projects-for-beginners'],
    sections: [
      {
        id: 'intro',
        heading: 'Why Yarn Choice Shapes the Whole Project',
        paragraphs: [
          'Two people can crochet the exact same pattern and end up with very different finished pieces simply because of yarn choice. Fiber gives a project its feel, stretch, and washability, while yarn weight controls how thick, drapey, or sturdy the stitches become.',
        ],
      },
      {
        id: 'types-of-yarn',
        heading: 'Common Types of Crochet Yarn Fibers',
        paragraphs: [
          'Understanding the four everyday fiber families makes choosing from a yarn shelf effortless.',
        ],
        subsections: [
          {
            heading: 'Combed Cotton',
            paragraphs: [
              'Breathable, crisp, and inelastic, cotton shows off crisp stitch definition and holds its structure even when loaded with weight. It softens gently with every wash and excels for warm-weather clothing, coasters, and market totes.',
            ],
          },
          {
            heading: 'Wool & Merino',
            paragraphs: [
              'Naturally elastic, insulating, and springy, wool forgives minor tension differences and creates warm, lofty wearables and heirloom throws. Always check labels for wash instructions—some merino yarns prefer cool gentle hand soaking.',
            ],
          },
          {
            heading: 'Chenille & Velvet',
            paragraphs: [
              'Matte chenille offers an irresistibly plush, cloud-like surface loved for cuddly amigurumi and nursery blankets. Because its smooth fuzzy core can obscure individual stitch loops, it shines brightest once you feel comfortable counting stitches by touch.',
            ],
          },
          {
            heading: 'Acrylic & Cotton Blends',
            paragraphs: [
              'Practical, budget-friendly, and machine washable, quality acrylic and cotton-acrylic blends work smoothly for practice swatches, colorful blankets, and frequent-wash gifts.',
            ],
          },
        ],
      },
      {
        id: 'yarn-weights',
        heading: 'Understanding Yarn Weights & Hook Sizes',
        paragraphs: [
          'Most yarn ball bands show a small symbol numbered from 0 (finest thread) to 6 (super chunky). Use this quick chart as your starting point, then adjust up or down a half-millimeter to match your natural tension.',
        ],
        table: {
          headers: ['Weight', 'Category Name', 'Typical Hook (mm)', 'Common Handmade Projects'],
          rows: [
            ['0 – 1', 'Lace / Fingering', '1.5 – 3.5 mm', 'Bookmarks, delicate lace, summer shawls'],
            ['2', 'Sport / Fine', '3.5 – 4.0 mm', 'Lightweight tops, baby garments, flowers'],
            ['3', 'DK / Light Worsted', '4.0 – 4.5 mm', 'Granny squares, bucket hats, soft toys'],
            ['4', 'Worsted / Medium', '4.5 – 5.5 mm', 'Market totes, scarves, coasters, throws'],
            ['5', 'Bulky / Chunky', '6.0 – 8.0 mm', 'Quick winter beanies, thick cardigans'],
            ['6', 'Super Bulky', '8.0 – 10.0+ mm', 'Storage baskets, floor rugs, cozy blankets'],
          ],
        },
      },
      {
        id: 'choosing-hook-size',
        heading: 'How to Choose the Right Hook Size',
        paragraphs: [
          'The hook size printed on the yarn label gives a balanced, medium-drape fabric—perfect as a first guess. From there, let the goal of your project guide you:',
        ],
        bullets: [
          'Go down 0.5 to 1.0 mm for firm fabric: Amigurumi plushies, pouches, and tote straps need tight stitches so stuffing never peeks through and straps do not stretch.',
          'Stay right on the label suggestion for balanced structure: Dishcloths, coasters, bucket hats, and everyday granny squares feel crisp and tidy.',
          'Go up 0.5 to 1.5 mm for airy softness: Scarves, cardigans, and couch throws drape smoothly and feel lighter when worked slightly looser.',
        ],
      },
      {
        id: 'matching-projects',
        heading: 'Matching Yarn to Different Crochet Projects',
        paragraphs: [
          'When deciding on a skein, start with how the finished piece will be held, worn, or washed:',
        ],
        bullets: [
          'Market totes & crossbody bags: Tightly twisted combed cotton in DK or worsted weight resists sagging.',
          'Coasters & kitchen cloths: Absorbent, unmercerized 100% cotton handles condensation and frequent washing.',
          'Amigurumi plush toys: Soft matte cotton for heirloom stitch clarity, or chenille for squishy bedtime plushies.',
          'Wearables (cardigans & hats): Breathable cotton for warm days; mulesing-free merino or soft blends for chilly mornings.',
          'Blankets & throws: Soft washable worsted merino, cotton-blend, or cozy bulky yarn for comfortable weight without heaviness.',
        ],
        callout: {
          title: 'Always Check Dye Lots',
          body: 'If a blanket or cardigan needs multiple skeins of the same color, buy them together and check the printed lot number on each label so subtle shade shifts never appear mid-row.',
        },
        internalLink: {
          label: 'Put your yarn pick to work with 5 Easy Beginner Projects →',
          slug: 'easy-crochet-projects-for-beginners',
          description: 'Pick a matching project and finish your first handmade piece this weekend.',
        },
      },
    ],
  },
  {
    id: 'article-5-gift-ideas',
    slug: 'creative-handmade-crochet-gift-ideas',
    order: 5,
    title: 'Creative Handmade Crochet Gift Ideas',
    seoTitle: 'Creative Handmade Crochet Gift Ideas for Every Occasion',
    metaDescription:
      'Discover thoughtful handmade crochet gift ideas—from everlasting flowers and keychains to plush toys, cotton tote bags, and personalized keepsakes.',
    category: 'Gift Ideas',
    excerpt:
      'Thoughtful, lasting handmade presents that feel genuinely personal—whether you have a single evening or a whole week to stitch and wrap something memorable.',
    featuredImage: '/src/assets/images/blog_gift_ideas_1797829765063.jpg',
    imageAlt:
      'Handmade crochet gifts arranged on natural linen: a kraft-wrapped bouquet of crochet tulips and daisies, berry keychain, tiny sage bear plushie, folded cotton market tote, and cotton twine with a blank kraft tag',
    bgClass: 'bg-coral',
    author: 'Studio Journal',
    publishedDate: '2026-12-16',
    updatedDate: '2026-12-16',
    readingTime: '5 min read',
    keywords: [
      'handmade crochet gift ideas',
      'crochet flowers bouquet',
      'crochet keychain gifts',
      'amigurumi plush toy gift',
      'personalized crochet gifts',
    ],
    status: 'published',
    relatedSlugs: ['our-crochet-story', 'easy-crochet-projects-for-beginners'],
    sections: [
      {
        id: 'intro',
        heading: 'The Quiet Joy of Gifting Something Handmade',
        paragraphs: [
          'A handmade crochet gift carries something no store receipt can replace: time, color chosen with a specific person in mind, and tactile warmth meant to be kept. Whether you are stitching a present yourself or picking out a finished small-batch piece, these five ideas suit birthdays, housewarmings, thank-you notes, and everyday celebrations.',
        ],
      },
      {
        id: 'flowers',
        heading: '1. Everlasting Crochet Flowers',
        paragraphs: [
          'A hand-crocheted bouquet of tulips, daisies, or lavender brings bright cheer to a desk or kitchen sill without ever wilting. Wrap three to five stems in crinkled kraft paper tied with natural cotton twine for a thoughtful bouquet that lasts season after season.',
        ],
        bullets: [
          'Single tulip or daisy stems tucked beside a birthday card.',
          'Small desk bouquets in soft butter, coral, cream, and meadow sage.',
          'Mini potted succulents for friends who love greenery without maintenance.',
        ],
      },
      {
        id: 'keychains',
        heading: '2. Dainty Crochet Keychains & Bag Charms',
        paragraphs: [
          'Tiny charms—strawberries, sunflowers, mini toadstools, or leafy sprouts—take very little yarn and bring instant personality to tote zippers, house keys, or school backpacks. Attach them to sturdy brass swivel clasps so they hold up through daily commuting.',
        ],
      },
      {
        id: 'plush-toys',
        heading: '3. Washable Amigurumi Plush Toys',
        paragraphs: [
          'Small hand-stitched companions like bears, frogs, or bunnies make heartfelt keepsakes for nurseries, reading shelves, and study desks alike. When gifting for little ones, embroidered eyes and noses offer gentle peace of mind alongside soft combed cotton stuffing.',
        ],
      },
      {
        id: 'tote-bags',
        heading: '4. Everyday Cotton Market & Tote Bags',
        paragraphs: [
          'Practical gifts get loved the longest. A granny-square market tote or tidy zippered crossbody becomes an instant daily favorite for library books, weekend farmers markets, or knitting projects on the go. Slip a matching coaster set or bookmark inside the pocket as a bonus surprise.',
        ],
        internalLink: {
          label: 'Learn which cotton yarn holds up best for bags →',
          slug: 'how-to-choose-yarn-for-crochet',
          description: 'See why tightly spun combed cotton keeps tote straps from stretching.',
        },
      },
      {
        id: 'personalized-gifts',
        heading: '5. Personalized Handmade Gifts',
        paragraphs: [
          'Small personal touches turn even the simplest crochet piece into an unforgettable keepsake:',
        ],
        bullets: [
          'Custom Color Palettes: Pair a friend’s favorite two hues in a striped scarf, bucket hat, or set of scalloped coasters.',
          'Embroidered Initials: Stitch a subtle monogram on a pouch flap or tote corner using contrasting cotton thread.',
          'Care Cards & Tags: Include a simple handwritten kraft tag noting the fiber content and gentle washing tips so the recipient feels confident caring for their gift.',
          'Paired Gift Bundles: Combine a cozy pouch with a bookmark, or a bouquet of crochet flowers with matching desk coasters.',
        ],
        callout: {
          title: 'Simple Wrapping That Feels Special',
          body: 'Cotton twine, unbleached kraft paper, a sprig of dried eucalyptus, and a short handwritten note describing the hours or stitches inside echo the calm warmth of the handmade piece itself.',
        },
        internalLink: {
          label: 'Read Our Crochet Story & Handmade Values →',
          slug: 'our-crochet-story',
          description: 'Discover the inspiration and care behind every handmade creation.',
        },
      },
    ],
  },
];

export function estimateReadingTime(sections: BlogSection[]): string {
  const words: string[] = [];
  sections.forEach((sec) => {
    words.push(...sec.heading.split(/\s+/));
    sec.paragraphs?.forEach((p) => words.push(...p.split(/\s+/)));
    sec.bullets?.forEach((b) => words.push(...b.split(/\s+/)));
    sec.steps?.forEach((s) => words.push(...s.split(/\s+/)));
    if (sec.callout) {
      words.push(...sec.callout.title.split(/\s+/), ...sec.callout.body.split(/\s+/));
    }
    sec.subsections?.forEach((sub) => {
      words.push(...sub.heading.split(/\s+/));
      sub.paragraphs?.forEach((p) => words.push(...p.split(/\s+/)));
      sub.bullets?.forEach((b) => words.push(...b.split(/\s+/)));
      sub.steps?.forEach((s) => words.push(...s.split(/\s+/)));
    });
  });
  const count = words.filter(Boolean).length;
  const mins = Math.max(1, Math.round(count / 190));
  return `${mins} min read`;
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function formatBlogDate(isoDate: string): string {
  if (!isoDate) return '';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function buildSitemapXml(posts: BlogPost[], baseOrigin: string): string {
  const cleanBase = baseOrigin.replace(/\/$/, '');
  const published = posts
    .filter((p) => p.status === 'published')
    .sort((a, b) => a.order - b.order);

  const staticEntries = [
    { loc: `${cleanBase}/#/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${cleanBase}/#/catalogue`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${cleanBase}/#/patterns`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${cleanBase}/#/blog`, changefreq: 'weekly', priority: '0.9' },
  ];

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...staticEntries.map(
      (entry) =>
        `  <url>\n    <loc>${entry.loc}</loc>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
    ),
    ...published.map(
      (post) =>
        `  <url>\n    <loc>${cleanBase}/#/blog/${post.slug}</loc>\n    <lastmod>${post.updatedDate || post.publishedDate}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.85</priority>\n  </url>`
    ),
    '</urlset>',
  ];

  return lines.join('\n');
}
