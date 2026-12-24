export interface RevealElementConfig {
  id: string;
  label: string;
  note: string;
  image: string;
  alt: string;
  /** Desktop target offset (px) — clean 3-left / 3-right balanced orbit */
  desktopX: number;
  desktopY: number;
  /** Mobile target offset (px) tuned for 320–430px viewports */
  mobileX: number;
  mobileY: number;
  sizeClass: string;
  rotate: number;
  emergeStart: number;
  labelSide: 'left' | 'right';
}

/**
 * Distinct hamper centerpiece images (zero duplication with orbiting medallions).
 */
export const CENTRAL_REVEAL_PRODUCT = {
  title: 'Curated Festive Hamper',
  subtitle: 'Assorted Mithai & Dry Fruit Presentation',
  image: '/images/gifting/col-diwali-gifting-boxs.webp',
  exteriorImage: '/images/categories/dryfruit-sweets.webp',
  alt: 'Mahalaxmi Sweets Curated Festive Gift Hamper',
};

/**
 * Six distinct, authentic photographic medallions arranged symmetrically:
 * 3 on the left, 3 on the right — zero duplicates with centerpiece.
 */
export const REVEAL_ELEMENTS: RevealElementConfig[] = [
  {
    id: 'dryfruits',
    label: 'Selected Dry Fruits',
    note: 'Rich nutty abundance',
    image: '/images/categories/dryfruits.webp',
    alt: 'Selected almonds, cashews, and dry fruits',
    desktopX: -395,
    desktopY: -136,
    mobileX: -115,
    mobileY: -152,
    sizeClass: 'w-16 h-16 sm:w-24 sm:h-24 lg:w-28 lg:h-28',
    rotate: -5,
    emergeStart: 0.3,
    labelSide: 'left',
  },
  {
    id: 'saffron',
    label: 'Aromatic Saffron',
    note: 'Warm golden essence',
    image: '/images/categories/saffron.webp',
    alt: 'Golden aromatic saffron strands',
    desktopX: -435,
    desktopY: 0,
    mobileX: -132,
    mobileY: 0,
    sizeClass: 'w-16 h-16 sm:w-24 sm:h-24 lg:w-28 lg:h-28',
    rotate: 4,
    emergeStart: 0.34,
    labelSide: 'left',
  },
  {
    id: 'bengali-sweets',
    label: 'Bengali Sweets',
    note: 'Delicate syrup craft',
    image: '/images/categories/bengali-sweets.webp',
    alt: 'Delicate traditional Bengali sweets',
    desktopX: -395,
    desktopY: 136,
    mobileX: -115,
    mobileY: 152,
    sizeClass: 'w-16 h-16 sm:w-24 sm:h-24 lg:w-28 lg:h-28',
    rotate: -4,
    emergeStart: 0.38,
    labelSide: 'left',
  },
  {
    id: 'kaju-katri',
    label: 'Kaju Katri',
    note: 'Silky cashew classic',
    image: '/images/categories/kaju-katri.webp',
    alt: 'Diamond-cut Kaju Katli',
    desktopX: 395,
    desktopY: -136,
    mobileX: 115,
    mobileY: -152,
    sizeClass: 'w-16 h-16 sm:w-24 sm:h-24 lg:w-28 lg:h-28',
    rotate: 5,
    emergeStart: 0.41,
    labelSide: 'right',
  },
  {
    id: 'laddu',
    label: 'Festive Laddus',
    note: 'Golden celebration bite',
    image: '/images/categories/laddu.webp',
    alt: 'Traditional golden festive laddus',
    desktopX: 435,
    desktopY: 0,
    mobileX: 132,
    mobileY: 0,
    sizeClass: 'w-16 h-16 sm:w-24 sm:h-24 lg:w-28 lg:h-28',
    rotate: -4,
    emergeStart: 0.44,
    labelSide: 'right',
  },
  {
    id: 'pedas',
    label: 'Traditional Pedas',
    note: 'Delicate milk craft',
    image: '/images/categories/pedas.webp',
    alt: 'Soft traditional Indian pedas',
    desktopX: 395,
    desktopY: 136,
    mobileX: 115,
    mobileY: 152,
    sizeClass: 'w-16 h-16 sm:w-24 sm:h-24 lg:w-28 lg:h-28',
    rotate: 6,
    emergeStart: 0.47,
    labelSide: 'right',
  },
];
