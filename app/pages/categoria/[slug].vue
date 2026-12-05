<script setup lang="ts">
import { catalogService } from '~/services/catalog.service'
import { hasDiscount } from '~/utils/formatters'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))

const searchQuery = ref('')
const selectedBrand = ref('TODAS')
const selectedCondition = ref<'TODAS' | 'Novo' | 'Seminovo'>('TODAS')
const onlyDiscounted = ref(false)

const { data: categories } = await useAsyncData('category-page-categories', () =>
  catalogService.getCategories()
)

const { data: products, pending } = await useAsyncData(
  () => `category-products-${slug.value}`,
  () => catalogService.getProductsByCategory(slug.value),
  { watch: [slug] }
)

const currentCategory = computed(() =>
  categories.value?.find(cat => cat.slug === slug.value)
)

const availableBrands = computed(() => {
  if (!products.value) return []
  const brands = new Set(products.value.map(p => p.brand))
  return Array.from(brands).sort()
})

const filteredProducts = computed(() => {
  if (!products.value) return []

  return products.value.filter((product) => {
    if (selectedCondition.value !== 'TODAS' && product.condition !== selectedCondition.value) {
      return false
    }

    if (selectedBrand.value !== 'TODAS' && product.brand !== selectedBrand.value) {
      return false
    }

    if (onlyDiscounted.value && !hasDiscount(product)) {
      return false
    }

    if (searchQuery.value.trim()) {
      const q = searchQuery.value.toLowerCase().trim()
      const matchName = product.name.toLowerCase().includes(q)
      const matchBrand = product.brand.toLowerCase().includes(q)
      const matchDesc = product.shortDescription.toLowerCase().includes(q)
      if (!matchName && !matchBrand && !matchDesc) {
        return false
      }
    }

    return true
  })
})

function resetFilters() {
  searchQuery.value = ''
  selectedBrand.value = 'TODAS'
  selectedCondition.value = 'TODAS'
  onlyDiscounted.value = false
}

useSeoMeta({
  title: () => `${currentCategory.value?.label || 'Categoria'} | Ateliê da Música`,
  description: () => currentCategory.value?.description || 'Confira os instrumentos disponíveis no Ateliê da Música.'
})
</script>

<template>
  <UContainer class="py-10 sm:py-14">
    <div class="mb-8">
      <div class="flex items-center gap-2 text-xs text-stone-400 mb-3">
        <NuxtLink to="/" class="hover:text-amber-400">Início</NuxtLink>
        <span>/</span>
        <span class="text-amber-400 font-medium">
          {{ currentCategory?.label || slug }}
        </span>
      </div>

      <h1 class="text-2xl sm:text-4xl font-black text-stone-100">
        {{ currentCategory?.label || 'Categoria' }}
      </h1>
      <p v-if="currentCategory?.description" class="mt-2 text-sm sm:text-base text-stone-400">
        {{ currentCategory.description }}
      </p>
    </div>

    <!-- Barra de Filtros -->
    <div class="mb-8 rounded-xl border border-stone-800 bg-stone-900/60 p-4">
      <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <UInput
          v-model="searchQuery"
          icon="i-heroicons-magnifying-glass"
          placeholder="Buscar modelo ou palavra-chave..."
          class="w-full"
        />

        <select
          v-model="selectedBrand"
          aria-label="Filtrar por marca"
          class="rounded-md border border-stone-700 bg-stone-950 px-3 py-2 text-sm text-stone-100 focus:border-amber-400 focus:outline-none"
        >
          <option value="TODAS">Todas as marcas</option>
          <option v-for="brand in availableBrands" :key="brand" :value="brand">
            {{ brand }}
          </option>
        </select>

        <select
          v-model="selectedCondition"
          aria-label="Filtrar por condição"
          class="rounded-md border border-stone-700 bg-stone-950 px-3 py-2 text-sm text-stone-100 focus:border-amber-400 focus:outline-none"
        >
          <option value="TODAS">Novos e Seminovos</option>
          <option value="Novo">Apenas Novos</option>
          <option value="Seminovo">Apenas Seminovos</option>
        </select>

        <div class="flex items-center justify-between gap-2 px-1">
          <label class="flex items-center gap-2 text-sm text-stone-300 cursor-pointer select-none">
            <input
              v-model="onlyDiscounted"
              type="checkbox"
              class="rounded border-stone-600 bg-stone-900 text-amber-400 focus:ring-amber-400"
            >
            <span>Só com desconto</span>
          </label>

          <UButton
            variant="ghost"
            color="neutral"
            size="xs"
            @click="resetFilters"
          >
            Limpar
          </UButton>
        </div>
      </div>
    </div>

    <!-- Resultados -->
    <div v-if="pending" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <USkeleton v-for="n in 4" :key="n" class="h-80 w-full rounded-xl" />
    </div>

    <template v-else>
      <div class="mb-4 text-xs font-medium text-stone-400">
        {{ filteredProducts.length }} {{ filteredProducts.length === 1 ? 'item encontrado' : 'itens encontrados' }}
      </div>

      <div v-if="filteredProducts.length" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
        />
      </div>

      <div v-else class="rounded-xl border border-stone-800 bg-stone-900/50 p-10 text-center space-y-4">
        <p class="text-base font-semibold text-stone-200">
          Nenhum instrumento encontrado com esses filtros.
        </p>
        <p class="text-sm text-stone-400">
          Tente limpar os filtros ou buscar por outro termo.
        </p>
        <UButton color="primary" variant="soft" @click="resetFilters">
          Limpar filtros
        </UButton>
      </div>
    </template>
  </UContainer>
</template>