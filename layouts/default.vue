<template>
  <div class="min-h-screen watercolor-bg">
    <!-- Floating watercolor orbs -->
    <div class="orb orb-1" />
    <div class="orb orb-2" />
    <div class="orb orb-3" />
    <div class="orb orb-4" />

    <!-- Twinkling stars scattered around -->
    <ClientOnly>
      <span
        v-for="star in stars"
        :key="star.id"
        class="star select-none"
        :style="star.style"
      >{{ star.char }}</span>
    </ClientOnly>

    <!-- Tarot decorative top border -->
    <div class="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-pink-300 via-purple-300 to-transparent opacity-60 z-10" />

    <!-- Content -->
    <div class="relative z-10">
      <slot />
    </div>

    <!-- Tarot decorative bottom border -->
    <div class="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-blue-300 via-purple-300 to-transparent opacity-60 z-10" />
  </div>
</template>

<script setup lang="ts">
const starChars = ['✦', '✧', '⋆', '✶', '✸', '✺', '✹', '✵', '✴', '❋', '✿', '❀']
const stars = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  char: starChars[i % starChars.length],
  style: {
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    '--dur': `${2.5 + Math.random() * 6}s`,
    '--delay': `${Math.random() * 4}s`,
    fontSize: `${10 + Math.random() * 16}px`,
    color: ['#f4a8c7', '#b8c8ee', '#d4b8ee', '#e879a0', '#8faee0'][i % 5],
  } as Record<string, string>,
}))
</script>
