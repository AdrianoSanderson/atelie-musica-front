<script setup lang="ts">
import type { ProductImage } from '~/types/catalog'
import { getPrimaryImage, getSortedImages } from '~/utils/formatters'

const props = defineProps<{
  images: ProductImage[]
}>()

const sortedImages = computed(() => getSortedImages(props.images))
const selectedImage = ref<ProductImage>(getPrimaryImage(props.images))

watch(
  () => props.images,
  (newImages) => {
    selectedImage.value = getPrimaryImage(newImages)
  }
)
</script>

<template>
  <div class="space-y-3">
    <div class="aspect-[4/3] w-full overflow-hidden rounded-xl border border-stone-800 bg-stone-900">
      <img
        :src="selectedImage.url"
        :alt="selectedImage.alt"
        class="h-full w-full object-cover"
      >
    </div>

    <div v-if="sortedImages.length > 1" class="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
      <button
        v-for="img in sortedImages"
        :key="img.id"
        type="button"
        class="aspect-[4/3] overflow-hidden rounded-lg border-2 transition-all bg-stone-900"
        :class="
          selectedImage.id === img.id
            ? 'border-amber-400 ring-2 ring-amber-400/30'
            : 'border-stone-800 opacity-70 hover:opacity-100'
        "
        @click="selectedImage = img"
      >
        <img
          :src="img.url"
          :alt="img.alt"
          class="h-full w-full object-cover"
        >
      </button>
    </div>
  </div>
</template>