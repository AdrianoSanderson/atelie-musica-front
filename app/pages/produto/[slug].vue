<script setup lang="ts">
import { catalogService } from '~/services/catalog.service'
import {
  formatCurrency,
  getFinalPrice,
  getPrimaryImage,
  hasDiscount
} from '~/utils/formatters'
import { buildProductInquiryUrl } from '~/utils/whatsapp'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))

const { addItem } = useCart()
const quantity = ref(1)
const addedFeedback = ref(false)

const { data: store } = await useAsyncData('product-page-store', () =>
  catalogService.getStoreInfo()
)

const { data: product, pending } = await useAsyncData(
  () => `product-detail-${slug.value}`,
  () => catalogService.getProductBySlug(slug.value),
  { watch: [slug] }
)

const discounted = computed(() => (product.value ? hasDiscount(product.value) : false))
const finalPrice = computed(() => (product.value ? getFinalPrice(product.value) : 0))
const primaryImg = computed(() => (product.value ? getPrimaryImage(product.value.images) : undefined))

const inquiryUrl = computed(() => {
  if (!product.value || !store.value) return '#'
  const fullUrl = import.meta.client ? window.location.href : undefined
  return buildProductInquiryUrl(product.value, store.value, fullUrl)
})

function handleAdd() {
  if (!product.value) return
  addItem(product.value, quantity.value)
  addedFeedback.value = true
  setTimeout(() => {
    addedFeedback.value = false
  }, 1500)
}

useSeoMeta({
  title: () =>
    product.value
      ? `${product.value.name} | Ateliê da Música`
      : 'Instrumento | Ateliê da Música',
  description: () => product.value?.shortDescription || 'Detalhes do instrumento no Ateliê da Música.',
  ogImage: () => primaryImg.value?.url
})
</script>

<template>
  <UContainer class="py-10 sm:py-14">
    <div class="mb-6">
      <UButton
        to="/"
        variant="ghost"
        color="neutral"
        size="sm"
        icon="i-heroicons-arrow-left"
      >
        Voltar ao catálogo
      </UButton>
    </div>

    <div v-if="pending" class="grid gap-8 lg:grid-cols-2">
      <USkeleton class="aspect-[4/3] w-full rounded-xl" />
      <USkeleton class="h-96 w-full rounded-xl" />
    </div>

    <div v-else-if="product" class="space-y-12">
      <div class="grid gap-8 lg:grid-cols-12 items-start">
        <!-- Galeria -->
        <div class="lg:col-span-7">
          <ProductGallery :images="product.images" />
        </div>

        <!-- Informações e Compra -->
        <div class="lg:col-span-5 space-y-5">
          <div class="flex flex-wrap items-center gap-2">
            <UBadge color="primary" variant="subtle" class="font-bold uppercase">
              {{ product.brand }}
            </UBadge>
            <UBadge
              :color="product.condition === 'Seminovo' ? 'warning' : 'neutral'"
              variant="subtle"
            >
              {{ product.condition }}
            </UBadge>
            <UBadge
              :color="product.inStock ? 'success' : 'error'"
              variant="soft"
            >
              {{ product.inStock ? 'Disponível' : 'Indisponível' }}
            </UBadge>
          </div>

          <h1 class="text-2xl sm:text-3xl font-black text-stone-50 leading-snug">
            {{ product.name }}
          </h1>

          <p class="text-sm sm:text-base text-stone-300 leading-relaxed">
            {{ product.shortDescription }}
          </p>

          <!-- Bloco de Preço -->
          <div class="rounded-xl border border-stone-800 bg-stone-900/70 p-4">
            <template v-if="discounted">
              <div class="flex items-center gap-2.5">
                <span class="text-sm text-stone-500 line-through">
                  {{ formatCurrency(product.price) }}
                </span>
                <UBadge color="primary" variant="solid" size="xs" class="font-extrabold">
                  -{{ product.discountPercentage }}% OFF
                </UBadge>
              </div>
              <p class="mt-1 text-3xl font-black text-amber-400">
                {{ formatCurrency(finalPrice) }}
              </p>
            </template>
            <template v-else>
              <p class="text-3xl font-black text-stone-100">
                {{ formatCurrency(product.price) }}
              </p>
            </template>

            <p class="mt-2 text-xs text-stone-400">
              {{ store?.shippingNote }}
            </p>
          </div>

          <!-- Quantidade + Ações -->
          <div class="space-y-3 pt-1">
            <div class="flex items-center gap-3">
              <div class="flex items-center rounded-lg border border-stone-700 bg-stone-900">
                <button
                  type="button"
                  class="px-3 py-2 text-stone-300 hover:text-amber-400"
                  aria-label="Diminuir quantidade"
                  @click="quantity = Math.max(1, quantity - 1)"
                >
                  -
                </button>
                <span class="px-3 text-sm font-bold text-stone-100">{{ quantity }}</span>
                <button
                  type="button"
                  class="px-3 py-2 text-stone-300 hover:text-amber-400"
                  aria-label="Aumentar quantidade"
                  @click="quantity += 1"
                >
                  +
                </button>
              </div>

              <UButton
                :disabled="!product.inStock"
                :color="addedFeedback ? 'success' : 'primary'"
                size="lg"
                class="flex-1 justify-center font-bold"
                :icon="addedFeedback ? 'i-heroicons-check' : 'i-heroicons-shopping-bag'"
                @click="handleAdd"
              >
                {{ addedFeedback ? 'Adicionado ao carrinho' : 'Adicionar ao carrinho' }}
              </UButton>
            </div>

            <UButton
              :to="inquiryUrl"
              target="_blank"
              color="neutral"
              variant="outline"
              size="lg"
              block
              icon="i-heroicons-chat-bubble-left-right"
            >
              Tirar dúvida sobre este item no WhatsApp
            </UButton>
          </div>
        </div>
      </div>

      <!-- Descrição Completa e Especificações -->
      <div class="grid gap-8 lg:grid-cols-12">
        <div class="lg:col-span-6 space-y-3">
          <h2 class="text-lg font-bold uppercase tracking-wider text-stone-100">
            Sobre o Instrumento
          </h2>
          <p class="text-sm sm:text-base text-stone-300 leading-relaxed whitespace-pre-line">
            {{ product.description }}
          </p>
        </div>

        <div class="lg:col-span-6">
          <ProductSpecs
            :specs="product.specs"
            :setup-note="product.setupNote"
          />
        </div>
      </div>
    </div>

    <div v-else class="rounded-xl border border-stone-800 bg-stone-900/50 p-10 text-center space-y-4">
      <h1 class="text-xl font-bold text-stone-100">Instrumento não encontrado</h1>
      <p class="text-sm text-stone-400">O item pode ter sido vendido ou o link está incorreto.</p>
      <UButton to="/" color="primary">Voltar para a loja</UButton>
    </div>
  </UContainer>
</template>