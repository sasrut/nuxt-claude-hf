<template>
  <main class="relative min-h-screen font-body overflow-x-hidden pb-20">

    <!-- ── Tarot Header Brand ────────────────────────────── -->
    <header class="relative z-20 pt-10 pb-4 flex flex-col items-center gap-1">
      <p class="font-serif text-4xl text-rose-300 leading-none tracking-wide drop-shadow-sm"
         style="text-shadow: 0 2px 12px rgba(232,121,160,0.3)">
        Not So Cupid
      </p>
      <p class="font-serif text-[10px] tracking-[0.35em] uppercase text-purple-300 font-light">
        ✦ &nbsp; a love oracle &nbsp; ✦
      </p>
    </header>

    <!-- ── Step Indicator ───────────────────────────────── -->
    <div class="relative z-20 flex items-center justify-center gap-2 mb-2">
      <template v-for="n in 5" :key="n">
        <div
          class="transition-all duration-500 rounded-full"
          :class="step === n
            ? 'w-7 h-2.5 step-dot-active shadow-sm shadow-pink-300'
            : step > n
              ? 'w-2.5 h-2.5 step-dot-done'
              : 'w-2.5 h-2.5 step-dot-idle'"
        />
        <div v-if="n < 5" class="w-4 h-px bg-gradient-to-r from-pink-200 to-purple-200 opacity-60" />
      </template>
    </div>

    <!-- ── Step 1: Why Single ───────────────────────────── -->
    <transition name="slide-left">
      <div v-if="step === 1" key="step1" class="relative z-10 max-w-4xl mx-auto px-6 py-8">
        <SelectionStep
          mode="picker"
          :data="whysingle"
          title="Why are you single? 💅"
          subtitle="Pick all the reasons that resonate — no judgment here ✨"
          stepBadge="The First Card"
          :stepIcon="Sparkles"
          v-model="selected"
        >
          <div class="flex justify-center mt-8">
            <StepNav label="Reveal Next" :show-if="!!selected.length" @click="goToStep(2)" />
          </div>
        </SelectionStep>
      </div>
    </transition>

    <!-- ── Step 2: Want vs Need ─────────────────────────── -->
    <transition name="slide-right">
      <div v-if="step === 2" key="step2" class="relative z-10 min-h-screen px-4 py-8">
        <SelectionStep
          mode="sorter"
          :data="loveLangs"
          title="Drag to sort your truth ✨"
          subtitle="Drag bubbles from the middle into what you <em>want</em> vs what you <em>need</em>"
          stepBadge="The Second Card"
          :stepIcon="Briefcase"
          v-model:want-list="wantList"
          v-model:need-list="needList"
          zoneALabel="What you want"
          zoneAIcon="💭"
          zoneAPlaceholder="Drop dreams here"
          zoneBLabel="What you need"
          zoneBIcon="🌱"
          zoneBPlaceholder="Drop essentials here"
        >
          <div class="flex items-center justify-center gap-4 mt-8">
            <StepNav variant="back" label="Back" @click="goToStep(1)" />
            <StepNav label="Reveal Next" :show-if="!!wantList.length && !!needList.length" @click="goToStep(3)" />
          </div>
        </SelectionStep>
      </div>
    </transition>

    <!-- ── Step 3: Love Language ────────────────────────── -->
    <transition name="slide-right">
      <div v-if="step === 3" key="step3" class="relative z-10 max-w-4xl mx-auto px-6 py-8">
        <SelectionStep
          mode="picker"
          :data="loveLangs"
          title="What's your love language? 💗"
          subtitle="Pick everything that makes you feel truly loved ✨"
          stepBadge="The Third Card"
          :stepIcon="Heart"
          v-model="selectedLangs"
        >
          <div class="flex items-center justify-center gap-4 mt-8">
            <StepNav variant="back" label="Back" @click="goToStep(2)" />
            <StepNav label="Reveal Next" :show-if="!!selectedLangs.length" @click="goToStep(4)" />
          </div>
        </SelectionStep>
      </div>
    </transition>

    <!-- ── Step 4: Personalities ────────────────────────── -->
    <transition name="slide-right">
      <div v-if="step === 4" key="step4" class="relative z-10 max-w-4xl mx-auto px-6 py-8">
        <SelectionStep
          mode="sorter"
          :data="personalities"
          title="Pick Your Personalities ✨"
          subtitle="Select the traits that best describe you (positive &amp; negative)"
          stepBadge="The Fourth Card"
          :stepIcon="User"
          v-model="selectedPersonalities"
          v-model:like-list="likeList"
          v-model:hate-list="hateList"
          zoneALabel="What you like"
          zoneAIcon="💭"
          zoneAPlaceholder="Drop dreams here"
          zoneBLabel="What you don't like"
          zoneBIcon="🌱"
          zoneBPlaceholder="Drop essentials here"
        >
          <div class="flex justify-center gap-4 mt-8">
            <StepNav variant="back" label="Back" @click="goToStep(3)" />
            <StepNav label="Read my fate" :show-if="(!!wantList.length && !!needList.length) || (!!likeList.length && !!hateList.length)" @click="goToStep(5)" />
          </div>
        </SelectionStep>
      </div>
    </transition>

    <!-- ── Step 5: Choose your creation path ──────────── -->
    <transition name="slide-right">
      <div v-if="step === 5" key="step5" class="relative z-10 max-w-5xl mx-auto px-6 py-8">
        <CreatePersonal :personalities="selectedLangs" />
        <p class="mt-12 font-serif text-2xl leading-relaxed text-purple-900 text-center">
          aww that’s you, but now tell me your imaginary ideal type of guy ? 👀
        </p>
        <p class="text-sm font-light text-purple-300 leading-relaxed text-center" v-html="'generated with ✨ by github.com/sasrut'"></p>
        <CreateMan></CreateMan>
      </div>
    </transition>

    <!-- ── Tarot Footer ──────────────────────────────────── -->
    <footer class="relative z-10 pt-10 pb-4 flex flex-col items-center gap-1 opacity-40">
      <p class="font-serif text-[10px] tracking-[0.3em] uppercase text-purple-400">
        ✦ &nbsp; the stars know better &nbsp; ✦
      </p>
    </footer>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Sparkles, Heart, Briefcase, User } from 'lucide-vue-next'
import type { Bubble, DroppedBubble } from '~/types/bubbles'

import { whysingle }     from '~/data/whysingle'
import { loveLangs }     from '~/data/lovelanguage'
import { personalities } from '~/data/personalities'
import SelectionStep from '~/components/molecules/SelectionStep.vue'

const step               = ref<number>(1)
const selected           = ref<Bubble[]>([])
const wantList           = ref<DroppedBubble[]>([])
const needList           = ref<DroppedBubble[]>([])
const likeList           = ref<DroppedBubble[]>([])
const hateList           = ref<DroppedBubble[]>([])
const selectedLangs      = ref<Bubble[]>([])
const selectedPersonalities = ref<Bubble[]>([])
// const creationChoice     = ref<'man' | 'card' | null>(null)

// console.log(likeList.value)

const goToStep = (n: number) => { step.value = n }
// const onChoose = (type: 'man' | 'card') => {
//   creationChoice.value = type
//   goToStep(6)
// }
</script>

<style scoped>
/* Step transitions */
.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition: opacity 0.4s ease, transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: absolute;
  width: 100%;
}
.slide-left-enter-from  { opacity: 0; transform: translateX(-50px); }
.slide-left-leave-to    { opacity: 0; transform: translateX(-50px); }
.slide-right-enter-from { opacity: 0; transform: translateX(50px);  }
.slide-right-leave-to   { opacity: 0; transform: translateX(50px);  }
</style>
