<template>
  <button
    :class="[
      'inline-flex items-center gap-2 rounded-lg px-4 py-2 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2',
      variants[variant],
    ]"
    v-bind="$attrs"
  >
    <component v-if="icon" :is="icon" :size="16" />
    <slot />
  </button>
</template>

<script setup lang="ts">
import type { Component } from 'vue'

withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost'
    icon?: Component
  }>(),
  { variant: 'primary' }
)

const variants = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-700',
  secondary: 'bg-gray-100 text-gray-800 hover:bg-gray-200',
  ghost: 'text-gray-600 hover:bg-gray-100',
}
</script>
