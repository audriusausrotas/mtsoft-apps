<script setup lang="ts">
defineProps<{ label: string; placeholder: string }>()
const model = defineModel<string>({ required: true })
</script>

<template>
  <label class="relative block w-full max-w-md">
    <span class="sr-only">{{ label }}</span>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true" class="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-mute"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.500 4.500" /></svg>
    <input v-model="model" type="search" class="ieska" :placeholder="placeholder" />
  </label>
</template>
