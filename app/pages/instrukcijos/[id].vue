<script setup lang="ts">
import { instrukcijos } from '~/duomenys/instrukcijos'
import { modulis } from '~/duomenys/moduliai'

const { id } = useRoute().params as { id: string }
const index = instrukcijos.findIndex((kita) => kita.id === id)
const item = instrukcijos[index]!
if (!item) throw createError({ statusCode: 404, fatal: true })
usePuslapis(`${item.title} – instrukcija`, item.trumpai)
useHead({ script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@type': 'HowTo', name: item.title, description: item.trumpai, step: item.zingsniai.map(({ title, text }) => ({ '@type': 'HowToStep', name: title, text: text ?? title })) }) }] })
const kita = instrukcijos[index + 1]
</script>

<template>
  <article class="pt-26 sm:pt-28">
    <header class="wrap">
      <NuxtLink to="/instrukcijos" class="nuoroda">Visos instrukcijos</NuxtLink>
      <h1 class="antraste mt-4 max-w-4xl">{{ item.title }}</h1>
      <p class="ivadas mt-3">{{ item.trumpai }}</p>
    </header>
    <div class="wrap mt-8"><Grotuvas :zingsniai="item.zingsniai" /></div>
    <div class="wrap mt-20 grid gap-x-16 gap-y-12 lg:grid-cols-[1.4fr_1fr]">
      <section v-if="item.verta" class="rounded-[28px] bg-peach p-8 sm:p-10">
        <h2 class="text-2xl font-semibold tracking-tight">Verta žinoti</h2>
        <ul class="mt-4 space-y-3 text-lg text-clay"><li v-for="text in item.verta" :key="text">{{ text }}</li></ul>
      </section>
      <div class="space-y-9 self-center">
        <section>
          <h2 class="text-xl font-semibold">Susiję moduliai</h2>
          <ul class="mt-3 flex flex-wrap gap-x-6 gap-y-2"><li v-for="kitas in item.moduliai" :key="kitas"><NuxtLink :to="`/platforma/${kitas}`" class="nuoroda">{{ modulis(kitas)?.title }}</NuxtLink></li></ul>
        </section>
        <section v-if="kita">
          <h2 class="text-xl font-semibold">Toliau</h2>
          <div class="mt-3"><InstrukcijosEilute :item="kita" /></div>
        </section>
      </div>
    </div>
  </article>
</template>
