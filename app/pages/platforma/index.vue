<script setup lang="ts">
import { moduliai, moduliuGrupes } from '~/duomenys/moduliai'

usePuslapis('Platforma – moduliai gamybos ir montavimo įmonėms', 'Tikslūs visų Platformos modulių aprašymai: ką daro, kas vyksta savaime, ką galima nustatyti ir ko modulis nedaro.')
const ieskoma = ref('')
const rasta = computed(() => moduliai.filter((item) => atitinka(ieskoma.value, item.title, item.trumpai, item.kam, ...item.gali, ...item.savaime)))
const grupes = computed(() => moduliuGrupes.map((title) => ({ title, items: rasta.value.filter((item) => item.grupe === title) })).filter((item) => item.items.length))
const rodomas = ref('projects')
const aktyvus = computed(() => rasta.value.find((item) => item.id === rodomas.value) ?? rasta.value[0])
const visada = moduliai.filter((item) => item.visada).length
</script>

<template>
  <div>
    <header class="bg-[linear-gradient(var(--color-sky),#fff)] pt-32 pb-16 sm:pt-40">
      <div class="wrap">
        <h1 class="didelis max-w-[14ch]">Nuo pirmo skambučio iki garantijos</h1>
        <p class="ivadas mt-6">Platforma – viena sistema biurui, gamybai ir brigadoms. Štai kaip per ją keliauja vienas užsakymas.</p>
        <p class="mt-8"><a href="#moduliai" class="btn">Visi moduliai</a></p>
      </div>
    </header>

    <section class="wrap" aria-label="Vieno užsakymo kelias"><Kelias /></section>

    <section id="moduliai" class="wrap min-h-dvh scroll-mt-10 pt-24 sm:pt-32">
      <h2 class="antraste max-w-3xl">{{ moduliai.length - visada }} modulis, įjungiate tik savus</h2>
      <p class="ivadas mt-5">Vartotojai, teisės, saugumas ir programėlė yra kiekvienoje sistemoje. Visa kita pasirenkate: išjungto modulio niekas nemato, o prireikus jis įjungiamas nieko neperdiegiant.</p>
      <Laukas v-model="ieskoma" label="Ieškoti modulio" placeholder="Ieškoti: sąskaita, grafikas…" class="mt-9" />

      <div class="mt-12 grid gap-x-14 lg:grid-cols-[1.05fr_1fr]">
        <div class="space-y-12">
          <p v-if="!rasta.length" class="text-lg text-mute">Tokio modulio neradau. Parašykite, ko ieškote: gal tai jau yra kitu pavadinimu arba galiu pridėti.</p>
          <section v-for="grupe in grupes" :key="grupe.title">
            <h3 class="text-2xl font-semibold tracking-tight">{{ grupe.title }}</h3>
            <ul class="mt-4">
              <li v-for="item in grupe.items" :key="item.id">
                <NuxtLink
                  :to="`/platforma/${item.id}`"
                  :class="['-mx-4 block rounded-2xl px-4 py-3.5 transition-colors duration-150', aktyvus?.id === item.id ? 'lg:bg-sky' : '']"
                  @pointerenter="rodomas = item.id"
                  @focus="rodomas = item.id"
                >
                  <span class="flex flex-wrap items-baseline gap-x-3 text-lg font-semibold">
                    {{ item.title }}
                    <span v-if="item.uzsakymu" class="text-base font-medium text-clay">pritaikoma pagal užsakymą</span>
                    <span v-if="item.visada" class="text-base font-medium text-mute">visada įjungta</span>
                  </span>
                  <span class="mt-0.5 block text-mute">{{ item.trumpai }}</span>
                </NuxtLink>
              </li>
            </ul>
          </section>
        </div>

        <aside class="hidden lg:block" aria-hidden="true">
          <div v-if="aktyvus" class="sticky top-24 overflow-hidden rounded-[28px] bg-sky">
            <div :key="aktyvus.id" class="grid h-[min(34rem,calc(100dvh-8rem))] content-between transition-opacity duration-250 ease-out starting:opacity-0">
              <p class="p-8 pb-6 text-2xl leading-snug font-semibold tracking-tight">{{ aktyvus.title }}</p>
              <div v-if="aktyvus.img && arTelefonas(aktyvus.img)" class="mx-auto h-[25rem] w-60 overflow-hidden rounded-t-[2.2rem] border-8 border-b-0 border-ink bg-white"><Nuotrauka :name="aktyvus.img" alt="" sizes="240px" class="w-full" /></div>
              <div v-else-if="aktyvus.img" class="ml-8 h-[24rem] overflow-hidden rounded-tl-2xl bg-white shadow-ekranas"><Nuotrauka :name="tikLangas(aktyvus.img)" alt="" sizes="900px" class="h-full w-auto max-w-none" /></div>
              <ul v-else class="space-y-3 self-start px-8 text-lg text-onsky"><li v-for="gali in aktyvus.gali" :key="gali">{{ gali }}</li></ul>
            </div>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>
