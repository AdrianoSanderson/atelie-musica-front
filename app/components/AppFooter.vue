<script setup lang="ts">
import { catalogService } from '~/services/catalog.service'
import { buildWorkshopInquiryUrl } from '~/utils/whatsapp'

const { data: store } = await useAsyncData('footer-store', () =>
  catalogService.getStoreInfo()
)

const { data: categories } = await useAsyncData('footer-categories', () =>
  catalogService.getCategories()
)

const workshopUrl = computed(() => {
  if (!store.value) return '#'
  return buildWorkshopInquiryUrl(store.value)
})
</script>

<template>
  <footer class="border-t border-stone-800 bg-stone-950 text-stone-400">
    <UContainer class="py-12">
      <div class="grid gap-8 md:grid-cols-3">
        <div>
          <p class="text-base font-extrabold uppercase tracking-wide text-amber-400">
            {{ store?.name || 'Ateliê da Música' }}
          </p>
          <p class="mt-1 text-xs uppercase tracking-widest text-stone-500">
            {{ store?.tagline }} • Desde {{ store?.since || '2011' }}
          </p>
          <p class="mt-4 text-sm leading-relaxed text-stone-400">
            Compra, venda e oficina especializada em guitarras, baixos e violões. Instrumentos regulados e prontos para tocar.
          </p>
        </div>

        <div>
          <p class="text-sm font-semibold uppercase tracking-wider text-stone-200">
            Categorias
          </p>
          <ul class="mt-3 space-y-2 text-sm">
            <li v-for="cat in categories" :key="cat.slug">
              <NuxtLink
                :to="`/categoria/${cat.slug}`"
                class="hover:text-amber-400 transition-colors"
              >
                {{ cat.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div>
          <p class="text-sm font-semibold uppercase tracking-wider text-stone-200">
            Oficina & Atendimento
          </p>
          <p class="mt-3 text-sm text-stone-400">
            Precisa de regulagem, blindagem ou reparo de luthieria? Fale diretamente com nossa bancada.
          </p>
          <div class="mt-4 flex flex-wrap gap-2">
            <UButton
              :to="workshopUrl"
              target="_blank"
              color="primary"
              variant="outline"
              size="sm"
              icon="i-heroicons-wrench-screwdriver"
            >
              Orçamento Oficina
            </UButton>
          </div>
        </div>
      </div>

      <div class="mt-10 border-t border-stone-900 pt-6 flex items-center justify-center sm:flex items-center justify-center text-xs text-stone-500">
        <span>© {{ new Date().getFullYear() }} Ateliê da Música. Todos os direitos reservados.</span>
      </div>
    </UContainer>
  </footer>
</template>