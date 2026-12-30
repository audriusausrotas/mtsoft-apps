<script setup lang="ts">
import { instrukcijos } from '~/duomenys/instrukcijos'
import { moduliai } from '~/duomenys/moduliai'

usePuslapis('Audrius Aušrotas – verslo valdymo sistemos gamybos ir montavimo įmonėms', 'Sąmata, brėžinys, gamyba ir montavimo grafikas vienoje sistemoje, kuri pritaikoma jūsų įmonei.')
const kadrai = ['samata-1', 'samata-4', 'samata-5', 'samata-6', 'samata-7', 'samata-9'].map((img) => ({ img, alt: 'Tvoros sąmatos skaičiavimas' }))
const kadras = ref(4)
</script>

<template>
  <div>
    <section class="relative isolate overflow-hidden bg-[radial-gradient(900px_700px_at_78%_45%,#b9cfff_0,#dbe7ff_45%,#eef4ff_100%)]">
      <div class="wrap grid min-h-[min(860px,100svh)] items-center pt-28 pb-10 lg:grid-cols-[1fr_1.15fr] lg:pt-28">
        <div class="relative z-10">
          <h1 class="didelis max-w-[11ch]">Visas užsakymas vienoje vietoje</h1>
          <p class="mt-6 max-w-md text-xl text-[#33446b]">Sąmata, brėžinys, gamyba ir montavimo grafikas vienoje sistemoje, kuri pritaikoma jūsų įmonei.</p>
          <p class="mt-8 flex flex-wrap gap-3">
            <NuxtLink to="/platforma" class="btn">Pamatyti Platformą</NuxtLink>
            <NuxtLink to="/projektai" class="btn btn-balta">Kiti darbai</NuxtLink>
          </p>
        </div>
        <Sluoksniai class="mx-auto mt-14 -mb-6 w-[88%] [--gylis:0.45] sm:w-[34rem] lg:m-0 lg:ml-[7vw] lg:w-[min(52vw,760px)] lg:[--gylis:0.9]" />
      </div>
    </section>

    <section class="wrap pt-24 sm:pt-32">
      <h2 class="antraste max-w-3xl">Matmenis suvedate kartą. Toliau jie keliauja patys.</h2>
      <p class="ivadas mt-5">Tie patys skaičiai pasiekia klientą, cechą, sandėlį ir brigadą.</p>
      <div class="mt-12 grid gap-5 lg:grid-cols-12">
        <NuxtLink to="/platforma/offers" class="group grid overflow-hidden rounded-[28px] bg-blue p-7 text-white sm:grid-cols-[1fr_auto] sm:gap-8 sm:p-10 sm:pb-0 lg:col-span-7">
          <div>
            <h3 class="text-3xl leading-tight font-semibold tracking-tight">Klientas patvirtina telefone</h3>
            <p class="mt-3 max-w-xs text-[#d5e0ff]">Atsidaro nuorodą, pasižiūri ir paspaudžia. Registruotis nereikia, o projekto būsena pasikeičia pati.</p>
          </div>
          <div class="mx-auto mt-8 -mb-7 h-80 w-60 self-end overflow-hidden rounded-t-[2.2rem] border-8 border-b-0 border-ink bg-white transition-transform duration-300 ease-out sm:mt-0 sm:mb-0 sm:h-[25rem] [@media(hover:hover)]:group-hover:-translate-y-2">
            <Nuotrauka name="klientas-2" alt="Pasiūlymas telefone su mygtuku „Patvirtinti pasiūlymą“" sizes="240px" class="h-auto w-full" />
          </div>
        </NuxtLink>
        <NuxtLink to="/platforma/gatedrawings" class="group flex flex-col overflow-hidden rounded-[28px] bg-light p-7 pb-0 sm:p-10 sm:pb-0 lg:col-span-5">
          <h3 class="text-3xl leading-tight font-semibold tracking-tight">Brėžinys nusibraižo pats</h3>
          <p class="mt-3 max-w-sm text-mute">Įvedate tarpą ir aukštį, gaunate pjaustymo sąrašą ir DXF failą.</p>
          <div class="mt-8 h-44 overflow-hidden rounded-t-2xl sm:mt-auto sm:h-72 bg-white shadow-ekranas">
            <Nuotrauka name="vartai-2" alt="Stumdomų vartų brėžinys su matmenimis" sizes="(min-width: 1024px) 760px, 170vw" class="h-auto w-[165%] max-w-none -translate-y-[22%] transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:-translate-y-[24%]" />
          </div>
        </NuxtLink>
        <NuxtLink to="/platforma/installation" class="group flex flex-col overflow-hidden rounded-[28px] bg-peach p-7 pb-0 sm:p-10 sm:pb-0 lg:col-span-5">
          <h3 class="text-3xl leading-tight font-semibold tracking-tight">Brigada mato tik savo darbus</h3>
          <p class="mt-3 mb-8 max-w-sm text-clay">Adresas, navigacija ir kliento numeris. Kainų nėra.</p>
          <div class="mx-auto mt-auto h-80 w-60 overflow-hidden rounded-t-[2.2rem] border-8 border-b-0 border-ink bg-white transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:-translate-y-1.5">
            <Nuotrauka name="montuotojas-1" alt="Brigados darbai telefone" sizes="240px" class="h-auto w-full" />
          </div>
        </NuxtLink>
        <NuxtLink to="/platforma/schedule" class="group flex flex-col overflow-hidden rounded-[28px] bg-sky p-7 pr-0 pb-0 sm:p-10 sm:pr-0 sm:pb-0 lg:col-span-7">
          <h3 class="text-3xl leading-tight font-semibold tracking-tight">Savaitė matoma iš karto</h3>
          <p class="mt-3 mb-8 max-w-sm pr-6 text-[#3c5185]">Kas, kur ir kada dirba. Įdėjus darbą į dieną, brigada jį mato telefone.</p>
          <div class="mt-auto h-52 overflow-hidden rounded-tl-2xl sm:h-80 bg-white shadow-ekranas">
            <Nuotrauka name="grafikas-5" alt="Dviejų brigadų ir cecho grafikas" sizes="(min-width: 1024px) 800px, 130vw" class="h-auto w-[125%] max-w-none -translate-y-[12%] transition-transform duration-300 ease-out lg:w-full [@media(hover:hover)]:group-hover:-translate-y-[14%]" />
          </div>
        </NuxtLink>
      </div>
    </section>

    <section class="wrap pt-24 sm:pt-32">
      <div class="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.9fr]">
        <div>
          <h2 class="antraste">Renkatės tik tai, ko reikia</h2>
          <p class="ivadas mt-5">Sistema sudėta iš modulių. Vienai įmonei užtenka sąmatų ir sutarčių, kitai reikia viso cecho.</p>
          <NuxtLink to="/platforma" class="btn mt-8">Visi moduliai</NuxtLink>
        </div>
        <ul class="flex flex-wrap content-start gap-x-6 gap-y-1.5 text-xl font-semibold tracking-tight sm:text-2xl">
          <li v-for="(item, n) in moduliai" :key="item.id" :class="n > 15 ? 'max-sm:hidden' : ''"><NuxtLink :to="`/platforma/${item.id}`" class="text-mute transition-colors duration-200 hover:text-blue">{{ item.title }}</NuxtLink></li>
        </ul>
      </div>
    </section>

    <section class="wrap pt-24 sm:pt-32">
      <div class="grid items-center gap-10 rounded-[28px] bg-light p-6 sm:p-10 lg:grid-cols-[1fr_1.5fr] lg:gap-14 lg:p-14">
        <div>
          <h2 class="antraste">Kur ką spausti, parodyta paveikslėliuose</h2>
          <p class="ivadas mt-5">{{ kiek(instrukcijos.length, 'instrukcija', 'instrukcijos', 'instrukcijų') }} biurui, cechui ir montuotojams. Atsidarote savo darbą ir sekate žingsnius.</p>
          <p class="mt-8 flex flex-wrap gap-3">
            <NuxtLink to="/instrukcijos/samata" class="btn">Kaip paskaičiuoti sąmatą</NuxtLink>
            <NuxtLink to="/instrukcijos" class="btn btn-balta">Visos</NuxtLink>
          </p>
        </div>
        <button type="button" class="block w-full overflow-hidden rounded-2xl shadow-ekranas" aria-label="Rodyti kitą žingsnį" @click="kadras = (kadras + 1) % kadrai.length">
          <Kadras :kadrai="kadrai" :rodomas="kadras" :mastelis="1.8" />
        </button>
      </div>
    </section>

    <section class="wrap grid gap-x-16 gap-y-6 pt-24 sm:pt-32 lg:grid-cols-[1.3fr_1fr]">
      <h2 class="antraste">Pats kasdien dirbu su tuo, ką sukūriau</h2>
      <div>
        <p class="ivadas">Sistema gimė gamybos įmonėje, kur jos trūko, ir auga iš kasdienio darbo: nepatogumus pastebiu pirmas.</p>
        <p class="mt-6"><NuxtLink to="/apie" class="nuoroda">Kaip kuriu sistemas</NuxtLink></p>
      </div>
    </section>
  </div>
</template>
