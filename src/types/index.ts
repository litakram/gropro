export interface Product {
  id: string
  name: string
  nameAr: string
  nameFr: string
  brand: string
  category: Category
  price: number
  unit: string
  image: string
  description: string
}

export interface Promotion {
  id: string
  title: string
  subtitle: string
  tag: string
  image: string
  colorScheme: ColorTheme
}

export type CartState = Record<string, number>

export type Language = 'en' | 'ar' | 'fr'

export type Category =
  | 'beverages'
  | 'dairy'
  | 'snacks'
  | 'canned'
  | 'cleaning'
  | 'grains'
  | 'oils'
  | 'frozen'
  | 'bakery'
  | 'condiments'

export type ColorTheme =
  | 'blueOcean'
  | 'sunsetOrange'
  | 'forestGreen'
  | 'berryPurple'
  | 'midnight'

export const COLOR_THEMES: Record<ColorTheme, { bg: string; text: string; accent: string }> = {
  blueOcean:    { bg: 'bg-blue-600',   text: 'text-white',   accent: 'bg-blue-400' },
  sunsetOrange: { bg: 'bg-orange-500',  text: 'text-white',   accent: 'bg-orange-300' },
  forestGreen:  { bg: 'bg-emerald-600', text: 'text-white',   accent: 'bg-emerald-400' },
  berryPurple:  { bg: 'bg-purple-600',  text: 'text-white',   accent: 'bg-purple-400' },
  midnight:     { bg: 'bg-gray-900',    text: 'text-gray-100', accent: 'bg-gray-700' },
}

export const CATEGORIES: { key: Category; labelEn: string; labelAr: string; labelFr: string }[] = [
  { key: 'beverages',  labelEn: 'Beverages',  labelAr: 'مشروبات',     labelFr: 'Boissons' },
  { key: 'dairy',      labelEn: 'Dairy',      labelAr: 'ألبان',       labelFr: 'Produits laitiers' },
  { key: 'snacks',     labelEn: 'Snacks',     labelAr: 'وجبات خفيفة', labelFr: 'Snacks' },
  { key: 'canned',     labelEn: 'Canned',     labelAr: 'معلبات',      labelFr: 'Conserves' },
  { key: 'cleaning',   labelEn: 'Cleaning',   labelAr: 'تنظيف',       labelFr: 'Nettoyage' },
  { key: 'grains',     labelEn: 'Grains',     labelAr: 'حبوب',        labelFr: 'Céréales' },
  { key: 'oils',       labelEn: 'Oils',       labelAr: 'زيوت',        labelFr: 'Huiles' },
  { key: 'frozen',     labelEn: 'Frozen',     labelAr: 'مجمدات',      labelFr: 'Surgelés' },
  { key: 'bakery',     labelEn: 'Bakery',     labelAr: 'مخبوزات',     labelFr: 'Boulangerie' },
  { key: 'condiments', labelEn: 'Condiments', labelAr: 'توابل',       labelFr: 'Condiments' },
]
