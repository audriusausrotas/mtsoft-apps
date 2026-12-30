<script setup lang="ts">
import { projektai } from '~/duomenys/projektai'

usePuslapis('Projektai – Audrius Aušrotas', 'Verslo valdymo sistemos, dirbtinio intelekto pardavėjas, programėlė su lazeriniu matuokliu, namų šildymo valdymas ir įmonių tinklapiai.')
const fonai = ['bg-sky', 'bg-light', '', 'bg-peach', '', 'bg-light', 'bg-sky', 'bg-light']
</script>

<template>
  <div>
    <header class="wrap pt-32 pb-14 sm:pt-40">
      <h1 class="didelis max-w-[13ch]">Projektai, kurie dirba kasdien</h1>
      <p class="ivadas mt-6">Nuo pirmo pokalbio iki kodo juos dariau vienas: klausiausi žmonių, projektavau, programavau ir prižiūriu.</p>
    </header>
    <div class="wrap space-y-24 sm:space-y-32">
      <article v-for="(item, n) in projektai" :id="item.id" :key="item.id" :class="['grid scroll-mt-28 items-center gap-x-14 gap-y-8', item.image ? 'lg:grid-cols-[1fr_1.35fr]' : 'lg:grid-cols-[1.35fr_1fr]']">
        <div v-if="item.image" :class="['rounded-[28px] p-5 sm:p-8', fonai[n], 'lg:order-2']"><Ekranas :name="item.image" :alt="item.imageAlt ?? item.title" /></div>
        <div>
          <h2 class="antraste">{{ item.title }}</h2>
          <p class="mt-4 text-lg font-semibold">{{ item.kam }}</p>
          <p v-for="text in item.text" :key="text" class="mt-4 max-w-[60ch] text-lg text-mute">{{ text }}</p>
          <p v-if="item.nuorodos" class="mt-6 flex flex-wrap gap-x-8 gap-y-3"><NuxtLink v-for="link in item.nuorodos" :key="link.url" :to="link.url" class="nuoroda">{{ link.title }}</NuxtLink></p>
          <ul v-if="item.image" class="mt-6"><li v-for="faktas in item.faktai" :key="faktas" class="border-t border-line py-3">{{ faktas }}</li></ul>
          <p class="mt-3 text-mute">{{ item.technologijos }}</p>
        </div>
        <ul v-if="!item.image" class="space-y-5 rounded-[28px] bg-blue p-8 text-xl leading-snug font-medium text-white sm:p-10"><li v-for="faktas in item.faktai" :key="faktas">{{ faktas }}</li></ul>
      </article>
      <p class="text-mute">Ekrano nuotraukos – iš bandomosios Platformos. Įmonės, klientai ir adresai jose išgalvoti.</p>
    </div>
  </div>
</template>
