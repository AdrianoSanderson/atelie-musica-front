<script setup lang="ts">
import { catalogService } from '~/services/catalog.service'
import {
  formatCurrency,
  getFinalPrice,
  getPrimaryImage,
  hasDiscount
} from '~/utils/formatters'
import { buildCartCheckoutUrl } from '~/utils/whatsapp'

const { items, subtotal, totalItems, updateQuantity, removeItem, clearCart } = useCart()

const { data: store } = await useAsyncData('cart-store', () =>
  catalogService.getStoreInfo()
)

const whatsappCheckoutUrl = computed(() => {
  if (!store.value || items.value.length === 0) return '#'
  return buildCartCheckoutUrl(items.value, subtotal.value, store.value)
})

useSeoMeta({
  title: 'Carrinho | Ateliê da Música'
})
</script>

<template>
  <UContainer class="py-10 sm:py-14">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-8">
      <div>
        <h1 class="text-2xl sm:text-4xl font-black text-stone-100">
          Seu Carrinho
        </h1>
        <ClientOnly>
          <p class="text-sm text-stone-400 mt-1">
            {{ totalItems }} {{ totalItems === 1 ? 'item selecionado' : 'itens selecionados' }}
          </p>
        </ClientOnly>
      </div>

      <ClientOnly>
        <UButton
          v-if="items.length > 0"
          variant="ghost"
          color="error"
          size="sm"
          icon="i-heroicons-trash"
          @click="clearCart"
        >
          Limpar carrinho
        </UButton>
      </ClientOnly>
    </div>

    <ClientOnly>
      <div v-if="items.length > 0" class="grid gap-8 lg:grid-cols-12 items-start">
        <!-- Lista de Itens -->
        <div class="lg:col-span-8 space-y-4">
          <div
            v-for="item in items"
            :key="item.product.id"
            class="flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-xl border border-stone-800 bg-stone-900/60 p-4"
          >
            <NuxtLink
              :to="`/produto/${item.product.slug}`"
              class="h-24 w-full sm:w-28 shrink-0 overflow-hidden rounded-lg bg-stone-900"
            >
              <img
                :src="getPrimaryImage(item.product.images).url"
                :alt="item.product.name"
                class="h-full w-full object-cover"
              >
            </NuxtLink>

            <div class="flex-1 min-w-0">
              <span class="text-xs font-semibold uppercase tracking-wider text-amber-400">
                {{ item.product.brand }} • {{ item.product.condition }}
              </span>
              <NuxtLink
                :to="`/produto/${item.product.slug}`"
                class="block text-base font-bold text-stone-100 hover:text-amber-400 truncate"
              >
                {{ item.product.name }}
              </NuxtLink>

              <div class="mt-1 flex items-center gap-2 text-sm">
                <span class="font-bold text-amber-400">
                  {{ formatCurrency(getFinalPrice(item.product)) }}
                </span>
                <span
                  v-if="hasDiscount(item.product)"
                  class="text-xs text-stone-500 line-through"
                >
                  {{ formatCurrency(item.product.price) }}
                </span>
              </div>
            </div>

            <!-- Controles de Quantidade e Remover -->
            <div class="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-3">
              <div class="flex items-center rounded-lg border border-stone-700 bg-stone-950">
                <button
                  type="button"
                  class="px-2.5 py-1.5 text-sm text-stone-300 hover:text-amber-400"
                  aria-label="Diminuir quantidade"
                  @click="updateQuantity(item.product.id, item.quantity - 1)"
                >
                  -
                </button>
                <span class="px-2.5 text-sm font-bold text-stone-100">
                  {{ item.quantity }}
                </span>
                <button
                  type="button"
                  class="px-2.5 py-1.5 text-sm text-stone-300 hover:text-amber-400"
                  aria-label="Aumentar quantidade"
                  @click="updateQuantity(item.product.id, item.quantity + 1)"
                >
                  +
                </button>
              </div>

              <div class="text-right min-w-[84px]">
                <span class="block text-xs text-stone-400">Subtotal</span>
                <span class="text-sm font-extrabold text-stone-100">
                  {{ formatCurrency(getFinalPrice(item.product) * item.quantity) }}
                </span>
              </div>

              <UButton
                variant="ghost"
                color="neutral"
                size="xs"
                icon="i-heroicons-x-mark"
                aria-label="Remover item"
                @click="removeItem(item.product.id)"
              />
            </div>
          </div>
        </div>

        <!-- Resumo e Fechamento via WhatsApp -->
        <div class="lg:col-span-4 rounded-xl border border-stone-800 bg-stone-900/80 p-6 space-y-5">
          <h2 class="text-lg font-extrabold text-stone-100">
            Resumo do Pedido
          </h2>

          <div class="space-y-2.5 border-y border-stone-800 py-4 text-sm">
            <div class="flex justify-between text-stone-300">
              <span>Produtos ({{ totalItems }})</span>
              <span class="font-semibold text-stone-100">
                {{ formatCurrency(subtotal) }}
              </span>
            </div>
            <div class="flex justify-between text-stone-400">
              <span>Frete</span>
              <span class="italic text-stone-300">A combinar *</span>
            </div>
          </div>

          <div class="flex items-baseline justify-between">
            <span class="text-base font-bold text-stone-200">Total estimado</span>
            <span class="text-2xl font-black text-amber-400">
              {{ formatCurrency(subtotal) }}
            </span>
          </div>

          <p v-if="store?.shippingNote" class="rounded-lg border border-amber-400/20 bg-amber-400/5 p-3 text-xs leading-relaxed text-amber-200/90">
            {{ store.shippingNote }}
          </p>

          <UButton
            :to="whatsappCheckoutUrl"
            target="_blank"
            color="primary"
            size="lg"
            block
            class="font-extrabold"
            icon="i-heroicons-chat-bubble-left-ellipsis"
          >
            Finalizar Compra no WhatsApp
          </UButton>
        </div>
      </div>

      <div v-else class="rounded-xl border border-stone-800 bg-stone-900/50 p-12 text-center space-y-4">
        <p class="text-lg font-bold text-stone-200">
          Seu carrinho está vazio no momento.
        </p>
        <p class="text-sm text-stone-400 max-w-md mx-auto">
          Explore nossas guitarras, baixos, violões e seminovos e adicione os itens que deseja consultar ou comprar.
        </p>
        <UButton to="/" color="primary" size="md" icon="i-heroicons-musical-note">
          Explorar instrumentos
        </UButton>
      </div>
    </ClientOnly>
  </UContainer>
</template>