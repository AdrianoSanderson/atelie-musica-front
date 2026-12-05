export type ProductCondition = 'Novo' | 'Seminovo'

export interface ProductImage {
  id: string
  url: string
  alt: string
  isPrimary: boolean
  position: number
}

export interface Product {
  id: string
  slug: string
  name: string
  brand: string
  category: string
  condition: ProductCondition
  inStock: boolean
  featured: boolean
  price: number
  discountPercentage: number
  shortDescription: string
  description: string
  setupNote?: string
  specs: Record<string, string>
  images: ProductImage[]
}

export interface Category {
  slug: string
  label: string
  description?: string
}

export interface StoreInfo {
  name: string
  tagline: string
  since: string
  whatsappNumber: string
  instagramHandle: string
  shippingNote: string
}

export interface CatalogData {
  store: StoreInfo
  categories: Category[]
  products: Product[]
}

export interface CartItem {
  product: Product
  quantity: number
}