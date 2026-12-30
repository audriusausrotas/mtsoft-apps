<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const nerasta = props.error.statusCode === 404
const title = nerasta ? 'Tokio puslapio nėra' : 'Kažkas nepavyko'
useSeoMeta({ title, robots: 'noindex' })
</script>

<template>
  <main class="wrap grid min-h-dvh content-center justify-items-start gap-6">
    <h1 class="didelis">{{ title }}</h1>
    <p class="ivadas">{{ nerasta ? 'Gal pasikeitė adresas. Pradžioje rasite viską.' : 'Pabandykite dar kartą po minutės.' }}</p>
    <button type="button" class="btn" @click="clearError({ redirect: '/' })">Į pradžią</button>
  </main>
</template>
