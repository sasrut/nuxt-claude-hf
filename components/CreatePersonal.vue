<script setup lang="ts">
import type { Bubble } from '~/types/bubbles'

const props = defineProps<{
  personalities: Bubble[]
}>()

const description = computed(() => {
  const labels = props.personalities.map(i => i.label)
  const textPrint = "You carry warmth like a lantern through fog. Your kindness is not weakness but a chosen grace, offered freely to those who wander close. The way you embrace " + labels.join(', ') + " speaks volumes about the depth of your character. There is a rare magic in the way you show up, you are the kind of soul the stars write poems about."
  return textPrint
})
</script>

<template>
  <div class="relative rounded-2xl border border-pink-100 bg-gradient-to-br from-pink-50 via-purple-50 to-sky-50 p-6 shadow-sm">

    <!-- decorative corners -->
    <span class="absolute left-3 top-3 text-lg opacity-40">✦</span>
    <span class="absolute right-3 top-3 text-lg opacity-40">✦</span>
    <span class="absolute bottom-3 left-3 text-lg opacity-40">✦</span>
    <span class="absolute bottom-3 right-3 text-lg opacity-40">✦</span>

    <!-- label -->
    <p class="mb-3 text-center font-serif text-xs tracking-widest text-purple-400 uppercase">
      ✧ personality reading ✧
    </p>

    <!-- paragraph -->
    <p class="py-4 px-6 font-serif text-lg leading-relaxed text-purple-900/80 text-center line-clamp-[8]">
      {{ description }}
    </p>

  </div>
</template>