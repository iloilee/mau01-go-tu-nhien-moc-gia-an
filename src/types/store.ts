export type SpaceCategory =
  | 'all'
  | 'phong-khach'
  | 'phong-an'
  | 'phong-ngu'
  | 'tu-ke';

export interface SizeOption {
  id: string;
  label: string;
  dimensions: string;
  loBanNote: string;
  priceMultiplier: number;
}

export interface WoodOption {
  id: string;
  name: string;
  origin: string;
  swatchHex: string;
  surcharge: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Exclude<SpaceCategory, 'all'>;
  categoryLabel: string;
  craftLabel: string;
  basePrice: number;
  discountPercent: number;
  isBestSeller?: boolean;
  image: string;
  imageAlt: string;
  summary: string;
  leadTime: string;
  warranty: string;
  sizes: SizeOption[];
  woods: WoodOption[];
}

export interface CartItem {
  key: string;
  productId: string;
  sku: string;
  name: string;
  image: string;
  sizeLabel: string;
  woodName: string;
  unitPrice: number;
  originalUnitPrice: number;
  quantity: number;
}

export interface ClientProject {
  id: string;
  clientName: string;
  roleAndLocation: string;
  spaceLabel: string;
  quote: string;
  outcome: string;
  image: string;
  productId: string;
}

export interface JournalArticle {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  image: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export interface ConsultationFormInput {
  fullName: string;
  phone: string;
  spaceType: string;
  woodPreference: string;
  note: string;
  fileName?: string;
}

export interface ConsultationSubmission extends ConsultationFormInput {
  id: string;
  submittedAt: string;
}

export type ElementType = 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ';

export interface NguHanhResult {
  birthYear: number;
  canChi: string;
  element: ElementType;
  napAm: string;
  woodRecommendation: string;
  accentPalette: string;
  loBanSizes: string[];
  advice: string;
  recommendedProductIds: string[];
}

export interface QuoteOrderReceipt {
  orderCode: string;
  customerName: string;
  phone: string;
  address: string;
  subtotal: number;
  itemCount: number;
  createdAt: string;
}
