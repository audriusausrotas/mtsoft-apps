<script setup lang="ts">
import { as } from '~/duomenys/as'

usePuslapis('Apie mane – Audrius Aušrotas', 'Programuoju verslo valdymo sistemas gamybos ir montavimo įmonėms: nuo pirmo pokalbio iki kasdienės priežiūros.')
const eiga = [
  { title: 'Išklausau', text: 'Išsiaiškinu, kaip jūsų įmonėje vyksta darbas: nuo kliento užklausos iki atlikto užsakymo. Kartu randame, kur gaištamas laikas ir ką verta automatizuoti.' },
  { title: 'Pritaikau', text: 'Sistemą paruošiu pagal jūsų veiklą: įjungiu reikalingus modulius, sudedu jūsų kainas, rekvizitus ir spalvas. Ko trūksta, suprogramuoju.' },
  { title: 'Parodau', text: 'Pamatote ne skaidres, o jau veikiančią sistemą testavimo aplinkoje. Išbandote ją su savo darbų pavyzdžiais ir pasakote, ką dar pakeisti.' },
  { title: 'Prižiūriu', text: 'Visa priežiūra – mano: rūpinuosi privačiu VPS serveriu, diegiu atnaujinimus, atnaujinu projekto paketus ir darau atsargines kopijas. Jums lieka tik dirbti.' },
  { title: 'Saugau duomenis', text: 'Pagal BDAR esu jūsų duomenų tvarkytojas: atsakau už jų saugumą serveryje ir naudoju juos tik jūsų sistemai.' },
]
const moku = [
  { title: 'Kasdien', text: 'TypeScript, Vue, Nuxt, Go, PostgreSQL, Node.js, Tailwind CSS' },
  { title: 'Dirbtinis intelektas', text: 'Claude API, OpenAI API, agentai su įrankiais' },
  { title: 'Telefonams', text: 'Capacitor, „Android“, Bluetooth įrenginiai' },
  { title: 'Serveriai', text: 'Linux, Caddy, GitHub Actions, atsarginės kopijos ir stebėjimas' },
]
</script>

<template>
  <div>
    <header class="bg-[linear-gradient(var(--color-sky),#fff)] pt-32 pb-12 sm:pt-40 sm:pb-16">
      <div class="wrap grid gap-x-20 gap-y-8 lg:grid-cols-[auto_1fr] lg:items-end">
        <div>
          <h1 class="didelis lg:whitespace-nowrap">Kuriu sistemas, <br>kurios taupo laiką</h1>
          <p class="mt-6 max-w-md text-2xl leading-snug text-balance font-semibold tracking-tight">Mažiau rankinio darbo, mažiau klaidų ir didesnis darbuotojų produktyvumas.</p>
        </div>
        <div class="max-w-xl space-y-4 text-lg text-onsky">
          <p>Pirmą įrankį susikūriau sau, kad palengvinčiau savo darbą. Jis išaugo į sistemą, o sistema – į visą platformą InoSoft.</p>
          <p>Viską kuriu iš savo patirties, o ne iš nuogirdų. Pats kasdien dirbu su tuo, ką sukūriau, todėl matau, ko trūksta ir ką galima pagreitinti, supaprastinti ar patobulinti.</p>
        </div>
      </div>
    </header>

    <section class="wrap pt-16">
      <h2 class="antraste">Nuo pokalbio iki veikiančios sistemos</h2>
      <ol class="mt-10">
        <li v-for="item in eiga" :key="item.title" class="grid gap-x-10 gap-y-1 border-t border-line py-7 md:grid-cols-[1fr_1.6fr]">
          <h3 class="text-2xl font-semibold tracking-tight">{{ item.title }}</h3>
          <p class="text-lg text-mute">{{ item.text }}</p>
        </li>
      </ol>
    </section>

    <section class="wrap pt-20 sm:pt-28">
      <div class="rounded-[28px] bg-ink p-8 text-white sm:p-14">
        <h2 class="antraste">Su kuo dirbu</h2>
        <dl class="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          <div v-for="item in moku" :key="item.title">
            <dt class="text-xl font-semibold">{{ item.title }}</dt>
            <dd class="mt-1.5 text-onink">{{ item.text }}</dd>
          </div>
        </dl>
      </div>
      <p class="mt-10 flex flex-wrap gap-x-8 gap-y-3"><NuxtLink to="/projektai" class="nuoroda">Mano projektai</NuxtLink><a :href="as.linkedin" target="_blank" rel="noopener" class="nuoroda">LinkedIn</a></p>
    </section>
  </div>
</template>
