<script setup lang="ts">
import { instrukcijos, instrukcijuGrupes } from '~/duomenys/instrukcijos'

usePuslapis('Instrukcijos – kaip naudotis Platforma', 'Kur ką spausti: žingsniai su paveikslėliais biurui, gamybai, sandėliui, montuotojams ir tinklapio redaktoriams.')
const ieskoma = ref('')
const grupes = computed(() =>
  instrukcijuGrupes
    .map((title) => ({ title, items: instrukcijos.filter((item) => item.grupe === title && atitinka(ieskoma.value, item.title, item.trumpai, ...item.zingsniai.flatMap((z) => [z.title, z.text ?? '']))) }))
    .filter((item) => item.items.length),
)
</script>

<template>
  <div>
    <header class="bg-[linear-gradient(var(--color-sky),#fff)] pt-32 pb-10 sm:pt-40">
      <div class="wrap">
        <h1 class="didelis max-w-[12ch]">Ką norite padaryti?</h1>
        <p class="ivadas mt-6">Kiekvienas žingsnis – su paveikslėliu, kuriame pažymėta, kur spausti.</p>
        <Laukas v-model="ieskoma" label="Ieškoti instrukcijos" placeholder="Ieškoti: nuolaida, brigada…" class="mt-9" />
      </div>
    </header>
    <div class="wrap min-h-[70dvh] space-y-16 pt-8">
      <p v-if="!grupes.length" class="text-lg text-mute">Tokios instrukcijos dar nėra. Parašykite man, ir ją padarysiu.</p>
      <section v-for="grupe in grupes" :key="grupe.title">
        <h2 class="text-3xl font-semibold tracking-tight">{{ grupe.title }}</h2>
        <ul class="mt-5 grid gap-x-10 gap-y-2 lg:grid-cols-2"><li v-for="item in grupe.items" :key="item.id" class="min-w-0"><InstrukcijosEilute :item="item" /></li></ul>
      </section>
    </div>
  </div>
</template>
