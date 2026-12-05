<script setup lang="ts">
import { catalogService } from '~/services/catalog.service'

const { totalItems } = useCart()

const { data: categories } = await useAsyncData('header-categories', () =>
  catalogService.getCategories()
)
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-stone-800 bg-stone-950/95 backdrop-blur">
    <UContainer class="flex h-16 items-center justify-between gap-4">
      <NuxtLink to="/" class="flex items-center gap-3 group">
        <div class="flex h-10 w-10 items-center justify-center rounded-full border-2 border-amber-400 bg-black text-amber-400 font-black tracking-tighter text-sm shadow-sm group-hover:scale-105 transition-transform">
          AM
        </div>
        <div class="leading-tight">
          <span class="block text-sm sm:text-base font-extrabold tracking-wide text-amber-400 uppercase">
            Ateliê da Música
          </span>
        </div>
      </NuxtLink>

      <nav class="hidden md:flex items-center gap-1">
        <UButton
          to="/"
          variant="ghost"
          color="neutral"
          size="sm"
          class="text-stone-300 hover:text-amber-400"
        >
          Início
        </UButton>
        <UButton
          v-for="cat in categories"
          :key="cat.slug"
          :to="`/categoria/${cat.slug}`"
          variant="ghost"
          color="neutral"
          size="sm"
          class="text-stone-300 hover:text-amber-400"
        >
          {{ cat.label }}
        </UButton>
      </nav>

      <div class="flex items-center gap-2">
        <UButton
          to="/carrinho"
          color="primary"
          variant="soft"
          icon="i-heroicons-shopping-bag"
          aria-label="Abrir carrinho"
        >
          <span class="hidden sm:inline">Carrinho</span>
          <ClientOnly>
            <UBadge
              v-if="totalItems > 0"
              color="primary"
              variant="solid"
              size="xs"
              class="ml-1 font-bold"
            >
              {{ totalItems }}
            </UBadge>
          </ClientOnly>
        </UButton>
      </div>
    </UContainer>

    <!-- Navegação horizontal compacta no mobile -->
    <div class="flex md:hidden items-center gap-1 overflow-x-auto border-t border-stone-900 px-4 py-2 no-scrollbar">
      <UButton
        to="/"
        variant="ghost"
        color="neutral"
        size="xs"
        class="shrink-0 text-stone-300"
      >
        Início
      </UButton>
      <UButton
        v-for="cat in categories"
        :key="cat.slug"
        :to="`/categoria/${cat.slug}`"
        variant="ghost"
        color="neutral"
        size="xs"
        class="shrink-0 text-stone-300"
      >
        {{ cat.label }}
      </UButton>
    </div>
  </header>
</template>