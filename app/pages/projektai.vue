<script setup lang="ts">
import { projektai } from '~/duomenys/projektai'

usePuslapis('Projektai – Audrius Aušrotas', 'InoSoft, MTSoft, SVSoft, VTSoft, STSoft, dirbtinio intelekto pardavėjas, įmonių tinklapiai ir programėlė su lazeriniu matuokliu.')
const fonai = ['bg-sky', 'bg-light', 'bg-peach']
const suVaizdu = (item: (typeof projektai)[number]) => Boolean(item.image || item.telefonai || item.nuorodos?.some(({ image }) => image))
</script>

<template>
  <div>
    <header class="wrap pt-32 pb-14 sm:pt-40">
      <h1 class="didelis max-w-[13ch]">Projektai, kurie dirba kasdien</h1>
      <p class="ivadas mt-6">Nuo pirmo pokalbio iki kodo juos dariau vienas: klausiausi žmonių, projektavau, programavau ir prižiūriu.</p>
    </header>
    <div class="wrap space-y-24 sm:space-y-32">
      <article v-for="(item, n) in projektai" :id="item.id" :key="item.id" :class="['grid scroll-mt-28 items-center gap-x-14 gap-y-8', suVaizdu(item) ? 'lg:grid-cols-[1fr_1.35fr]' : 'lg:grid-cols-[1.35fr_1fr]']">
        <div v-if="suVaizdu(item)" :class="['rounded-[28px] p-5 sm:p-8 lg:order-2', fonai[n % fonai.length]]">
          <Ekranas v-if="item.image" :name="item.image" :alt="item.imageAlt ?? item.title" />
          <ul v-else-if="item.telefonai" class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
            <li v-for="vaizdas in item.telefonai" :key="vaizdas.name" class="max-sm:last:hidden"><Ekranas v-bind="vaizdas" class="rounded-2xl! border-[5px]!" /></li>
          </ul>
          <ul v-else class="grid gap-x-5 gap-y-6 sm:grid-cols-2">
            <li v-for="link in item.nuorodos" :key="link.url">
              <a :href="link.url" target="_blank" rel="noopener" class="group block">
                <Nuotrauka v-if="link.image" :name="link.image" :alt="`${link.title} pradžia`" sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" class="aspect-[8/5] w-full rounded-2xl object-cover object-top shadow-ekranas" />
                <span class="mt-3 block text-lg font-semibold group-hover:underline">{{ link.title }}</span>
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 class="antraste">{{ item.title }}</h2>
          <p class="mt-4 text-lg font-semibold">{{ item.kam }}</p>
          <p class="mt-4 max-w-[60ch] text-lg text-mute">{{ item.text }}</p>
          <p v-if="item.image && item.nuorodos" class="mt-6 flex flex-wrap gap-x-8 gap-y-3"><NuxtLink v-for="link in item.nuorodos" :key="link.url" :to="link.url" class="nuoroda">{{ link.title }}</NuxtLink></p>
          <ul v-if="suVaizdu(item)" class="mt-6"><li v-for="faktas in item.faktai" :key="faktas" class="border-t border-line py-3">{{ faktas }}</li></ul>
          <p class="mt-3 text-mute">{{ item.technologijos }}</p>
        </div>
        <ul v-if="!suVaizdu(item)" class="space-y-5 rounded-[28px] bg-ink p-8 text-xl leading-snug font-medium text-white sm:p-10"><li v-for="faktas in item.faktai" :key="faktas">{{ faktas }}</li></ul>
      </article>
      <p class="text-mute">Sistemų nuotraukos – iš bandomosios InoSoft sistemos. Įmonės, klientai ir adresai jose išgalvoti.</p>
    </div>
  </div>
</template>
