<script setup lang="ts">
import { as, meniu } from '~/duomenys/as'

const paslinkta = ref(false)
const tikrinti = () => (paslinkta.value = scrollY > 12)
onMounted(() => {
  tikrinti()
  addEventListener('scroll', tikrinti, { passive: true })
})
onBeforeUnmount(() => removeEventListener('scroll', tikrinti))
const juosta = useTemplateRef<HTMLElement>('juosta')
const route = useRoute()
const cia = (to: string) => route.path === to || route.path.startsWith(`${to}/`)
watch(() => route.fullPath, () => juosta.value?.hidePopover())
</script>

<template>
  <header :class="['sticky top-0 z-40 -mb-18 transition-[background-color,box-shadow] duration-200', paslinkta ? 'bg-white/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md' : '']">
    <div class="wrap flex h-18 items-center gap-4 lg:gap-8">
      <NuxtLink to="/" class="mr-auto text-lg font-bold tracking-tight whitespace-nowrap">{{ as.vardas }}</NuxtLink>
      <nav class="hidden items-center gap-1 md:flex" aria-label="Meniu">
        <NuxtLink v-for="item in meniu" :key="item.to" :to="item.to" :class="['rounded-full px-2.5 py-2 font-medium whitespace-nowrap transition-colors lg:px-4', cia(item.to) ? 'bg-ink/8' : 'hover:bg-ink/6']">{{ item.title }}</NuxtLink>
      </nav>
      <a href="#kontaktai" class="btn hidden md:inline-flex">Susisiekti</a>
      <button type="button" popovertarget="meniu" class="btn btn-balta ring-1 ring-line md:hidden">Meniu</button>
    </div>
    <nav id="meniu" ref="juosta" popover class="meniu fixed inset-auto top-3 right-3 m-0 w-[min(20rem,calc(100vw-1.5rem))] rounded-[28px] bg-white p-3 text-ink shadow-ekranas" aria-label="Meniu">
      <NuxtLink v-for="item in meniu" :key="item.to" :to="item.to" :class="['block rounded-2xl px-4 py-3 text-xl font-semibold active:bg-sky', cia(item.to) ? 'text-blue' : '']">{{ item.title }}</NuxtLink>
      <a href="#kontaktai" class="btn mt-2 w-full" @click="juosta?.hidePopover()">Susisiekti</a>
    </nav>
  </header>
</template>
