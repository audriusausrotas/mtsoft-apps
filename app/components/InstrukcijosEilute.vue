<script setup lang="ts">
import type { Instrukcija } from '~/duomenys/instrukcijos'

const props = defineProps<{ item: Instrukcija }>()
// Vaizdas – paskutinis žingsnis: matyti rezultatas
const img = computed(() => tikLangas(props.item.zingsniai.at(-1)!.img))
const telefonas = computed(() => arTelefonas(img.value))
// Platus ekranas pastumiamas taip, kad matytųsi pažymėta vieta
const poslinkis = computed(() => {
  const z = nuotraukosInfo(img.value)?.marks?.[0]
  return z ? Math.min(0, Math.max(-35, 50 - (z[0]! + z[2]! / 2) * 1.35)) : 0
})
</script>

<template>
  <NuxtLink :to="`/instrukcijos/${item.id}`" class="group -mx-3 flex items-center gap-5 rounded-3xl p-3 transition-colors duration-150 hover:bg-light">
    <span class="block h-24 w-28 shrink-0 min-[360px]:w-36 overflow-hidden rounded-xl bg-sky sm:h-28 sm:w-44" aria-hidden="true">
      <Nuotrauka :name="img" alt="" :sizes="telefonas ? '110px' : '300px'" :class="['transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:-translate-y-1', telefonas ? 'mx-auto mt-3 w-24 rounded-t-xl border-4 border-b-0 border-ink' : 'mt-3 w-[135%] max-w-none shadow-ekranas', !telefonas && !poslinkis ? 'ml-3 rounded-tl-lg' : '']" :style="!telefonas && poslinkis ? { marginLeft: `${poslinkis}%` } : undefined" />
    </span>
    <span class="min-w-0 [overflow-wrap:anywhere]">
      <span class="block text-lg leading-snug font-semibold">{{ item.title }}</span>
      <span class="mt-1 block text-mute">{{ item.trumpai }}</span>
    </span>
  </NuxtLink>
</template>
