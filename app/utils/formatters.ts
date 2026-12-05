import type { Product, ProductImage } from '~/types/catalog'

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
})

export function formatCurrency(value: number): string {
  return currencyFormatter.format(value)
}

export function hasDiscount(product: Pick<Product, 'discountPercentage'>): boolean {
  return product.discountPercentage > 0
}

export function getFinalPrice(product: Pick<Product, 'price' | 'discountPercentage'>): number {
  if (!hasDiscount(product)) {
    return product.price
  }
  const discountFactor = 1 - product.discountPercentage / 100
  return Number((product.price * discountFactor).toFixed(2))
}

export function getPrimaryImage(images: ProductImage[]): ProductImage {
  const primary = images.find(img => img.isPrimary)
  if (primary) return primary

  const sorted = [...images].sort((a, b) => a.position - b.position)
  return sorted[0] ?? {
    id: 'fallback',
    url: '/images/placeholder-instrument.jpg',
    alt: 'Imagem do instrumento',
    isPrimary: true,
    position: 1
  }
}

export function getSortedImages(images: ProductImage[]): ProductImage[] {
  return [...images].sort((a, b) => a.position - b.position)
}