<script setup lang="ts">
import { etapai } from '~/duomenys/kelias'
import { moduliai, moduliuGrupes, modulis } from '~/duomenys/moduliai'

usePuslapis('InoSoft – moduliai gamybos ir montavimo įmonėms', 'Tikslūs visų InoSoft modulių aprašymai: ką daro, kas vyksta savaime, ką galima nustatyti ir ko modulis nedaro.')
const ieskoma = ref('')
const grupes = computed(() =>
  moduliuGrupes
    .map((grupe, n) => ({ ...grupe, id: `moduliai-${n + 1}`, items: grupe.ids.map((id) => modulis(id)!).filter((item) => atitinka(ieskoma.value, item.title, item.trumpai, item.aprasymas, item.kam, ...item.gali, ...item.savaime)) }))
    .filter((grupe) => grupe.items.length),
)
// Pirmas grupės modulis – plati kortelė su vaizdu; likus nelyginiam skaičiui, plati ir paskutinė
type Grupe = (typeof grupes.value)[number]
const vaizdas = (grupe: Grupe, n: number) => (n === 0 && !ieskoma.value ? (grupe.img ?? grupe.items[0]!.img) : undefined)
const plati = (grupe: Grupe, n: number) => !!vaizdas(grupe, n) || (n === grupe.items.length - 1 && (grupe.items.length - (vaizdas(grupe, 0) ? 1 : 0)) % 2 === 1)
const kiekis = moduliai.filter((item) => !item.visada && item.id !== 'programele').length // programėlė – ne modulis
</script>

<template>
  <div>
    <header class="bg-[linear-gradient(var(--color-sky),#fff)] pt-32 pb-12 sm:pt-40 lg:pb-14">
      <div class="wrap grid items-center gap-x-16 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h1 class="didelis max-w-[14ch]">Nuo pirmo skambučio iki garantijos</h1>
          <p class="ivadas mt-6">InoSoft – viena sistema biurui, gamybai ir brigadoms. Štai kaip per ją keliauja vienas užsakymas.</p>
          <p class="mt-8"><a href="#moduliai" class="btn">Visi moduliai</a></p>
        </div>
        <nav class="max-lg:hidden" aria-label="Užsakymo etapai">
          <ol class="divide-y divide-ink/12">
            <li v-for="etapas in etapai" :key="etapas.id">
              <a :href="`#${etapas.id}`" class="group block py-3.5">
                <span class="block text-xl leading-snug font-semibold tracking-tight transition-colors duration-200 group-hover:text-akcentas">{{ etapas.title }}</span>
                <span class="block text-onsky">{{ etapas.trumpai }}</span>
              </a>
            </li>
          </ol>
        </nav>
      </div>
    </header>

    <section class="wrap" aria-label="Vieno užsakymo kelias"><Kelias /></section>

    <section id="moduliai" class="mt-24 min-h-dvh scroll-mt-16 sm:mt-36">
      <div class="bg-light py-14 sm:py-20"><div class="wrap grid items-end gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h2 class="antraste max-w-[12ch]">{{ kiekis }} modulis, įjungiate tik savus</h2>
          <p class="ivadas mt-4 max-w-md">Paskyros ir įmonės nustatymai yra visada, kitus modulius pasirenkate. Prireikus naujas įjungiamas nieko neperdiegiant.</p>
          <Laukas v-model="ieskoma" label="Ieškoti modulio" placeholder="Ieškoti: sąskaita, grafikas…" class="mt-6 [&_input]:bg-white!" />
        </div>
        <!-- Ieškant vieta lieka, kad laukas nešokinėtų -->
        <nav :class="ieskoma ? 'max-lg:hidden lg:invisible' : ''" aria-label="Modulių grupės">
          <ul class="grid grid-flow-col grid-cols-2 grid-rows-6 gap-x-4 sm:gap-x-8">
            <li v-for="(grupe, n) in moduliuGrupes" :key="grupe.title" class="border-b border-ink/12">
              <a :href="`#moduliai-${n + 1}`" class="flex h-full items-center py-2.5 text-[0.9375rem] leading-snug font-semibold transition-colors duration-200 hover:text-akcentas sm:text-lg">{{ grupe.title }}</a>
            </li>
          </ul>
        </nav>
      </div></div>

      <div class="wrap">
      <p v-if="!grupes.length" class="mt-12 text-lg text-mute">Tokio modulio neradau. Parašykite, ko ieškote: gal tai jau yra kitu pavadinimu arba galiu pridėti.</p>
      <section v-for="grupe in grupes" :id="grupe.id" :key="grupe.id" class="mt-16 grid gap-x-10 gap-y-6 border-t border-line pt-10 first-of-type:mt-4 first-of-type:border-t-0 sm:mt-20 sm:first-of-type:mt-6 lg:grid-cols-[1fr_2.9fr]">
        <div class="lg:sticky lg:top-28 lg:self-start">
          <h3 class="text-3xl leading-tight font-semibold tracking-tight">{{ grupe.title }}</h3>
          <p class="mt-2 text-mute">{{ grupe.text }}</p>
        </div>
        <ul class="grid gap-4 md:grid-cols-2">
          <li v-for="(item, n) in grupe.items" :id="`modulis-${item.id}`" :key="item.id" :class="plati(grupe, n) ? 'md:col-span-2' : ''">
            <NuxtLink :to="`/platforma/${item.id}`" :class="['group flex h-full flex-col overflow-hidden rounded-[28px] transition-colors duration-200', vaizdas(grupe, n) ? 'bg-sky md:grid md:grid-cols-[1.15fr_1fr]' : 'bg-light hover:bg-sky']">
              <div class="p-7 sm:p-8">
                <h4 class="flex items-start justify-between gap-4 text-2xl leading-tight font-semibold tracking-tight transition-colors duration-200 group-hover:text-akcentas">
                  {{ item.title }}
                  <svg viewBox="0 0 24 24" aria-hidden="true" class="mt-1 size-5 shrink-0 text-akcentas transition-transform duration-200 ease-out group-hover:translate-x-1"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
                </h4>
                <p v-if="item.uzsakymu" class="mt-1 font-medium text-clay">Pritaikoma pagal užsakymą</p>
                <p :class="['mt-3 max-w-2xl', vaizdas(grupe, n) ? 'text-onsky' : 'text-mute']">{{ item.aprasymas }}</p>
              </div>
              <div v-if="vaizdas(grupe, n)" class="relative min-h-60 md:min-h-80">
                <div v-if="arTelefonas(vaizdas(grupe, n)!)" class="absolute inset-x-0 top-2 bottom-0 mx-auto w-52 overflow-hidden rounded-t-[2rem] border-[7px] border-b-0 border-ink bg-white md:top-8"><Nuotrauka :name="vaizdas(grupe, n)!" alt="" sizes="210px" class="w-full" /></div>
                <div v-else class="absolute top-2 right-0 bottom-0 left-7 overflow-hidden rounded-tl-2xl bg-white shadow-ekranas md:top-8 md:left-2"><Nuotrauka :name="tikLangas(vaizdas(grupe, n)!)" alt="" sizes="700px" :class="['h-auto max-w-none', tikLangas(vaizdas(grupe, n)!) === vaizdas(grupe, n) ? 'w-[190%]' : 'w-[125%]']" /></div>
              </div>
            </NuxtLink>
          </li>
        </ul>
      </section>
      </div>
    </section>
  </div>
</template>
