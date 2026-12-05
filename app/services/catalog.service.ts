import catalogRaw from '~/data/catalog.json'
import type { CatalogData, Category, Product, StoreInfo } from '~/types/catalog'

const catalog = catalogRaw as CatalogData

function simulateDelay(ms = 120): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export const catalogService = {
  async getStoreInfo(): Promise<StoreInfo> {
    await simulateDelay(50)
    return catalog.store
  },

  async getCategories(): Promise<Category[]> {
    await simulateDelay(80)
    return catalog.categories
  },

  async getAllProducts(): Promise<Product[]> {
    await simulateDelay()
    return catalog.products
  },

  async getFeaturedProducts(): Promise<Product[]> {
    await simulateDelay()
    return catalog.products.filter(product => product.featured)
  },

  async getDiscountedProducts(): Promise<Product[]> {
    await simulateDelay()
    return catalog.products.filter(product => product.discountPercentage > 0)
  },

  async getProductsByCategory(categorySlug: string): Promise<Product[]> {
    await simulateDelay()
    return catalog.products.filter(product => product.category === categorySlug)
  },

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    await simulateDelay()
    return catalog.products.find(product => product.slug === slug)
  }
}