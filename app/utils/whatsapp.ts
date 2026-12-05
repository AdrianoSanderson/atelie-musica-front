import type { CartItem, Product, StoreInfo } from '~/types/catalog'
import { formatCurrency, getFinalPrice } from '~/utils/formatters'

function buildWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = phone.replace(/\D/g, '')
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`
}

export function buildCartCheckoutUrl(
  items: CartItem[],
  subtotal: number,
  store: Pick<StoreInfo, 'name' | 'whatsappNumber' | 'shippingNote'>
): string {
  const lines: string[] = [
    `Olá, equipe *${store.name}*! Gostaria de finalizar o seguinte pedido pelo catálogo online:`,
    ''
  ]

  items.forEach((item, index) => {
    const unitPrice = getFinalPrice(item.product)
    const itemTotal = unitPrice * item.quantity
    lines.push(
      `${index + 1}. *${item.product.name}* (${item.product.brand} - ${item.product.condition})`,
      `   Qtd: ${item.quantity}x | Unitário: ${formatCurrency(unitPrice)} | Subtotal: ${formatCurrency(itemTotal)}`
    )
  })

  lines.push(
    '',
    `*Total dos produtos: ${formatCurrency(subtotal)}*`,
    '',
    store.shippingNote
  )

  return buildWhatsAppUrl(store.whatsappNumber, lines.join('\n'))
}

export function buildProductInquiryUrl(
  product: Product,
  store: Pick<StoreInfo, 'name' | 'whatsappNumber'>,
  productUrl?: string
): string {
  const finalPrice = getFinalPrice(product)
  const lines = [
    `Olá, equipe *${store.name}*! Tenho interesse neste instrumento do catálogo:`,
    '',
    `*${product.name}* (${product.brand} - ${product.condition})`,
    `Valor anunciado: ${formatCurrency(finalPrice)}`
  ]

  if (productUrl) {
    lines.push(`Link: ${productUrl}`)
  }

  lines.push('', 'Podem me passar mais informações sobre disponibilidade e condições?')

  return buildWhatsAppUrl(store.whatsappNumber, lines.join('\n'))
}

export function buildWorkshopInquiryUrl(
  store: Pick<StoreInfo, 'name' | 'whatsappNumber'>
): string {
  const message = `Olá, equipe *${store.name}*! Gostaria de informações/orçamento para serviços de oficina e regulagem de instrumento.`
  return buildWhatsAppUrl(store.whatsappNumber, message)
}