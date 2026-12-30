<script setup lang="ts">
import { instrukcijos } from '~/duomenys/instrukcijos'
import { modulioGrupe, modulis } from '~/duomenys/moduliai'

const { id } = useRoute().params as { id: string }
const item = modulis(id)!
if (!item) throw createError({ statusCode: 404, fatal: true })
usePuslapis(`${item.title} – InoSoft`, `${item.trumpai} ${item.kam}`.slice(0, 160))
const img = item.img && tikLangas(item.img)
const langas = img !== item.img
const telefonas = !!item.img && arTelefonas(item.img)
const reikia = (item.reikia ?? []).map((kitas) => modulis(kitas)!)
const susijusios = instrukcijos.filter(({ moduliai: ids }) => ids.includes(id))
const grupe = modulioGrupe(id)
const kiti = grupe.ids.filter((kitas) => kitas !== id).map((kitas) => modulis(kitas)!)
</script>

<template>
  <article>
    <header class="bg-[linear-gradient(var(--color-sky),var(--color-mist))] pt-28 sm:pt-32">
      <div :class="['wrap', telefonas ? 'grid grid-cols-[minmax(0,1fr)] items-end gap-x-14 lg:grid-cols-[1.4fr_1fr]' : '']">
        <div class="pb-14">
          <NuxtLink to="/platforma#moduliai" class="nuoroda">Visi moduliai</NuxtLink>
          <h1 class="antraste mt-6 max-w-3xl sm:text-6xl">{{ item.title }}</h1>
          <p class="mt-5 max-w-2xl text-xl font-medium">{{ item.trumpai }}</p>
          <p class="mt-3 max-w-2xl text-lg text-onsky">{{ item.kam }}</p>
          <p v-if="item.uzsakymu" class="mt-5 inline-block rounded-2xl bg-peach px-4 py-2 font-medium text-clay">Pritaikoma pagal užsakymą</p>
        </div>
        <div v-if="item.img && telefonas" class="mx-auto h-[26rem] w-72 max-w-full overflow-hidden rounded-t-[2.4rem] border-8 border-b-0 border-ink bg-white"><Nuotrauka :name="item.img" :alt="`${item.title}: vaizdas telefone`" sizes="290px" eager class="w-full" /></div>
        <div v-else-if="img" :class="['-mb-24', langas ? 'mx-auto max-w-3xl' : '']"><Ekranas :name="img" :alt="item.title" sizes="(min-width: 1280px) 1240px, 100vw" eager /></div>
      </div>
    </header>

    <div :class="['wrap', item.img && !telefonas ? 'pt-44' : 'pt-20']">
      <div class="grid gap-x-16 gap-y-12 lg:grid-cols-[1.25fr_1fr]">
        <section>
          <h2 class="text-3xl font-semibold tracking-tight">Ką galima daryti</h2>
          <ul class="mt-6">
            <li v-for="text in item.gali" :key="text" class="flex gap-4 border-t border-line py-4 text-lg">
              <svg viewBox="0 0 24 24" aria-hidden="true" class="mt-1 size-5 shrink-0 text-akcentas"><path d="m4.500 12.500 5 5 10-11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /></svg>
              {{ text }}
            </li>
          </ul>
        </section>
        <section class="self-start rounded-[28px] bg-ink p-8 text-white sm:p-10">
          <h2 class="text-3xl font-semibold tracking-tight">Vyksta savaime</h2>
          <ul class="mt-6 space-y-4 text-lg text-onink"><li v-for="text in item.savaime" :key="text">{{ text }}</li></ul>
        </section>
      </div>

      <div v-if="item.nustatoma || item.nedaro || reikia.length" class="mt-16 grid gap-x-16 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        <section v-if="item.nustatoma">
          <h2 class="text-xl font-semibold">Ką nusistatote patys</h2>
          <ul class="mt-3 space-y-2 text-mute"><li v-for="text in item.nustatoma" :key="text">{{ text }}</li></ul>
        </section>
        <section v-if="item.nedaro">
          <h2 class="text-xl font-semibold">Ką žinoti iš anksto</h2>
          <p class="mt-3 text-mute">{{ item.nedaro }}</p>
        </section>
        <section v-if="reikia.length">
          <h2 class="text-xl font-semibold">Veikia kartu su</h2>
          <ul class="mt-3 space-y-2"><li v-for="kitas in reikia" :key="kitas.id"><NuxtLink :to="`/platforma/${kitas.id}`" class="nuoroda">{{ kitas.title }}</NuxtLink></li></ul>
        </section>
      </div>

      <section v-if="susijusios.length" class="mt-24">
        <h2 class="antraste">Kaip tai daroma</h2>
        <ul class="mt-8 grid gap-x-10 gap-y-2 lg:grid-cols-2"><li v-for="kita in susijusios" :key="kita.id"><InstrukcijosEilute :item="kita" /></li></ul>
      </section>

      <nav v-if="kiti.length" class="mt-24" aria-label="Kiti šios grupės moduliai">
        <h2 class="text-2xl font-semibold tracking-tight">{{ grupe.title }}: kiti moduliai</h2>
        <ul class="mt-5 flex flex-wrap gap-x-6 gap-y-1.5 text-xl font-semibold tracking-tight"><li v-for="kitas in kiti" :key="kitas.id"><NuxtLink :to="`/platforma/${kitas.id}`" class="text-mute transition-colors hover:text-akcentas">{{ kitas.title }}</NuxtLink></li></ul>
      </nav>
    </div>
  </article>
</template>
