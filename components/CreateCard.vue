<template>
  <div class="w-full flex flex-col items-center gap-10">

    <!-- ── Section Header ──────────────────────────────────── -->
    <div class="text-center space-y-3">
      <div class="inline-flex items-center gap-2 px-5 py-1.5 rounded-full text-[10px] font-bold tracking-[0.25em] uppercase
                  bg-gradient-to-r from-pink-100/80 to-purple-100/80
                  border border-pink-200/60 text-purple-400 shadow-sm backdrop-blur-md">
        <Wand2 :size="11" class="opacity-70" />
        The Fifth Card
      </div>
      <h1 class="font-serif text-4xl md:text-5xl font-semibold leading-tight"
          style="color: #7a3f6e; text-shadow: 0 2px 20px rgba(200,100,200,0.15);">
        What will you create? ✨
      </h1>
      <p class="text-sm font-light text-purple-300 max-w-xs mx-auto leading-relaxed">
        Choose your path. conjure your ideal match, or craft a card that tells your story.
      </p>
    </div>

    <!-- ── Two Tarot Cards ─────────────────────────────────── -->
    <div class="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 px-4">

      <!-- LEFT: Create Your Man -->
      <button
        class="tarot-menu-card group relative flex flex-col items-center justify-between
               rounded-[2.5rem] overflow-hidden cursor-pointer text-left
               transition-all duration-500 ease-out
               hover:-translate-y-3 hover:shadow-[0_30px_60px_rgba(232,121,160,0.3)]
               active:scale-[0.98]"
        style="min-height: 520px; 
            background: linear-gradient(160deg, rgba(255,255,255,0.75) 0%, rgba(249,213,229,0.55) 60%, rgba(212,184,238,0.4) 100%);
            border: 1.5px solid rgba(244,168,199,0.5);
            box-shadow: 0 12px 40px rgba(232,121,160,0.1), 0 1px 0 rgba(255,255,255,0.9) inset;"
        @click="$emit('choose', 'man')"
      >
        <!-- Top ornament -->
        <div class="w-full px-8 pt-8 flex flex-col items-center gap-2">
          <TarotOrnament color="rose" />
        </div>

        <!-- Card art symbol -->
        <div class="flex-1 flex flex-col items-center justify-center gap-6 px-8 py-6">
          <div class="relative">
            <!-- Glow ring -->
            <div class="absolute inset-0 rounded-full blur-2xl opacity-40 scale-110
                        bg-gradient-to-br from-rose-200 to-pink-300 group-hover:opacity-70 transition-opacity duration-500" />
            <div class="relative text-[88px] leading-none select-none
                        drop-shadow-[0_4px_16px_rgba(232,121,160,0.5)]
                        group-hover:scale-105 transition-transform duration-500">
              🌹
            </div>
          </div>

          <div class="text-center space-y-2">
            <div class="font-serif text-3xl md:text-4xl font-semibold text-rose-500 tracking-tight leading-tight"
                 style="text-shadow: 0 2px 12px rgba(232,121,160,0.2);">
              Your Man
            </div>
            <div class="w-10 h-px mx-auto bg-gradient-to-r from-transparent via-rose-300 to-transparent" />
            <p class="text-xs font-light text-rose-400/80 leading-relaxed max-w-[200px] mx-auto">
              Conjure your ideal partner. Describe the traits, energy &amp; soul of your dream person.
            </p>
          </div>
        </div>

        <!-- Tags preview -->
        <div class="flex flex-wrap justify-center gap-1.5 px-8 pb-3">
          <span v-for="tag in leftTags" :key="tag"
                class="text-[10px] px-2.5 py-1 rounded-full font-semibold
                       bg-rose-100/70 text-rose-500 border border-rose-200/60 backdrop-blur-sm">
            {{ tag }}
          </span>
        </div>

        <!-- Bottom ornament + CTA -->
        <div class="w-full px-8 pb-8 flex flex-col items-center gap-4">
          <TarotOrnament color="rose" flip />
          <div class="flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase
                      text-white bg-gradient-to-r from-rose-400 to-pink-400
                      px-6 py-2.5 rounded-full shadow-md shadow-rose-200/50
                      group-hover:shadow-rose-300/60 group-hover:scale-105 transition-all duration-300">
            <Sparkles :size="12" />
            Begin Conjuring
          </div>
        </div>

        <!-- Shimmer overlay on hover -->
        <div class="absolute inset-0 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
             style="background: linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 50%, rgba(255,255,255,0.06) 100%);" />
      </button>

      <!-- RIGHT: Create Your Card -->
      <button
        class="tarot-menu-card group relative flex flex-col items-center justify-between
               rounded-[2.5rem] overflow-hidden cursor-pointer text-left
               transition-all duration-500 ease-out
               hover:-translate-y-3 hover:shadow-[0_30px_60px_rgba(143,174,224,0.3)]
               active:scale-[0.98]"
        style="min-height: 520px; background: linear-gradient(160deg, rgba(255,255,255,0.75) 0%, rgba(184,200,238,0.5) 60%, rgba(195,160,224,0.38) 100%);
               backdrop-filter: blur(20px); border: 1.5px solid rgba(143,174,224,0.5);
               box-shadow: 0 12px 40px rgba(143,174,224,0.1), 0 1px 0 rgba(255,255,255,0.9) inset;"
        @click="$emit('choose', 'card')"
      >
        <!-- Top ornament -->
        <div class="w-full px-8 pt-8 flex flex-col items-center gap-2">
          <TarotOrnament color="blue" />
        </div>

        <!-- Card art symbol -->
        <div class="flex-1 flex flex-col items-center justify-center gap-6 px-8 py-6">
          <div class="relative">
            <!-- Glow ring -->
            <div class="absolute inset-0 rounded-full blur-2xl opacity-40 scale-110
                        bg-gradient-to-br from-blue-200 to-purple-300 group-hover:opacity-70 transition-opacity duration-500" />
            <div class="relative text-[88px] leading-none select-none
                        drop-shadow-[0_4px_16px_rgba(143,174,224,0.5)]
                        group-hover:scale-105 transition-transform duration-500">
              🔮
            </div>
          </div>

          <div class="text-center space-y-2">
            <div class="font-serif text-3xl md:text-4xl font-semibold text-indigo-400 tracking-tight leading-tight"
                 style="text-shadow: 0 2px 12px rgba(143,174,224,0.25);">
              Your Card
            </div>
            <div class="w-10 h-px mx-auto bg-gradient-to-r from-transparent via-blue-300 to-transparent" />
            <p class="text-xs font-light text-indigo-400/80 leading-relaxed max-w-[200px] mx-auto">
              Craft a tarot card that mirrors your essence — your story, your energy, your truth.
            </p>
          </div>
        </div>

        <!-- Tags preview -->
        <div class="flex flex-wrap justify-center gap-1.5 px-8 pb-3">
          <span v-for="tag in rightTags" :key="tag"
                class="text-[10px] px-2.5 py-1 rounded-full font-semibold
                       bg-blue-100/70 text-blue-500 border border-blue-200/60 backdrop-blur-sm">
            {{ tag }}
          </span>
        </div>

        <!-- Bottom ornament + CTA -->
        <div class="w-full px-8 pb-8 flex flex-col items-center gap-4">
          <TarotOrnament color="blue" flip />
          <div class="flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase
                      text-white bg-gradient-to-r from-indigo-400 to-blue-400
                      px-6 py-2.5 rounded-full shadow-md shadow-blue-200/50
                      group-hover:shadow-blue-300/60 group-hover:scale-105 transition-all duration-300">
            <Sparkles :size="12" />
            Reveal My Card
          </div>
        </div>

        <!-- Shimmer overlay on hover -->
        <div class="absolute inset-0 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
             style="background: linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 50%, rgba(255,255,255,0.06) 100%);" />
      </button>

    </div>

    <!-- Slot (navigation) -->
    <slot />
  </div>
</template>

<script setup lang="ts">
import { Sparkles, Wand2 } from 'lucide-vue-next'

defineEmits<{ choose: [type: 'man' | 'card'] }>()

const leftTags  = ['✦ Personality', '✦ Love style', '✦ Energy', '✦ Vibe']
const rightTags = ['✦ Your story', '✦ Your archetype', '✦ Your aura', '✦ Your truth']
</script>

<!-- ── Inline sub-component: TarotOrnament ─────────────────── -->
<script lang="ts">
import { defineComponent, h } from 'vue'

export const TarotOrnament = defineComponent({
  props: {
    color: { type: String, default: 'rose' },
    flip:  { type: Boolean, default: false },
  },
  setup(props) {
    const colors: Record<string, string> = {
      rose: 'rgba(244,168,199,0.7)',
      blue: 'rgba(143,174,224,0.7)',
    }
    const c = colors[props.color] ?? colors.rose
    return () => h('div', {
      class: `flex items-center gap-2 w-full ${props.flip ? 'scale-y-[-1]' : ''}`,
    }, [
      h('div', { class: 'flex-1 h-px', style: `background: linear-gradient(to right, transparent, ${c})` }),
      h('span', { style: `color:${c}; font-size:14px; line-height:1;` }, '✦'),
      h('span', { style: `color:${c}; font-size:10px; line-height:1; opacity:0.6;` }, '◆'),
      h('span', { style: `color:${c}; font-size:14px; line-height:1;` }, '✦'),
      h('div', { class: 'flex-1 h-px', style: `background: linear-gradient(to left, transparent, ${c})` }),
    ])
  },
})
</script>

<style scoped>
.tarot-menu-card {
  /* extra "card paper" texture via repeating diagonal lines */
  background-image: url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 40L40 0' stroke='rgba(200,160,220,0.06)' stroke-width='1'/%3E%3C/svg%3E");
}
</style>