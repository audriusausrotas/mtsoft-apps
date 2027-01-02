<script setup lang="ts">
import { as } from '~/duomenys/as'

usePuslapis('Apie mane – Audrius Aušrotas', 'Kuriu sistemas, kurios taupo laiką: pasikartojantis darbas padaromas vienu mygtuko paspaudimu ir lieka mažiau vietos klaidoms.')
const eiga = [
  { title: 'Išklausau', text: 'Išsiaiškinu, kaip jūsų įmonėje vyksta darbas: nuo kliento užklausos iki atlikto užsakymo. Kartu randame, kur gaištamas laikas ir ką verta automatizuoti.' },
  { title: 'Pritaikau', text: 'Sistemą paruošiu pagal jūsų veiklą: įjungiu reikalingus modulius, sudedu jūsų kainas, rekvizitus ir spalvas. Ko trūksta, suprogramuoju.' },
  { title: 'Parodau', text: 'Pamatote ne skaidres, o jau veikiančią sistemą testavimo aplinkoje. Išbandote ją su savo darbų pavyzdžiais ir pasakote, ką dar pakeisti.' },
  { title: 'Prižiūriu', text: 'Privačiu serveriu, atnaujinimais ir atsarginėmis kopijomis rūpinuosi aš. Jums lieka tik dirbti.' },
  { title: 'Saugau duomenis', text: 'Pagal BDAR esu jūsų duomenų tvarkytojas: atsakau už jų saugumą serveryje ir naudoju juos tik jūsų sistemai.' },
]
const skirtumai = [
  { ranka: 'Tuos pačius duomenis perrašote kelis kartus', sistema: 'Įvedate vieną kartą, toliau jie užsipildo patys' },
  { ranka: 'Kiekius ir kainas skaičiuojate patys', sistema: 'Paspaudžiate mygtuką ir viskas suskaičiuota' },
  { ranka: 'Skambinate ir klausiate, kas jau padaryta', sistema: 'Visi iš karto mato tą patį' },
  { ranka: 'Klaidą pastebite, kai ji jau kainavo', sistema: 'Sistema perspėja, kol dar galima pataisyti' },
]
</script>

<template>
  <div>
    <header class="bg-[linear-gradient(var(--color-sky),#fff)] pt-32 pb-14 sm:pt-40 sm:pb-20">
      <div class="wrap">
        <h1 class="didelis">Kuriu sistemas, <br>kurios taupo laiką</h1>
        <div class="mt-8 grid gap-x-16 gap-y-6 sm:mt-10 lg:grid-cols-2">
          <p class="max-w-xl text-2xl leading-snug text-balance font-semibold tracking-tight">Esu Audrius Aušrotas. <br>Darbą, kuris kasdien kartojasi ir atima valandas, paverčiu vienu mygtuko paspaudimu.</p>
          <div class="max-w-xl space-y-4 text-lg text-onsky">
            <p>Nesvarbu, kuo užsiimate. Jei darbas kartojasi ir turi savo taisykles, jį galima automatizuoti.</p>
            <p>Pirmą įrankį susikūriau sau, kad palengvinčiau savo darbą. Jis išaugo į sistemą InoSoft. Pats kasdien su ja dirbu, todėl matau, ką dar galima supaprastinti.</p>
          </div>
        </div>
      </div>
    </header>

    <section class="wrap">
      <div class="rounded-[28px] bg-ink p-7 text-white sm:p-14">
        <h2 class="antraste max-w-3xl">Kuo mažiau rankinio darbo, tuo mažiau klaidų</h2>
        <ul class="mt-10 sm:mt-12">
          <li v-for="item in skirtumai" :key="item.ranka" class="grid gap-x-12 gap-y-1.5 border-t border-white/15 py-5 md:grid-cols-[1fr_1.25fr] md:items-center md:py-6">
            <p class="text-lg text-onink">{{ item.ranka }}</p>
            <p class="flex gap-3 text-xl leading-snug font-semibold tracking-tight sm:text-2xl"><svg viewBox="0 0 24 24" class="mt-[0.2em] size-[0.95em] shrink-0 text-org" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>{{ item.sistema }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="wrap pt-20 sm:pt-28">
      <h2 class="antraste">Nuo pokalbio iki veikiančios sistemos</h2>
      <ol class="mt-10">
        <li v-for="item in eiga" :key="item.title" class="grid gap-x-10 gap-y-1 border-t border-line py-7 md:grid-cols-[1fr_1.6fr]">
          <h3 class="text-2xl font-semibold tracking-tight">{{ item.title }}</h3>
          <p class="text-lg text-mute">{{ item.text }}</p>
        </li>
      </ol>
    </section>

    <section class="wrap pt-10">
      <p class="max-w-[70ch] text-mute">Programuoju su TypeScript, Vue, Nuxt, React, Next.js ir Go. Duomenims naudoju PostgreSQL ir MongoDB, dirbtiniam intelektui – „Claude“ ir „OpenAI“, telefonams – Capacitor.</p>
      <p class="mt-6 flex flex-wrap gap-x-8 gap-y-3"><NuxtLink to="/projektai" class="nuoroda">Mano projektai</NuxtLink><a :href="as.linkedin" target="_blank" rel="noopener" class="nuoroda">LinkedIn</a></p>
    </section>
  </div>
</template>
