import type { Bubble } from '~/types/bubbles'

const palette = [
  { p: 'pink',   c: 'bg-pink-100/80 border-pink-300 text-pink-700',         b: 'border-pink-200',     t: 'text-pink-400',     cb: 'border-pink-300',     cc: 'text-pink-500' },
  { p: 'sky',    c: 'bg-sky-100/80 border-sky-300 text-sky-700',            b: 'border-sky-200',      t: 'text-sky-400',      cb: 'border-sky-300',      cc: 'text-sky-500' },
  { p: 'blue',   c: 'bg-blue-100/80 border-blue-300 text-blue-700',         b: 'border-blue-200',     t: 'text-blue-400',     cb: 'border-blue-300',     cc: 'text-blue-500' },
  { p: 'indigo', c: 'bg-indigo-100/80 border-indigo-300 text-indigo-700',   b: 'border-indigo-200',   t: 'text-indigo-400',   cb: 'border-indigo-300',   cc: 'text-indigo-500' },
  { p: 'violet', c: 'bg-violet-100/80 border-violet-300 text-violet-700',   b: 'border-violet-200',   t: 'text-violet-400',   cb: 'border-violet-300',   cc: 'text-violet-500' },
  { p: 'rose',   c: 'bg-rose-100/80 border-rose-300 text-rose-700',         b: 'border-rose-200',     t: 'text-rose-400',     cb: 'border-rose-300',     cc: 'text-rose-500' },
  { p: 'purple', c: 'bg-purple-100/80 border-purple-300 text-purple-700',   b: 'border-purple-200',   t: 'text-purple-400',   cb: 'border-purple-300',   cc: 'text-purple-500' },
  { p: 'fuchsia',c: 'bg-fuchsia-100/80 border-fuchsia-300 text-fuchsia-700',b: 'border-fuchsia-200',  t: 'text-fuchsia-400',  cb: 'border-fuchsia-300',  cc: 'text-fuchsia-500' },
]

function getStyle(index: number) {
  const p = palette[index % palette.length]
  return {
    activeClass: p.c,
    borderClass: p.b,
    textClass: p.t,
    checkBorder: p.cb,
    checkColor: p.cc
  }
}

// ─── OVERALL CATEGORY DATA ─────────────────────────────────────────────

export const aboutmenPhysic: Bubble[] = [
  { id: 'am-p-1', label: 'Tall', emoji: '📏' },
  { id: 'am-p-2', label: 'Medium height', emoji: '🧍' },
  { id: 'am-p-3', label: 'Muscular build', emoji: '💪' },
  { id: 'am-p-4', label: 'Lean/slim', emoji: '🏃' },
  { id: 'am-p-5', label: 'Broad shoulders', emoji: '🫂' },
  { id: 'am-p-6', label: 'Fit/athletic', emoji: '⚽' },
  { id: 'am-p-7', label: 'Soft body (not too defined)', emoji: '☁️' },
  { id: 'am-p-8', label: 'Good posture', emoji: '🕴️' },
  { id: 'am-p-9', label: 'Veiny hands', emoji: '✋' },
  { id: 'am-p-10', label: 'Defined jawline', emoji: '🗿' },
  { id: 'am-p-11', label: 'Long legs', emoji: '🚶' },
  { id: 'am-p-12', label: 'Strong arms', emoji: '🦾' },
  { id: 'am-p-13', label: 'Clean style/fashion sense', emoji: '🧥' },
  { id: 'am-p-14', label: 'Minimalist dresser', emoji: '👕' },
  { id: 'am-p-15', label: 'Streetwear style', emoji: '🧢' },
  { id: 'am-p-16', label: 'Formal/classy style', emoji: '👔' },
  { id: 'am-p-17', label: 'Well-groomed', emoji: '🧼' },
  { id: 'am-p-18', label: 'Smells good', emoji: '🌬️' },
  { id: 'am-p-19', label: 'Deep voice', emoji: '🗣️' },
  { id: 'am-p-20', label: 'Soft voice', emoji: '🍃' }
].map((item, index) => ({ ...item, ...getStyle(index) }))

export const aboutmenVisual: Bubble[] = [
  { id: 'am-v-1', label: 'Sharp jawline', emoji: '🔪' },
  { id: 'am-v-2', label: 'Soft features (baby face)', emoji: '👼' },
  { id: 'am-v-3', label: 'Thick eyebrows', emoji: '🤨' },
  { id: 'am-v-4', label: 'Monolid / double eyelid', emoji: '👁️' },
  { id: 'am-v-5', label: 'Sharp eyes', emoji: '🦅' },
  { id: 'am-v-6', label: 'Gentle eyes', emoji: '🦌' },
  { id: 'am-v-7', label: 'Eye smile', emoji: '☺️' },
  { id: 'am-v-8', label: 'Straight nose', emoji: '👃' },
  { id: 'am-v-9', label: 'Full lips', emoji: '👄' },
  { id: 'am-v-10', label: 'Symmetrical face', emoji: '🎭' },
  { id: 'am-v-11', label: 'Pale skin', emoji: '🪞' },
  { id: 'am-v-12', label: 'Tan skin', emoji: '☀️' },
  { id: 'am-v-13', label: 'Glasses look', emoji: '👓' },
  { id: 'am-v-14', label: 'Messy hair', emoji: '🌪️' },
  { id: 'am-v-15', label: 'Clean haircut', emoji: '✂️' },
  { id: 'am-v-16', label: 'Curtain hairstyle', emoji: '💇' },
  { id: 'am-v-17', label: 'Wavy hair', emoji: '🌊' },
  { id: 'am-v-18', label: 'Dark hair', emoji: '🌒' },
  { id: 'am-v-19', label: 'Dyed hair', emoji: '🎨' },
  { id: 'am-v-20', label: 'Facial hair (light beard/mustache)', emoji: '🧔' }
].map((item, index) => ({ ...item, ...getStyle(index + 2) })) // Offset style to keep colors varied

export const aboutmenVibes: Bubble[] = [
  { id: 'am-b-1', label: 'Soft boy', emoji: '🧸' },
  { id: 'am-b-2', label: 'Golden retriever energy', emoji: '🐕' },
  { id: 'am-b-3', label: 'Black cat energy', emoji: '🐈‍⬛' },
  { id: 'am-b-4', label: 'Mysterious', emoji: '🌑' },
  { id: 'am-b-5', label: 'Calm and collected', emoji: '🍵' },
  { id: 'am-b-6', label: 'Funny/playful', emoji: '🃏' },
  { id: 'am-b-7', label: 'Introverted', emoji: '🎧' },
  { id: 'am-b-8', label: 'Extroverted', emoji: '🎪' },
  { id: 'am-b-9', label: 'Nonchalant', emoji: '🧊' },
  { id: 'am-b-10', label: 'Gentle', emoji: '🕊️' },
  { id: 'am-b-11', label: 'Dominant', emoji: '👑' },
  { id: 'am-b-12', label: 'Protective', emoji: '🛡️' },
  { id: 'am-b-13', label: 'Intellectual', emoji: '📚' },
  { id: 'am-b-14', label: 'Artistic', emoji: '🎭' },
  { id: 'am-b-15', label: 'Romantic', emoji: '🌹' },
  { id: 'am-b-16', label: 'Chill / lowkey', emoji: '🛋️' },
  { id: 'am-b-17', label: 'Confident (not arrogant)', emoji: '⭐' },
  { id: 'am-b-18', label: 'Boyfriend material', emoji: '💌' },
  { id: 'am-b-19', label: 'Bad boy vibe', emoji: '🏍️' },
  { id: 'am-b-20', label: 'CEO / provider energy', emoji: '💼' }
].map((item, index) => ({ ...item, ...getStyle(index + 5) })) // Offset style
