export type ProductCategory = 'Tops' | 'Bottoms' | 'Dresses' | 'Co-ords';

export type GarmentSize = 'XS' | 'S' | 'M' | 'L' | 'XL';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  collection: 'The Sunday Edit' | 'Loved By You';
  priceInr: number;
  compareAtInr?: number;
  image: string;
  imagePosition?: string;
  sizes: GarmentSize[];
  fabric: string;
  care: string;
  fitNote: string;
  description: string;
  readyToShip?: boolean;
  isFeatured?: boolean;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  image: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'blush-balloon-pant',
    name: 'Blush Balloon Pant',
    subtitle: 'Handwoven Cotton-Linen',
    category: 'Bottoms',
    collection: 'The Sunday Edit',
    priceInr: 2290,
    compareAtInr: 2650,
    image: '/src/assets/images/product_blush_balloon_pant_1796024906506.jpg',
    imagePosition: 'object-top',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: '70% Handwoven Cotton, 30% European Linen',
    care: 'Gentle cold hand wash separately; dry in shade.',
    fitNote: 'Relaxed sculpted barrel leg with tailored front pleats and deep side pockets.',
    description:
      'Cut in breathable blush-nude cotton-linen with softly gathered hems and generous pleats that move effortlessly from slow Sunday mornings to sunset dinners.',
    readyToShip: true,
    isFeatured: true,
  },
  {
    id: 'margot-cocoa-lace-top',
    name: 'Margot Cocoa Lace Top',
    subtitle: 'Botanical Sheer Lace',
    category: 'Tops',
    collection: 'The Sunday Edit',
    priceInr: 1890,
    compareAtInr: 2150,
    image: '/src/assets/images/product_cocoa_lace_top_1796024907947.jpg',
    imagePosition: 'object-top',
    sizes: ['XS', 'S', 'M', 'L'],
    fabric: 'Muted Cocoa Floral Cotton-Blend Lace with Soft Lining',
    care: 'Hand wash cold in a delicates bag; lay flat to dry.',
    fitNote: 'Tailored through the bodice with adjustable self-tie front ribbon and elongated cuffs.',
    description:
      'A romantic long-sleeve tie-front blouse rendered in muted cocoa floral lace, designed to layer gracefully over high-waisted linen trousers or silk skirts.',
    readyToShip: true,
    isFeatured: true,
  },
  {
    id: 'amara-cocoa-silk-midi',
    name: 'Amara Cocoa Silk Midi',
    subtitle: 'Bias-Cut Viscose Silk',
    category: 'Dresses',
    collection: 'The Sunday Edit',
    priceInr: 3190,
    compareAtInr: 3600,
    image: '/src/assets/images/product_cocoa_silk_midi_1796024910845.jpg',
    imagePosition: 'object-top',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: '100% Fluid Mulberry Viscose Silk with Blush Linen Drape',
    care: 'Dry clean recommended or delicate cold hand wash.',
    fitNote: 'Bias-cut silhouette skims naturally; adjustable spaghetti straps for custom length.',
    description:
      'Draped on the bias in liquid muted cocoa with soft neckline gathers and a matching whisper-light blush linen shawl for twilight gatherings.',
    readyToShip: false,
    isFeatured: true,
  },
  {
    id: 'lovie-blush-gingham-top',
    name: 'Lovie Blush Gingham Top',
    subtitle: 'Yarn-Dyed Cocoa Check',
    category: 'Tops',
    collection: 'Loved By You',
    priceInr: 1690,
    compareAtInr: 1950,
    image: '/src/assets/images/product_blush_gingham_top_1796024910353.jpg',
    imagePosition: 'object-top',
    sizes: ['XS', 'S', 'M', 'L'],
    fabric: '100% Yarn-Dyed Combed Cotton Gingham',
    care: 'Cold machine wash on gentle cycle; warm iron on reverse.',
    fitNote: 'Structured corset seaming with subtle cap sleeves and fine hook-and-eye front.',
    description:
      'Woven in tiny blush and muted cocoa checks, the Lovie bodice pairs heritage tailoring with easy summer breathability and a softly sculpted square neckline.',
    readyToShip: true,
    isFeatured: false,
  },
  {
    id: 'honey-ivory-poet-blouse',
    name: 'Honey Ivory Poet Blouse',
    subtitle: 'Schiffli Eyelet Cotton',
    category: 'Tops',
    collection: 'Loved By You',
    priceInr: 1790,
    compareAtInr: 2050,
    image: '/src/assets/images/product_ivory_poet_blouse_1796024910418.jpg',
    imagePosition: 'object-top',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: '100% Hand-Embroidered Cotton Schiffli Eyelet',
    care: 'Gentle hand wash cold; steam lightly while damp.',
    fitNote: 'Elasticated puff sleeves wear on or off the shoulder with an adjustable bust tie.',
    description:
      'An heirloom-inspired poet blouse crafted in delicate ivory eyelet cotton with gentle ruching, dainty drawstring ties, and soft romantic sleeves.',
    readyToShip: true,
    isFeatured: false,
  },
  {
    id: 'shashaa-desi-coord-set',
    name: 'Shashaa Desi Dream Co-ord Set',
    subtitle: 'Embroidered Bustier & Wide Trouser',
    category: 'Co-ords',
    collection: 'Loved By You',
    priceInr: 4290,
    compareAtInr: 4850,
    image: '/src/assets/images/hero_noor_campaign_1796024905388.jpg',
    imagePosition: 'object-center',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Muted Cocoa Hand-Embroidered Raw Silk & Blush Pleated Linen',
    care: 'Dry clean only to preserve botanical silk threadwork.',
    fitNote: 'Two-piece ensemble featuring a boned botanical bustier and fluid wide-leg trousers.',
    description:
      'Our signature Shashaa ensemble celebrating artisanal Indian craft: a muted cocoa botanical-embroidered corset paired with sweeping blush-nude silk-linen trousers.',
    readyToShip: false,
    isFeatured: false,
  },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: 'sizing',
    question: 'Sizing & Bespoke Adjustments',
    answer:
      'Every Shashaa silhouette is cut in small batches across sizes XS to XL. Between sizes or prefer a custom torso or hem length? Leave a note at checkout or DM us on @shashaa_yourdesidream—our tailors adjust garment length at no extra charge before dispatch.',
    image: '/src/assets/images/product_blush_balloon_pant_1796024906506.jpg',
  },
  {
    id: 'shipping',
    question: 'Shipping & Dispatch Timelines',
    answer:
      'Ready-to-ship garments leave our studio within 48 hours. Made-to-order pieces are handcrafted and dispatched in 5–7 working days. Orders above ₹2,999 enjoy complimentary insured courier delivery across India and flat-rate express shipping worldwide.',
    image: '/src/assets/images/product_cocoa_lace_top_1796024907947.jpg',
  },
  {
    id: 'returns',
    question: 'Exchanges & Returns',
    answer:
      'We gladly accept unworn garments with original tags for a size exchange or store credit within 10 days of delivery. Simply write to hello@shashaa.in or message @shashaa_yourdesidream with your order reference and we will arrange a doorstep pickup.',
    image: '/src/assets/images/product_ivory_poet_blouse_1796024910418.jpg',
  },
  {
    id: 'care',
    question: 'Natural Fabrics & Garment Care',
    answer:
      'Our blush-nude linens and muted cocoa cottons are dyed in small vats for an organic, lived-in handfeel. Wash gently in cool water with mild soap, dry away from harsh midday sun, and steam softly to maintain drape for years.',
    image: '/src/assets/images/product_cocoa_silk_midi_1796024910845.jpg',
  },
];

export const SIZE_CHART = [
  { size: 'XS', bust: '32"', waist: '25"', hip: '35"' },
  { size: 'S', bust: '34"', waist: '27"', hip: '37"' },
  { size: 'M', bust: '36"', waist: '29"', hip: '39"' },
  { size: 'L', bust: '38"', waist: '31"', hip: '41"' },
  { size: 'XL', bust: '40"', waist: '33"', hip: '43"' },
];
