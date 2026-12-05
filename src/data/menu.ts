import { RESTAURANT_IMAGES } from './restaurant';

export interface MenuCategory {
  id: string;
  label: string;
  subtitle: string;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  itemCode: string;
  name: string;
  description: string;
  price: string;
  note: string;
  image?: string;
}

/**
 * FULLY EDITABLE MENU DATA STRUCTURE
 * -------------------------------------------------------------------------
 * The official menu and item prices for The Grand Murlidhar Gandhinagar
 * have not yet been supplied. These structured slots allow instant updates
 * when the official menu is provided—without inventing dishes or prices.
 */
export const DEFAULT_MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'section-1',
    label: 'Menu Section I',
    subtitle: 'Customizable Category Slot 01',
  },
  {
    id: 'section-2',
    label: 'Menu Section II',
    subtitle: 'Customizable Category Slot 02',
  },
  {
    id: 'section-3',
    label: 'Menu Section III',
    subtitle: 'Customizable Category Slot 03',
  },
  {
    id: 'section-4',
    label: 'Menu Section IV',
    subtitle: 'Customizable Category Slot 04',
  },
];

export const DEFAULT_MENU_ITEMS: MenuItem[] = [
  {
    id: 'item-01',
    categoryId: 'section-1',
    itemCode: '01',
    name: 'Menu Entry 01 — Awaiting Official Dish Name',
    description:
      'Editable culinary description slot. Replace with the official dish name, preparation notes, and serving size from The Grand Murlidhar menu.',
    price: '₹ TBD',
    note: 'Awaiting official pricing',
    image: RESTAURANT_IMAGES.tandooriKebabDual,
  },
  {
    id: 'item-02',
    categoryId: 'section-1',
    itemCode: '02',
    name: 'Menu Entry 02 — Awaiting Official Dish Name',
    description:
      'Editable culinary description slot. Ready to showcase key ingredients and regional Taste of Gir hospitality notes once supplied.',
    price: '₹ TBD',
    note: 'Awaiting official pricing',
    image: RESTAURANT_IMAGES.greenKebabPlatter,
  },
  {
    id: 'item-03',
    categoryId: 'section-2',
    itemCode: '03',
    name: 'Menu Entry 03 — Awaiting Official Dish Name',
    description:
      'Editable culinary description slot. Designed for primary course selections with clean pricing alignment and dietary indicators.',
    price: '₹ TBD',
    note: 'Awaiting official pricing',
    image: RESTAURANT_IMAGES.feastSpread,
  },
  {
    id: 'item-04',
    categoryId: 'section-2',
    itemCode: '04',
    name: 'Menu Entry 04 — Awaiting Official Dish Name',
    description:
      'Editable culinary description slot. Replace with verified course details from The Grand Murlidhar Gandhinagar.',
    price: '₹ TBD',
    note: 'Awaiting official pricing',
    image: RESTAURANT_IMAGES.crispyStarterPlatter,
  },
  {
    id: 'item-05',
    categoryId: 'section-3',
    itemCode: '05',
    name: 'Menu Entry 05 — Awaiting Official Dish Name',
    description:
      'Editable culinary description slot. Formatted for breads, rice accompaniments, or traditional side offerings once provided.',
    price: '₹ TBD',
    note: 'Awaiting official pricing',
    image: RESTAURANT_IMAGES.traditionalThaliSpread,
  },
  {
    id: 'item-06',
    categoryId: 'section-3',
    itemCode: '06',
    name: 'Menu Entry 06 — Awaiting Official Dish Name',
    description:
      'Editable culinary description slot. Easily updated in src/data/menu.ts or previewed live using the Menu Customizer.',
    price: '₹ TBD',
    note: 'Awaiting official pricing',
  },
  {
    id: 'item-07',
    categoryId: 'section-4',
    itemCode: '07',
    name: 'Menu Entry 07 — Awaiting Official Dish Name',
    description:
      'Editable culinary description slot. Prepared for closing sweets, beverages, or house accompaniments from the official menu.',
    price: '₹ TBD',
    note: 'Awaiting official pricing',
    image: RESTAURANT_IMAGES.indoChineseSpread,
  },
  {
    id: 'item-08',
    categoryId: 'section-4',
    itemCode: '08',
    name: 'Menu Entry 08 — Awaiting Official Dish Name',
    description:
      'Editable culinary description slot. Contact the restaurant at +91 8511663111 for current daily offerings and pricing.',
    price: '₹ TBD',
    note: 'Awaiting official pricing',
  },
];
