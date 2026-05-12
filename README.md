# nuxt-starter

Blank Nuxt 3 project with **Tailwind CSS v3** and **Lucide Vue Next** pre-configured.

## Stack

| Package | Version |
|---|---|
| Nuxt | ^3.13 |
| Vue | ^3.5 |
| Tailwind CSS | ^3.4 |
| lucide-vue-next | ^0.441 |

## Setup

```bash
npm install
```

## Development

```bash
npm run dev        # http://localhost:3000
```

## Production

```bash
npm run build
npm run preview
```

## Using Lucide Icons

```vue
<script setup>
import { Rocket, Star, Heart } from 'lucide-vue-next'
</script>

<template>
  <Rocket :size="24" class="text-indigo-500" />
</template>
```

## Project Structure

```
nuxt-starter/
├── assets/css/tailwind.css   # Tailwind entry point
├── components/
│   └── BaseButton.vue        # Example component
├── layouts/
│   └── default.vue
├── pages/
│   └── index.vue
├── app.vue
├── nuxt.config.ts
└── tailwind.config.ts
```
