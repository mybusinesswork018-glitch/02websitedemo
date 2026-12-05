export const RESTAURANT_INFO = {
  name: 'The Grand Murlidhar Gandhinagar',
  shortName: 'The Grand Murlidhar',
  brandIdentity: 'Taste of Gir',
  category: 'Restaurant',
  rating: 4.5,
  reviewCount: 33,
  priceRange: '₹200–₹600 per person',
  phoneDisplay: '+91 8511663111',
  phoneHref: 'tel:+918511663111',
  whatsappNumber: '918511663111',
  address:
    'Siddhraj Z Square, 110–111, Near Podar International School WEST, Kudasan, Gandhinagar, Gujarat 382419, India.',
  shortAddress: 'Siddhraj Z Square, 110–111, Kudasan, Gandhinagar',
  hours: 'Every Day: 11:00 AM – 11:30 PM',
  hoursShort: 'Daily · 11:00 AM – 11:30 PM',
  googleMapsUrl: 'https://maps.app.goo.gl/t92C7TME5xTARxRFA',
  googleBusinessProfileUrl: 'https://share.google/XnOYHiWaNyZlDRigy',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Siddhraj%20Z%20Square,%20Kudasan,%20Gandhinagar,%20Gujarat%20382419&t=&z=16&ie=UTF8&iwloc=&output=embed',
  instagramUrl:
    'https://www.instagram.com/tgm_gandhinagar?utm_source=ig_web_button_share_sheet&evlk=ZDNlZDc0MzIxNw==',
  instagramHandle: '@tgm_gandhinagar',
} as const;

export const RESTAURANT_IMAGES = {
  // Official Brand Crest Logo
  brandLogo: '/assets/aistudio/image_bcc17b5d.png',

  // Wide Landscape Architectural Shots (16:9)
  heroReception: '/assets/aistudio/image_6fb127ed.png',
  heroDiningHall: '/assets/aistudio/image_689bbc0f.png',

  // Portrait Interior & Ambience Shots
  brandWallReception: '/assets/aistudio/image_592811b1.png',
  brickArchBooth: '/assets/aistudio/image_25bb0876.png',
  loungeTileView: '/assets/aistudio/image_aef2433e.png',
  diningTableMoment: '/assets/aistudio/image_f02d8643.png',

  // Portrait Food & Platter Photography
  feastSpread: '/assets/aistudio/image_b68ab6c2.png',
  traditionalThaliSpread: '/assets/aistudio/image_a261812b.png',
  tandooriKebabDual: '/assets/aistudio/image_8b1086cf.png',
  indoChineseSpread: '/assets/aistudio/image_f54c56d9.png',
  greenKebabPlatter: '/assets/aistudio/image_111366ba.png',
  crispyStarterPlatter: '/assets/aistudio/image_c70c921c.png',

  // Wide Overhead Culinary Banner
  overheadCurrySpread: '/assets/aistudio/image_f7132eb5.png',
} as const;

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category:
    | 'Restaurant Interior'
    | 'Dining Experience'
    | 'Food Photography'
    | 'Table Settings'
    | 'Restaurant Ambience';
  caption: string;
  aspectClass: string;
  imgClass?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    src: RESTAURANT_IMAGES.heroReception,
    alt: 'The Grand Murlidhar reception lounge with metallic TGM Taste of Gir emblem and brass chandelier',
    title: 'Grand Reception & TGM Emblem',
    category: 'Restaurant Interior',
    caption: 'Warm curved plasterwork, brass tube chandelier, and the signature TGM reception desk.',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-2',
    src: RESTAURANT_IMAGES.brickArchBooth,
    alt: 'Curved paisley banquette seating beneath a warm backlit terracotta brick arch',
    title: 'Brick Arch Banquette Booth',
    category: 'Table Settings',
    caption: 'Curved upholstered seating framed by illuminated brick arches and sculpted pendant lights.',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-3',
    src: RESTAURANT_IMAGES.feastSpread,
    alt: 'Abundant Indian dining spread with curries, breads, rice, chaas, and fresh carved salad',
    title: 'Grand Family Table Spread',
    category: 'Food Photography',
    caption: 'A generous table composition of curries, rotis, jeera rice, raita, and buttermilk.',
    aspectClass: 'aspect-[9/14]',
  },
  {
    id: 'gal-4',
    src: RESTAURANT_IMAGES.heroDiningHall,
    alt: 'Main dining hall featuring tiered woven rattan chandelier, arched doorway, and brick alcoves',
    title: 'Main Dining Hall & Chandelier',
    category: 'Restaurant Interior',
    caption: 'Woven cane partitions, warm timber detailing, and attentive floor hospitality.',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-5',
    src: RESTAURANT_IMAGES.traditionalThaliSpread,
    alt: 'Freshly prepared flatbreads, rotla, papad baskets, sabzi, raita, and masala chaas on marble table',
    title: 'Traditional Breads & Chaas',
    category: 'Food Photography',
    caption: 'Freshly roasted flatbreads, crisp papad, spiced accompaniments, and chilled buttermilk.',
    aspectClass: 'aspect-[9/14]',
  },
  {
    id: 'gal-6',
    src: RESTAURANT_IMAGES.brandWallReception,
    alt: 'Close-up of The Grand Murlidhar The Taste of Gir metallic wall logo and framed artwork',
    title: 'The Taste of Gir Wall Crest',
    category: 'Restaurant Ambience',
    caption: 'Brushed metallic TGM branding illuminated softly against warm cream plaster.',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-7',
    src: RESTAURANT_IMAGES.tandooriKebabDual,
    alt: 'Dual platters of charred paneer tikka and green kebabs served with mint chutney',
    title: 'Charred Skewers & Kebabs',
    category: 'Food Photography',
    caption: 'Served hot on ceramic platters with crisp slaw and vibrant house mint chutney.',
    aspectClass: 'aspect-[9/14]',
  },
  {
    id: 'gal-8',
    src: RESTAURANT_IMAGES.diningTableMoment,
    alt: 'Diners seated in paisley armchairs enjoying curries, rotis, and papad at a marble table',
    title: 'Shared Dining Experience',
    category: 'Dining Experience',
    caption: 'Warm midday and evening hospitality crafted for unhurried family meals.',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-9',
    src: RESTAURANT_IMAGES.indoChineseSpread,
    alt: 'Platters of crispy starters, tossed vegetables, Hakka noodles, and warm soup',
    title: 'Noodles & Crisp Starters',
    category: 'Food Photography',
    caption: 'Wok-tossed noodles paired with crisp appetizers and savory hot sauce.',
    aspectClass: 'aspect-[9/14]',
  },
  {
    id: 'gal-10',
    src: RESTAURANT_IMAGES.loungeTileView,
    alt: 'Reception lounge seating on patterned heritage tiles with illuminated niche partition',
    title: 'Heritage Tile Lounge & Niches',
    category: 'Restaurant Ambience',
    caption: 'Patterned floor tiles and backlit terracotta lamp niches welcoming arriving guests.',
    aspectClass: 'aspect-[9/14]',
  },
  {
    id: 'gal-11',
    src: RESTAURANT_IMAGES.greenKebabPlatter,
    alt: 'Cashew-topped green patties arranged over shredded vegetables with green chutney',
    title: 'Spiced Kebab Platter',
    category: 'Food Photography',
    caption: 'Golden-seared patties garnished with roasted cashews and fresh herbs.',
    aspectClass: 'aspect-[9/14]',
  },
  {
    id: 'gal-12',
    src: RESTAURANT_IMAGES.crispyStarterPlatter,
    alt: 'Crispy golden appetizers garnished with grated cheese and carved carrot flower',
    title: 'Crisp Golden Appetizers',
    category: 'Food Photography',
    caption: 'Served crisp on marble tabletops with delicate vegetable garnish.',
    aspectClass: 'aspect-[9/14]',
  },
  {
    id: 'gal-13',
    src: RESTAURANT_IMAGES.overheadCurrySpread,
    alt: 'Overhead arrangement of spiced Indian curries, rice bowls, and warm flatbread wraps',
    title: 'Curries & Rice Table View',
    category: 'Table Settings',
    caption: 'Overhead view of richly spiced curries, saffron rice, and stuffed flatbreads.',
    aspectClass: 'aspect-[16/7]',
    imgClass: 'object-left scale-[1.08]',
  },
];
