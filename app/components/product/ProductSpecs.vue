<script setup lang="ts">
defineProps<{
  specs: Record<string, string>
  setupNote?: string
}>()
</script>

<template>
  <div class="rounded-xl border border-stone-800 bg-stone-900/60 p-5 space-y-4">
    <div class="flex items-center justify-between">
      <h2 class="text-base font-bold uppercase tracking-wider text-stone-100">
        Especificações Técnicas
      </h2>
    </div>

    <div
      v-if="setupNote"
      class="flex items-start gap-2.5 rounded-lg border border-amber-400/30 bg-amber-400/10 p-3 text-xs text-amber-200"
    >
      <UIcon name="i-heroicons-wrench-screwdriver" class="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
      <span>{{ setupNote }}</span>
    </div>

    <dl class="divide-y divide-stone-800/80 text-sm">
      <div
        v-for="(value, label) in specs"
        :key="label"
        class="flex flex-col sm:flex-row sm:justify-between py-2.5 gap-1"
      >
        <dt class="font-medium text-stone-400">
          {{ label }}
        </dt>
        <dd class="font-semibold text-stone-100 sm:text-right">
          {{ value }}
        </dd>
      </div>
    </dl>
  </div>
</template>