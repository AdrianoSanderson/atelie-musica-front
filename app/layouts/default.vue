<template>
  <div class="min-h-screen flex flex-col bg-stone-950 text-stone-100 antialiased">
    <AppHeader />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>