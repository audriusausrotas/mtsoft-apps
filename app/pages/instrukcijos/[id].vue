<script setup lang="ts">
import { modulis } from '~/duomenys/moduliai'
import { instrukcijuEile } from '~/duomenys/temos'

const { id } = useRoute().params as { id: string }
const index = instrukcijuEile.findIndex(({ item }) => item.id === id)
if (index < 0) throw createError({ statusCode: 404, fatal: true })
const { item, tema } = instrukcijuEile[index]!
usePuslapis(`${item.title} – instrukcija`, item.trumpai)
useHead({ script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@type': 'HowTo', name: item.title, description: item.trumpai, step: item.zingsniai.map(({ title, text }) => ({ '@type': 'HowToStep', name: title, text: text ?? title })) }) }] })
const kita = instrukcijuEile[index + 1]?.item
</script>

<template>
  <article class="pt-26 sm:pt-28">
    <header class="wrap">
      <NuxtLink :to="{ path: '/instrukcijos', query: { tema: tema.id } }" class="nuoroda">{{ tema.title }}</NuxtLink>
      <h1 class="antraste mt-4 max-w-4xl">{{ item.title }}</h1>
      <p class="ivadas mt-3">{{ item.trumpai }}</p>
    </header>
    <div class="wrap mt-8"><Grotuvas :zingsniai="item.zingsniai" /></div>
    <section v-if="item.verta" class="wrap mt-16">
      <div class="grid gap-x-16 gap-y-4 rounded-[28px] bg-peach p-8 sm:p-10 lg:grid-cols-[1fr_2fr]">
        <h2 class="text-3xl leading-tight font-semibold tracking-tight">Verta žinoti</h2>
        <ul class="space-y-3 text-lg text-clay"><li v-for="text in item.verta" :key="text">{{ text }}</li></ul>
      </div>
    </section>
    <div class="mt-20 -mb-24 bg-light py-16 sm:-mb-32 lg:py-20">
      <div :class="['wrap grid gap-x-16 gap-y-12', kita ? 'lg:grid-cols-[1.4fr_1fr]' : '']">
        <section v-if="kita">
          <h2 class="text-3xl leading-tight font-semibold tracking-tight">Kita instrukcija</h2>
          <div class="mt-6 rounded-[28px] bg-white px-4 py-1 sm:px-7 sm:py-4"><InstrukcijosEilute :item="kita" /></div>
        </section>
        <section>
          <h2 class="text-3xl leading-tight font-semibold tracking-tight">{{ item.moduliai.length > 1 ? 'Susiję moduliai' : 'Susijęs modulis' }}</h2>
          <ul class="mt-6 divide-y divide-line border-y border-line">
            <li v-for="kitas in item.moduliai" :key="kitas">
              <NuxtLink :to="`/inosoft/${kitas}`" class="group block py-4">
                <span class="block text-lg font-semibold transition-colors duration-200 group-hover:text-akcentas">{{ modulis(kitas)?.title }}</span>
                <span class="mt-0.5 block text-mute">{{ modulis(kitas)?.trumpai }}</span>
              </NuxtLink>
            </li>
          </ul>
        </section>
      </div>
    </div>
  </article>
</template>
