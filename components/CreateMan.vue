<template>
  <div class="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
    <!-- LEFT: Canvas - Selected Items -->
    <div
      class="rounded-[2.5rem] border-2 border-dashed border-rose-200/70 bg-white/35 backdrop-blur-sm min-h-[550px] flex flex-col items-center p-6 transition-all duration-300"
      :class="selectedPrompt.length === 0 ? 'justify-center hover:bg-white/50' : 'justify-start'"
    >
      <transition name="fade" mode="out-in">
        <div v-if="selectedPrompt.length === 0" key="empty" class="text-center">
          <div class="text-5xl opacity-50 mb-4 drop-shadow-md">✨</div>
          <h2 class="font-serif text-lg text-rose-400 font-bold tracking-widest uppercase mb-2">Your Dream Man</h2>
          <p class="text-xs text-rose-300 font-medium text-center max-w-[200px] leading-relaxed mx-auto">
            Click the traits on the right to conjure your ideal partner into existence
          </p>
        </div>

        <div v-else key="content" class="w-full h-full flex flex-col gap-4">
          <div class="flex items-center justify-between border-b border-rose-100/60 pb-2">
            <h2 class="font-serif text-lg text-rose-500 font-bold tracking-widest uppercase flex items-center gap-2">
              <Sparkles :size="16" class="opacity-60" /> Your Dream Man
            </h2>
            <button @click="selectedPrompt = []" class="text-[10px] uppercase font-bold text-pink-400 hover:text-rose-500 transition-colors flex items-center gap-1 bg-white/50 px-2 py-1 rounded-full">
              <X :size="10" /> Clear all
            </button>
          </div>
          <div class="flex flex-wrap content-start gap-2.5 overflow-y-auto pr-1 pb-4 custom-scrollbar">
            <transition-group name="list">
              <span
                v-for="item in selectedPrompt"
                :key="item.id"
                class="inline-flex items-center gap-2 text-xs font-bold px-3.5 py-2 rounded-full cursor-pointer hover:shadow-md transition-all duration-200 hover:scale-105 border-[1.5px]"
                :class="item.activeClass"
                @click="toggleSelection(item)"
              >
                <span class="text-base">{{ item.emoji }}</span>
                <span>{{ item.label }}</span>
                <button class="opacity-50 hover:opacity-100 transition-opacity ml-1 bg-white/40 rounded-full p-0.5">
                  <X :size="10" />
                </button>
              </span>
            </transition-group>
          </div>
        </div>
      </transition>
    </div>

    <!-- RIGHT: Source List with Tabs -->
    <div class="rounded-[2.5rem] glass-strong p-6 h-[680px] overflow-y-auto custom-scrollbar flex flex-col gap-5 shadow-dreamy">
      <!-- Header -->
      <div class="flex items-center justify-between pb-2 border-b border-rose-100/60">
        <h3 class="font-serif text-2xl text-rose-500 font-bold tracking-tight">
          About Men
        </h3>
        <span class="text-[10px] uppercase tracking-widest text-purple-400 font-bold bg-white/60 px-3 py-1.5 rounded-full shadow-sm">
          Source
        </span>
      </div>

      <!-- Category Tabs -->
      <div class="flex items-center gap-2 p-1.5 bg-white/40 rounded-full border border-white/50 shadow-inner">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          class="flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300"
          :class="activeTab === tab.id
            ? 'bg-gradient-to-r from-rose-300 to-pink-300 text-white shadow-md'
            : 'text-purple-400 hover:bg-white/60'"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- Scrollable List Container -->
      <div class="flex-1 flex flex-col gap-2.5 overflow-y-auto pr-1 custom-scrollbar">
        <transition-group name="list">
          <div
            v-for="item in currentData"
            :key="item.id"
            @click="toggleSelection(item)"
            class="group relative flex items-center gap-3 px-4 py-3 rounded-2xl cursor-pointer transition-all duration-300 border-[1.5px] border-transparent hover:shadow-md"
            :class="[isSelected(item) ? `${item.activeClass} scale-[1.02] shadow-sm` : 'bg-white/40 hover:bg-white/60 hover:scale-[1.02]']"
          >
            <div class="w-10 h-10 rounded-full bg-white/50 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
              <span class="text-xl leading-none drop-shadow-sm">{{ item.emoji }}</span>
            </div>
            <div class="flex flex-col flex-1">
              <span class="font-bold text-sm tracking-wide" :class="isSelected(item) ? item.textClass : 'text-ink-soft'">{{ item.label }}</span>
            </div>
            <span
              v-if="isSelected(item)"
              class="absolute -top-1.5 left-1.5 w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-sm border-2"
              :class="item.checkBorder"
            >
              <Check :size="12" :class="item.checkColor" stroke-width="3" />
            </span>
          </div>
        </transition-group>
      </div>
    </div>

    <div class="flex flex-col items-center gap-4 mt-8">
      <button 
        v-if="selectedPrompt.length > 0"
        @click="sendPromptToGenerator()" 
        class="group relative bg-gradient-to-r from-rose-400 to-pink-400 text-white px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-rose-200/50 hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
        :disabled="isGenerating"
      >
        <span v-if="!isGenerating" class="flex items-center gap-2">
          <Sparkles class="animate-pulse" /> Show My Man
        </span>
      </button>

      <p v-if="isGenerating" class="text-[10px] text-rose-400 font-bold uppercase tracking-widest animate-pulse">
        This might take 10-20 seconds. Please wait for the magic...
      </p>
    </div>
    <!-- Image Result Modal -->

    <transition name="modal">
      <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 py-10">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-rose-900/40 backdrop-blur-md" @click="showModal = false"></div>
        
        <!-- Modal Content -->
        <div class="relative bg-white/90 backdrop-blur-xl rounded-[3rem] shadow-2xl max-w-lg w-full overflow-hidden border border-white/50 animate-float-slow">
          <!-- Close Button -->
          <button 
            @click="showModal = false"
            class="absolute top-6 right-6 z-10 p-2 bg-white/50 hover:bg-white rounded-full transition-colors shadow-sm"
          >
            <X :size="20" class="text-rose-400" />
          </button>

          <GenerateImage :initial-prompt="sendPrompt" ref="generateImageRef"/>
        </div>
      </div>
    </transition>

    <!-- Error Toast -->
    <transition name="fade">
      <div v-if="showError" class="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl border border-rose-100 flex items-center gap-3">
        <div class="w-8 h-8 bg-rose-100 rounded-full flex items-center justify-center text-rose-500">
          <X :size="16" />
        </div>
        <div class="flex flex-col">
          <span class="text-xs font-bold text-rose-500 uppercase tracking-wider">Generation Failed</span>
          <span class="text-sm text-gray-600">{{ errorMessage }}</span>
        </div>
        <button @click="showError = false" class="ml-4 text-gray-400 hover:text-gray-600">
          <X :size="14" />
        </button>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Sparkles, X, Check, Loader2 } from 'lucide-vue-next'
import type { Bubble } from '~/types/bubbles'
import { aboutmenPhysic, aboutmenVisual, aboutmenVibes } from '~/data/aboutmen'


const tabs = [
  { id: 'physic', label: 'Physic' },
  { id: 'visual', label: 'Visual' },
  { id: 'vibes',  label: 'Vibes' }
]

const activeTab = ref('physic')

const currentData = computed(() => {
  if (activeTab.value === 'physic') return aboutmenPhysic
  if (activeTab.value === 'visual') return aboutmenVisual
  return aboutmenVibes
})

const selectedPrompt = ref<Bubble[]>([])

const isSelected = (item: Bubble) => {
  return selectedPrompt.value.some((s) => s.id === item.id)
}

const toggleSelection = (item: Bubble) => {
  const index = selectedPrompt.value.findIndex((s) => s.id === item.id)
  if (index >= 0) {
    selectedPrompt.value.splice(index, 1)
  } else {
    selectedPrompt.value.push(item)
  }
}

// const generated = ref('')
const isGenerating = ref(false)
const showError = ref(false)
const errorMessage = ref('')
const showModal = ref(false)

const generateImageRef = ref()
const sendPrompt = ref('')
const sendPromptToGenerator = () => {
  sendPrompt.value = selectedPrompt.value.map(item => item.label).join(', ')
  showModal.value = true
  generateImageRef.value?.generateImage()

};

</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 4px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: linear-gradient(#f4a8c7, #b8c8ee); border-radius: 10px; }

/* List transitions */
.list-enter-active, .list-leave-active { transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); }
.list-enter-from, .list-leave-to { opacity: 0; transform: scale(0.9) translateY(10px); }

/* Modal animations */
.modal-enter-active, .modal-leave-active { transition: opacity 0.5s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
.modal-enter-active .relative, .modal-leave-active .relative { transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1); }
.modal-enter-from .relative { transform: scale(0.9) translateY(20px); opacity: 0; }
.modal-leave-to .relative { transform: scale(1) translateY(0); opacity: 0; }

@keyframes float-slow {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
.animate-float-slow {
  animation: float-slow 6s ease-in-out infinite;
}
</style>