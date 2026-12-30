<script setup lang="ts">
// Sistemos ekranas: kompiuterio – langas, telefono – korpusas. Paspaudus – per visą langą.
const props = defineProps<{ name: string; alt: string; sizes?: string; eager?: boolean }>()
const telefonas = computed(() => arTelefonas(props.name))
const didinimas = useDidinimas()
</script>

<template>
  <button
    type="button"
    :class="['block overflow-hidden bg-white shadow-ekranas transition-transform duration-200 ease-out active:scale-[0.99]', telefonas ? 'mx-auto w-full max-w-[290px] rounded-[2.2rem] border-8 border-ink' : 'w-full rounded-2xl']"
    :aria-label="`Padidinti: ${alt}`"
    @click="didinimas = { name, alt }"
  >
    <Nuotrauka :name="name" :alt="alt" :sizes="telefonas ? '290px' : (sizes ?? '(min-width: 1024px) 800px, 100vw')" :eager="eager" class="h-auto w-full" />
  </button>
</template>
