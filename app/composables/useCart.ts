import type { CartItem, Product } from '~/types/catalog'
import { getFinalPrice } from '~/utils/formatters'

const STORAGE_KEY = 'atelie_musica_cart_v1'

export function useCart() {
  const items = useState<CartItem[]>('cart-items', () => [])
  const isHydrated = useState<boolean>('cart-hydrated', () => false)

  if (import.meta.client && !isHydrated.value) {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        items.value = JSON.parse(saved)
      }
    } catch {
      items.value = []
    } finally {
      isHydrated.value = true
    }
  }

  function persist() {
    if (import.meta.client) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
    }
  }

  const totalItems = computed(() =>
    items.value.reduce((acc, item) => acc + item.quantity, 0)
  )

  const subtotal = computed(() =>
    items.value.reduce((acc, item) => acc + getFinalPrice(item.product) * item.quantity, 0)
  )

  function addItem(product: Product, quantity = 1) {
    if (!product.inStock || quantity <= 0) return

    const existing = items.value.find(item => item.product.id === product.id)
    if (existing) {
      existing.quantity += quantity
    } else {
      items.value.push({ product, quantity })
    }
    persist()
  }

  function updateQuantity(productId: string, quantity: number) {
    if (quantity <= 0) {
      removeItem(productId)
      return
    }

    const target = items.value.find(item => item.product.id === productId)
    if (target) {
      target.quantity = quantity
      persist()
    }
  }

  function removeItem(productId: string) {
    items.value = items.value.filter(item => item.product.id !== productId)
    persist()
  }

  function clearCart() {
    items.value = []
    persist()
  }

  function isInCart(productId: string): boolean {
    return items.value.some(item => item.product.id === productId)
  }

  return {
    items,
    totalItems,
    subtotal,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    isInCart
  }
}