<template>
  <div class="w-full flex flex-col p-4 items-center justify-center overflow-y-auto">
    <div class="mt-4">
      <h3 class="font-serif text-2xl text-rose-500 font-bold mb-1">Your Perfect Match</h3>
      <p class="text-xs text-rose-400 font-medium">Manifested just for you by Cupid AI</p>
    </div>

    <div class="flex flex-col m-8 gap-4">
      <!-- <input
        v-model="generatePrompt"
        placeholder="Enter your image description here..."
        @keyup.enter="generate"
      /> -->

      <button 
        @click="generateImage" 
        v-if="!images"
        class="group relative bg-gradient-to-r from-rose-400 to-pink-400 text-white px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-rose-200/50 hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
        :disabled="loading"
      >
        <span class="flex items-center gap-2">
          <Sparkles class="animate-pulse" />
            {{ loading ? 'On The Way To You ✨' : 'Reveal My Fate 💌' }}
      </span>
      </button>
  
      <div v-if="errorMessage" class="error-message">
        {{ errorMessage }}
      </div>
  
      <div class="relative inline-block">
        <img
          :src="images"
          class="rounded-[28px]"
        />
      </div>
    </div>
  
  
    <!-- SAVE BUTTON -->
    <div v-if="images" class="w-full p-8 pt-0 flex flex-col gap-4 text-center">
      <div class="flex items-center gap-3">
        <button @click="downloadImage" class="w-full bg-gradient-to-r from-rose-400 to-pink-400 text-white py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-lg transition-all active:scale-95">
          <Download :size="18"/> Save Image
        </button>
        <!-- <button class="flex-1 w-16 h-12 p-4 bg-rose-50 text-rose-400 rounded-2xl flex items-center justify-center hover:bg-rose-100 transition-colors active:scale-95">
          <Share2 :size="20" />
        </button> -->
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'; // Import 'watch'
import { Download, Share2, Sparkles } from 'lucide-vue-next'


// Define the prop that this component can receive
const props = defineProps({
  initialPrompt: {
    type: String,
    default: ''
  },
  typeCard:{
    type:String,
    default: 'man'
  }
});


const currentPrompt = ref(props.initialPrompt); // Initialize with the prop
// console.log("receive prompt", props.initialPrompt)

// Watch for changes in the initialPrompt prop and update currentPrompt
watch(() => props.initialPrompt, (newVal) => {
  if (newVal) { // Only update if newVal is not empty, to avoid clearing user input
    currentPrompt.value = newVal;
  }
});

const loading = ref(false);
const errorMessage = ref('');
const generatePrompt = ref('Create a potrait of neat Man from head to hips view and city background with webtoon or anime style along with ' +  props.initialPrompt)
const generateMe = ref('Create texts with potrait ratio of texts pastel sweet color personalities icon and no human with webtoon or anime tarot style that describe ' +  props.initialPrompt)


const images = ref('');
const generateImage = async () => {
  try {
    loading.value = true

    const response = await $fetch('/api/generate-image', {
      method: 'POST',
      body: {
        prompt: props.typeCard.value === 'me'
      ? generateMe.value
      : generatePrompt.value
      }
    })

  // console.log('API RESPONSE:', response)

  images.value = `data:image/png;base64,${response.image}`
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

const downloadImage = async () => {
  if (!images.value) return

  const img = new Image()
  img.src = images.value

  img.onload = () => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')

    if (!ctx) return

    canvas.width = img.width
    canvas.height = img.height

    // draw image
    ctx.drawImage(img, 0, 0)

    const text = 'made with ✨ by github.com/sasrut'
    ctx.font = '32px sans-serif'

    const textWidth = ctx.measureText(text).width

    const paddingX = 30
    const paddingY = 14

    ctx.fillStyle = 'rgba(0,0,0,0.4)'

    ctx.fillRect(
      20,
      canvas.height - 70,
      textWidth + paddingX * 2,
      50
    )

    // watermark text
    ctx.fillStyle = '#fff'

    ctx.fillText(
      text,
      20 + paddingX,
      canvas.height - 35
    )

    // download
    const link = document.createElement('a')

    link.download = 'generated-dream-man.png'
    link.href = canvas.toDataURL('image/png')

    link.click()
  }
}

defineExpose({
  generateImage
})
</script>

<style scoped>


input {
  width: calc(100% - 22px);
  padding: 10px;
  margin-bottom: 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}



.error-message {
  color: red;
  margin-top: 15px;
  text-align: center;
}



</style>