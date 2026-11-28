export interface Category {
  slug: string;
  name: string;
  description: string;
  accentColor: string;
}

export interface Product {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  categorySlug: string;
  /** Preço em centavos (ex.: 1290 = R$ 12,90). */
  priceCents: number;
  /** Preço "de" riscado, em centavos. Deixe null se não houver. */
  originalPriceCents: number | null;
  /** Link do checkout deste produto na Cakto. Vazio = botão "em breve". */
  caktoUrl: string;
  coverImage: string;
  coverImageLarge: string;
  galleryImages: string[];
  pageCount: number;
  paperFormat: string;
  ageRecommendation: string;
  highlights: string[];
  isBundle?: boolean;
}

export interface ProductWithCategory extends Product {
  categoryName: string;
  categoryAccent: string;
}

export interface Testimonial {
  name: string;
  text: string;
  /** Opcional: slug do produto comprado. */
  productSlug?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
