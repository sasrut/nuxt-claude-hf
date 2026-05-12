<template>
  <!-- Next button with shimmer gradient -->
  <transition v-if="variant === 'next' && showIf !== undefined" name="fade">
    <button
      v-if="showIf"
      @click="emit('click')"
      class="btn-shimmer group flex items-center gap-2.5 px-9 py-3.5 shadow-lg shadow-pink-200/40"
    >
      <Sparkles :size="14" class="opacity-80 group-hover:rotate-12 transition-transform" />
      {{ label }}
      <ArrowRight :size="15" class="group-hover:translate-x-1 transition-transform" />
    </button>
  </transition>

  <button
    v-else-if="variant === 'next'"
    @click="emit('click')"
    class="btn-shimmer group flex items-center gap-2.5 px-9 py-3.5 shadow-lg shadow-pink-200/40"
  >
    <Sparkles :size="14" class="opacity-80 group-hover:rotate-12 transition-transform" />
    {{ label }}
    <ArrowRight :size="15" class="group-hover:translate-x-1 transition-transform" />
  </button>

  <!-- Back button (ghost) -->
  <button
    v-else-if="variant === 'back'"
    @click="emit('click')"
    class="flex items-center gap-1.5 text-purple-300 hover:text-rose-400 text-sm font-body font-medium
           transition-colors group px-3 py-2 rounded-full hover:bg-white/40"
  >
    <ArrowLeft :size="14" class="group-hover:-translate-x-0.5 transition-transform" />
    {{ label }}
  </button>
</template>

<script setup lang="ts">
import { ArrowRight, ArrowLeft, Sparkles } from 'lucide-vue-next'

withDefaults(defineProps<{
  variant?: 'next' | 'back'
  label?: string
  showIf?: boolean
}>(), {
  variant: 'next',
  label: undefined,
})

const emit = defineEmits<{ click: [] }>()
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.35s ease, transform 0.35s ease; }
.fade-enter-from, .fade-leave-to       { opacity: 0; transform: translateY(10px); }
</style>
