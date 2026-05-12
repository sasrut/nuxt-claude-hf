<template>
  <div class="w-full flex flex-col items-center gap-8">

    <!-- ── HEADER ─────────────────────────────────────────── -->
    <div class="text-center space-y-3">
      <!-- Step badge (tarot card style) -->
      <div class="inline-flex items-center gap-2 px-5 py-1.5 rounded-full text-[10px] font-bold tracking-[0.25em] uppercase
                  bg-gradient-to-r from-pink-100/80 to-purple-100/80
                  border border-pink-200/60 text-purple-400 shadow-sm backdrop-blur-md">
        <component :is="stepIcon || Sparkles" :size="11" class="opacity-70" />
        {{ stepBadge }}
      </div>

      <!-- Title -->
      <h1 class="font-serif text-4xl md:text-5xl font-semibold leading-tight tracking-tight"
          style="color: #7a3f6e; text-shadow: 0 2px 20px rgba(200,100,200,0.15);">
        {{ title }}
      </h1>

      <!-- Subtitle -->
      <p class="text-sm font-light text-purple-300 leading-relaxed max-w-sm mx-auto" v-html="subtitle" />
    </div>

    <!-- ── MODE: PICKER ──────────────────────────────────── -->
    <div v-if="mode === 'picker'" class="w-full flex flex-col items-center gap-8">
      <div class="flex flex-wrap justify-center gap-2.5 w-full max-w-3xl">
        <button
          v-for="item in data"
          :key="item.id"
          @click="toggleSelection(item)"
          :class="[
            'tag-base group relative flex items-center gap-2 focus:outline-none',
            isSelected(item)
              ? `${item.activeClass} scale-105 shadow-md shadow-pink-100`
              : `bg-white/50 ${item.borderClass} ${item.textClass} hover:bg-white/70`
          ]"
        >
          <span class="text-sm leading-none">{{ item.emoji }}</span>
          <span class="font-semibold">{{ item.label }}</span>
          <!-- Check badge -->
          <span
            v-if="isSelected(item)"
            class="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-white flex items-center justify-center shadow-sm"
            :class="item.checkBorder + ' border'"
          >
            <Check :size="9" :class="item.checkColor" stroke-width="3" />
          </span>
        </button>
      </div>

      <!-- Selected summary card -->
      <transition name="fade">
        <div
          v-if="modelValue.length"
          class="w-full max-w-2xl glass rounded-3xl p-5 space-y-3"
        >
          <div class="flex items-center justify-between">
            <h2 class="font-serif text-xs font-bold uppercase tracking-[0.2em] text-purple-400 flex items-center gap-2">
              <component :is="stepIcon || Heart" :size="13" class="opacity-50" />
              Chosen ({{ modelValue.length }})
            </h2>
            <button
              @click="modelValue = []"
              class="text-xs text-pink-300 hover:text-rose-400 flex items-center gap-1 transition-colors font-medium"
            >
              <X :size="11" /> Clear all
            </button>
          </div>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="item in modelValue"
              :key="item.id"
              class="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-full backdrop-blur-sm"
              :class="item.activeClass"
            >
              {{ item.emoji }} {{ item.label }}
              <button @click.stop="toggleSelection(item)" class="opacity-50 hover:opacity-100 transition-opacity ml-0.5">
                <X :size="10" />
              </button>
            </span>
          </div>
        </div>
      </transition>
    </div>

    <!-- ── MODE: SORTER ──────────────────────────────────── -->
    <div v-else-if="mode === 'sorter'" class="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-5 px-4">

      <!-- LEFT: Zone A (Wants || Like) -->
      <div
  class="drop-target transition-all duration-300 rounded-[2rem] border-2 border-dashed p-5 flex flex-col gap-4 min-h-[500px]"
  :class="dragOverZone === 'left'
    ? 'border-pink-400 bg-pink-50/60 ring-8 ring-pink-100/40 scale-[1.02]'
    : 'border-pink-200/70 bg-white/35 backdrop-blur-sm'"
  @dragover.prevent="dragOverZone = 'left'"
  @dragleave="dragOverZone = null"
  @drop.prevent="
    isWantNeedMode
      ? onDropWantNeed('left')
      : onDropLikeHate('left')
  "
>
  <div class="text-center space-y-1 pb-3 border-b border-pink-100/60">
    <div class="text-2xl">{{ zoneAIcon || '💭' }}</div>
    <h3 class="font-serif text-[10px] font-bold uppercase tracking-[0.22em] text-rose-400">
      {{ zoneALabel }}
    </h3>
  </div>

  <div
    v-if="
      isWantNeedMode
        ? !wantList.length
        : !likeList.length
    "
    class="flex-1 flex items-center justify-center opacity-30"
  >
    <p class="font-serif text-[10px] text-rose-300 text-center uppercase tracking-widest leading-loose">
      {{ zoneAPlaceholder || 'Drop here' }}
    </p>
  </div>

  <div class="flex flex-col gap-2 overflow-y-auto max-h-[500px] pr-1 custom-scrollbar">

    <!-- WANT -->
    <transition-group
      name="list"
      v-if="isWantNeedMode"
    >
      <div
        v-for="(item, idx) in wantList"
        :key="`want-${item.uid}`"
        class="relative flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold
              transition-all duration-200 border-2 hover:shadow-md cursor-grab backdrop-blur-sm"
        :class="item.activeClass"
        draggable="true"
        @dragstart="onDragStart($event, item, 'left', idx)"
        @dragend="dragOverZone = null"
      >
        <span class="text-base">{{ item.emoji }}</span>

        <span class="leading-tight flex-1">
          {{ item.label }}
        </span>

        <button
          @click.stop="removeFromZoneWantNeed('left', idx)"
          class="hover:scale-110 transition-transform bg-white/70 p-1 rounded-full"
        >
          <X :size="10" />
        </button>
      </div>
    </transition-group>

    <!-- LIKE -->
    <transition-group
      name="list"
      v-else
    >
      <div
        v-for="(item, idx) in likeList"
        :key="`like-${item.uid}`"
        class="relative flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold
              transition-all duration-200 border-2 hover:shadow-md cursor-grab backdrop-blur-sm"
        :class="item.activeClass"
        draggable="true"
        @dragstart="onDragStart($event, item, 'left', idx)"
        @dragend="dragOverZone = null"
      >
        <span class="text-base">{{ item.emoji }}</span>

        <span class="leading-tight flex-1">
          {{ item.label }}
        </span>

        <button
          @click.stop="removeFromZoneLikeHate('left', idx)"
          class="hover:scale-110 transition-transform bg-white/70 p-1 rounded-full"
        >
          <X :size="10" />
        </button>
      </div>
    </transition-group>

  </div>
</div>

      <!-- MIDDLE: Source Pool -->
      <div class="flex flex-col gap-4 rounded-[2rem] glass-strong p-5">
        <div class="text-center space-y-1 pb-3 border-b border-purple-100/50">
          <div class="text-2xl">🫧</div>
          <h3 class="font-serif text-[10px] font-bold uppercase tracking-[0.22em] text-purple-400">Source</h3>
          <p class="text-[9px] text-purple-300 font-bold uppercase tracking-widest opacity-60">Drag ↔</p>
        </div>
        <div class="flex flex-col gap-2 overflow-y-auto max-h-[500px] pr-2 custom-scrollbar">
          <div
            v-for="item in data"
            :key="item.id"
            class="flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold cursor-grab
                   transition-all duration-200 border-2 border-transparent
                   hover:border-purple-200/50 hover:bg-purple-50/30 backdrop-blur-sm"
            :class="item.activeClass"
            draggable="true"
            @dragstart="onDragStart($event, item, 'source', -1)"
            @dragend="dragOverZone = null"
          >
            <span class="text-base">{{ item.emoji }}</span>
            <span class="leading-tight">{{ item.label }}</span>
          </div>
        </div>
      </div>

      <!-- RIGHT: Zone B (Needs) -->
      <div
  class="drop-target transition-all duration-300 rounded-[2rem] border-2 border-dashed p-5 flex flex-col gap-4 min-h-[500px]"
  :class="dragOverZone === 'right'
    ? 'border-purple-400 bg-purple-50/60 ring-8 ring-purple-100/40 scale-[1.02]'
    : 'border-purple-200/70 bg-white/35 backdrop-blur-sm'"
  @dragover.prevent="dragOverZone = 'right'"
  @dragleave="dragOverZone = null"
  @drop.prevent="
    isWantNeedMode
      ? onDropWantNeed('right')
      : onDropLikeHate('right')
  "
>
  <div class="text-center space-y-1 pb-3 border-b border-purple-100/60">
    <div class="text-2xl">{{ zoneBIcon || '🌱' }}</div>

    <h3 class="font-serif text-[10px] font-bold uppercase tracking-[0.22em] text-purple-400">
      {{ zoneBLabel }}
    </h3>
  </div>

  <div
    v-if="
      isWantNeedMode
        ? !needList.length
        : !hateList.length
    "
    class="flex-1 flex items-center justify-center opacity-30"
  >
    <p class="font-serif text-[10px] text-purple-300 text-center uppercase tracking-widest leading-loose">
      {{ zoneBPlaceholder || 'Drop here' }}
    </p>
  </div>

  <div class="flex flex-col gap-2 overflow-y-auto max-h-[500px] pr-1 custom-scrollbar">

    <!-- NEED -->
    <transition-group
      name="list"
      v-if="isWantNeedMode"
    >
      <div
        v-for="(item, idx) in needList"
        :key="`need-${item.uid}`"
        class="relative flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold
              transition-all duration-200 border-2 hover:shadow-md cursor-grab backdrop-blur-sm"
        :class="item.activeClass"
        draggable="true"
        @dragstart="onDragStart($event, item, 'right', idx)"
        @dragend="dragOverZone = null"
      >
        <span class="text-base">{{ item.emoji }}</span>

        <span class="leading-tight flex-1">
          {{ item.label }}
        </span>

        <button
          @click.stop="removeFromZoneWantNeed('right', idx)"
          class="hover:scale-110 transition-transform bg-white/70 p-1 rounded-full"
        >
          <X :size="10" />
        </button>
      </div>
    </transition-group>

    <!-- HATE -->
    <transition-group
      name="list"
      v-else
    >
      <div
        v-for="(item, idx) in hateList"
        :key="`hate-${item.uid}`"
        class="relative flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold
              transition-all duration-200 border-2 hover:shadow-md cursor-grab backdrop-blur-sm"
        :class="item.activeClass"
        draggable="true"
        @dragstart="onDragStart($event, item, 'right', idx)"
        @dragend="dragOverZone = null"
      >
        <span class="text-base">{{ item.emoji }}</span>

        <span class="leading-tight flex-1">
          {{ item.label }}
        </span>

        <button
          @click.stop="removeFromZoneLikeHate('right', idx)"
          class="hover:scale-110 transition-transform bg-white/70 p-1 rounded-full"
        >
          <X :size="10" />
        </button>
      </div>
    </transition-group>

  </div>
</div>
    </div>

    <!-- Slot (navigation) -->
    <slot />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Sparkles, Heart, Check, X } from 'lucide-vue-next'
import type { Bubble, DroppedBubble } from '~/types/bubbles'
import { computed } from 'vue'

const isWantNeedMode = computed(() => {
  return props.zoneALabel?.toLowerCase().includes('want')
})

interface Props {
  mode: 'picker' | 'sorter'
  data: Bubble[]
  title: string
  subtitle: string
  stepBadge: string
  stepIcon?: any
  iconClass?: string
  zoneALabel?: string
  zoneAIcon?: string
  zoneAPlaceholder?: string
  zoneBLabel?: string
  zoneBIcon?: string
  zoneBPlaceholder?: string
}

const props = defineProps<Props>()

// ── Models ────────────────────────────────────────────────
const modelValue = defineModel<Bubble[]>({ default: () => [] })
const wantList   = defineModel<DroppedBubble[]>('wantList', { default: () => [] })
const needList   = defineModel<DroppedBubble[]>('needList', { default: () => [] })
const likeList   = defineModel<DroppedBubble[]>('likeList', { default: () => [] })
const hateList   = defineModel<DroppedBubble[]>('hateList', { default: () => [] })

// ── Picker logic ──────────────────────────────────────────
const isSelected = (b: Bubble) => modelValue.value.some(s => s.id === b.id)
function toggleSelection(b: Bubble) {
  const idx = modelValue.value.findIndex(s => s.id === b.id)
  if (idx >= 0) modelValue.value.splice(idx, 1)
  else modelValue.value.push(b)
}

// ── Sorter logic ──────────────────────────────────────────
const dragOverZone = ref<'left' | 'right' | null>(null)
let uidCounter = Date.now()
let dragPayload: { bubble: Bubble; fromZone: 'source' | 'left' | 'right'; fromIdx: number } | null = null

function onDragStart(event: DragEvent, bubble: Bubble, fromZone: 'source' | 'left' | 'right', fromIdx: number) {
  dragPayload = { bubble, fromZone, fromIdx }
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', bubble.id)
  }
}

function onDropWantNeed(toZone: 'left' | 'right') {
  dragOverZone.value = null
  if (!dragPayload) return
  const { bubble, fromZone, fromIdx } = dragPayload
  dragPayload = null

  const targetList = toZone === 'left' ? wantList.value : needList.value
  if (targetList.some(b => b.id === bubble.id)) return

  if (fromZone === 'left')  wantList.value.splice(fromIdx, 1)
  if (fromZone === 'right') needList.value.splice(fromIdx, 1)

  const dropped: DroppedBubble = { ...bubble, uid: `${bubble.id}-${++uidCounter}` }
  if (toZone === 'left') wantList.value.push(dropped)
  else                   needList.value.push(dropped)
}

function removeFromZoneWantNeed(
  zone: 'left' | 'right',
  idx: number
) {
  if (zone === 'left') {
    wantList.value = wantList.value.filter(
      (_, i) => i !== idx
    )
  } else {
    needList.value = needList.value.filter(
      (_, i) => i !== idx
    )
  }
}

function onDropLikeHate(toZone: 'left' | 'right') {
  dragOverZone.value = null
  if (!dragPayload) return
  const { bubble, fromZone, fromIdx } = dragPayload
  dragPayload = null

  const targetList = toZone === 'left' ? likeList.value : hateList.value
  if (targetList.some(b => b.id === bubble.id)) return

  if (fromZone === 'left')  likeList.value.splice(fromIdx, 1)
  if (fromZone === 'right') hateList.value.splice(fromIdx, 1)

  const dropped: DroppedBubble = { ...bubble, uid: `${bubble.id}-${++uidCounter}` }
  if (toZone === 'left') likeList.value.push(dropped)
  else                   hateList.value.push(dropped)
}

function removeFromZoneLikeHate(
  zone: 'left' | 'right',
  idx: number
) {
  if (zone === 'left') {
    likeList.value = likeList.value.filter(
      (_, i) => i !== idx
    )
  } else {
    hateList.value = hateList.value.filter(
      (_, i) => i !== idx
    )
  }
}
</script>

<style scoped>
.list-enter-active,
.list-leave-active {
  transition: all 0.18s ease;
}

.list-enter-from {
  opacity: 0;
  transform: scale(0.9);
}

.list-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

.list-leave-active {
  position: absolute;
}
</style>
