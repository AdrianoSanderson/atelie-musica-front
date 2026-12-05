<script setup lang="ts">
import { catalogService } from '~/services/catalog.service'
import { buildWorkshopInquiryUrl } from '~/utils/whatsapp'

const { data: store } = await useAsyncData('home-store', () =>
  catalogService.getStoreInfo()
)
const { data: categories } = await useAsyncData('home-categories', () =>
  catalogService.getCategories()
)
const { data: featuredProducts } = await useAsyncData('home-featured', () =>
  catalogService.getFeaturedProducts()
)
const { data: allProducts } = await useAsyncData('home-all-products', () =>
  catalogService.getAllProducts()
)

const workshopUrl = computed(() => {
  if (!store.value) return '#'
  return buildWorkshopInquiryUrl(store.value)
})

function getCategoryPreview(slug: string) {
  if (!allProducts.value) return []
  return allProducts.value.filter(product => product.category === slug).slice(0, 4)
}
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden border-b border-stone-800 bg-gradient-to-b from-stone-900 via-stone-950 to-stone-950 py-14 sm:py-20">
      <UContainer class="relative z-10">
        <div class="max-w-2xl space-y-5">
          <UBadge color="primary" variant="subtle" size="md" class="font-bold tracking-wide uppercase">
            Guitar Shop & Oficina Especializada • Desde {{ store?.since || '2011' }}
          </UBadge>

          <h1 class="text-3xl sm:text-5xl font-black tracking-tight text-stone-50 leading-tight">
            Instrumentos selecionados e <span class="text-amber-400">regulados para o seu som</span>
          </h1>

          <p class="text-base sm:text-lg text-stone-300 leading-relaxed">
            Guitarras, baixos, violões aço e nylon e seminovos revisados em bancada. Confira os itens disponíveis e finalize seu atendimento direto pelo WhatsApp.
          </p>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <UButton
              to="#destaques"
              color="primary"
              size="lg"
              icon="i-heroicons-sparkles"
            >
              Ver Destaques
            </UButton>

            <UButton
              :to="workshopUrl"
              target="_blank"
              color="neutral"
              variant="outline"
              size="lg"
              icon="i-heroicons-wrench-screwdriver"
            >
              Serviços de Oficina
            </UButton>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Destaques & Ofertas -->
    <section id="destaques" class="py-12 sm:py-16 border-b border-stone-900">
      <UContainer>
        <div class="flex items-end justify-between gap-4 mb-8">
          <div>
            <span class="text-xs font-bold uppercase tracking-widest text-amber-400">
              Seleção da Loja
            </span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-stone-100 mt-1">
              Destaques e Condições Especiais
            </h2>
          </div>
        </div>

        <div v-if="featuredProducts?.length" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ProductCard
            v-for="product in featuredProducts"
            :key="product.id"
            :product="product"
          />
        </div>
      </UContainer>
    </section>

    <!-- Seções por Categoria -->
    <section class="py-12 sm:py-16 space-y-14">
      <UContainer v-for="category in categories" :key="category.slug">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <h2 class="text-xl sm:text-2xl font-extrabold text-stone-100">
              {{ category.label }}
            </h2>
            <p v-if="category.description" class="text-sm text-stone-400 mt-1">
              {{ category.description }}
            </p>
          </div>

          <UButton
            :to="`/categoria/${category.slug}`"
            variant="ghost"
            color="primary"
            trailing-icon="i-heroicons-arrow-right"
          >
            Ver categoria
          </UButton>
        </div>

        <div v-if="getCategoryPreview(category.slug).length" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ProductCard
            v-for="product in getCategoryPreview(category.slug)"
            :key="product.id"
            :product="product"
          />
        </div>

        <div v-else class="rounded-xl border border-dashed border-stone-800 bg-stone-900/40 p-8 text-center text-sm text-stone-400">
          Novos itens dessa categoria chegando em breve. Fale conosco no WhatsApp para encomendas ou consultas.
        </div>
      </UContainer>
    </section>
  </div>
</template>