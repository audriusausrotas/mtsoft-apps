<script setup lang="ts">
import { temuSarasas } from '~/duomenys/temos'

usePuslapis('Instrukcijos – kaip naudotis InoSoft', 'Kur ką spausti: žingsniai su paveikslėliais biurui, gamybai, sandėliui, montuotojams ir tinklapio redaktoriams.')
const ieskoma = ref('')
const rasta = computed(() =>
  temuSarasas
    .map((tema) => ({ id: tema.id, title: tema.title, items: tema.dalys.flatMap((dalis) => dalis.punktai).filter((item) => atitinka(ieskoma.value, tema.title, item.title, item.trumpai, ...item.zingsniai.flatMap((z) => [z.title, z.text ?? '']))) }))
    .filter((tema) => tema.items.length),
)
</script>

<template>
  <div>
    <header class="bg-[linear-gradient(var(--color-sky),#fff)] pt-32 pb-10 sm:pt-40">
      <div class="wrap">
        <h1 class="didelis">Ką norite padaryti?</h1>
        <p class="ivadas mt-6">Kiekvienas žingsnis – su paveikslėliu, kuriame pažymėta, kur spausti.</p>
        <Laukas v-model="ieskoma" label="Ieškoti instrukcijos" placeholder="Ieškoti: nuolaida, brigada…" class="mt-9 max-w-none! [&_input]:min-h-16 [&_input]:bg-white! [&_input]:text-lg [&_input:not(:focus)]:shadow-[0_10px_30px_-12px_rgb(11_26_59/0.28)]" />
      </div>
    </header>
    <div class="min-h-[70dvh]">
      <div v-if="ieskoma.trim()" class="wrap space-y-16 pt-8">
        <p v-if="!rasta.length" class="text-lg text-mute">Tokios instrukcijos dar nėra. Parašykite man, ir ją padarysiu.</p>
        <section v-for="tema in rasta" :key="tema.id">
          <h2 class="text-3xl font-semibold tracking-tight">{{ tema.title }}</h2>
          <ul class="mt-5 grid gap-x-10 gap-y-2 lg:grid-cols-2"><li v-for="item in tema.items" :key="item.id" class="min-w-0"><InstrukcijosEilute :item="item" /></li></ul>
        </section>
      </div>
      <TemosMeniu v-else />
    </div>
  </div>
</template>
