<script setup lang="ts">
import type { Product } from '~/types/catalog'
import {
  formatCurrency,
  getFinalPrice,
  getPrimaryImage,
  hasDiscount
} from '~/utils/formatters'

const props = defineProps<{
  product: Product
}>()

const { addItem } = useCart()
const addedFeedback = ref(false)

const primaryImage = computed(() => getPrimaryImage(props.product.images))
const discounted = computed(() => hasDiscount(props.product))
const finalPrice = computed(() => getFinalPrice(props.product))

function handleAddToCart() {
  addItem(props.product, 1)
  addedFeedback.value = true
  setTimeout(() => {
    addedFeedback.value = false
  }, 1400)
}
</script>

<template>
  <article class="group flex flex-col overflow-hidden rounded-xl border border-stone-800 bg-stone-900/70 transition-all hover:border-amber-400/50 hover:shadow-lg hover:shadow-amber-500/5">
    <NuxtLink :to="`/produto/${product.slug}`" class="relative block aspect-[4/3] overflow-hidden bg-stone-900">
      <img
        :src="primaryImage.url"
        :alt="primaryImage.alt"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      >

      <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
        <UBadge
          v-if="discounted"
          color="primary"
          variant="solid"
          size="xs"
          class="font-extrabold"
        >
          -{{ product.discountPercentage }}% OFF
        </UBadge>

        <UBadge
          :color="product.condition === 'Seminovo' ? 'warning' : 'neutral'"
          variant="subtle"
          size="xs"
          class="backdrop-blur-sm"
        >
          {{ product.condition }}
        </UBadge>
      </div>
    </NuxtLink>

    <div class="flex flex-1 flex-col p-4">
      <span class="text-xs font-semibold uppercase tracking-wider text-amber-400/90">
        {{ product.brand }}
      </span>

      <NuxtLink
        :to="`/produto/${product.slug}`"
        class="mt-1 line-clamp-2 text-base font-bold text-stone-100 group-hover:text-amber-400 transition-colors"
      >
        {{ product.name }}
      </NuxtLink>

      <p class="mt-1.5 line-clamp-2 text-xs text-stone-400">
        {{ product.shortDescription }}
      </p>

      <div class="mt-auto pt-4">
        <div v-if="discounted" class="space-y-0.5">
          <span class="block text-xs text-stone-500 line-through">
            {{ formatCurrency(product.price) }}
          </span>
          <span class="block text-xl font-extrabold text-amber-400">
            {{ formatCurrency(finalPrice) }}
          </span>
        </div>
        <div v-else>
          <span class="block text-xl font-extrabold text-stone-100">
            {{ formatCurrency(product.price) }}
          </span>
        </div>

        <div class="mt-3 flex items-center gap-2">
          <UButton
            :to="`/produto/${product.slug}`"
            color="neutral"
            variant="outline"
            size="sm"
            class="flex-1 justify-center"
          >
            Detalhes
          </UButton>

          <UButton
            :disabled="!product.inStock"
            :color="addedFeedback ? 'success' : 'primary'"
            variant="solid"
            size="sm"
            :icon="addedFeedback ? 'i-heroicons-check' : 'i-heroicons-shopping-bag'"
            :aria-label="`Adicionar ${product.name} ao carrinho`"
            @click="handleAddToCart"
          >
            {{ addedFeedback ? 'Adicionado' : 'Adicionar' }}
          </UButton>
        </div>
      </div>
    </div>
  </article>
</template>