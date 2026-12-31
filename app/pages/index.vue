<script setup lang="ts">
import { instrukcijos } from '~/duomenys/instrukcijos'

usePuslapis('InoSoft – įmonės valdymo sistema: sąmatos, gamyba, grafikai', 'Mažiau darbo, mažiau klaidų ir daugiau laiko klientams: sąmatos per kelias sekundes, pasiūlymai, užsakymai, gamyba ir darbų grafikai vienoje vietoje.', 'InoSoft – įmonės valdymo sistema')
const kadrai = ['i-samata-2', 'i-samata-6', 'i-samata-7', 'i-samata-10', 'i-samata-13', 'i-samata-16'].map((img) => ({ img, alt: 'Tvoros sąmatos skaičiavimas' }))
const kadras = ref(4)

const veiklos = [
  { title: 'Tvoros ir vartai', img: 't-samata', text: 'Įvedate ilgį, aukštį ir vartų vietą. Stulpus, laikiklius, automatiką, betonavimą ir transportą sistema suskaičiuoja pati.' },
  { title: 'Saulės elektrinės', img: 'saule-sarasas', text: 'Įvedate metinį suvartojimą. Sistema parenka modulius, inverterį ir kaupiklį, suskaičiuoja tvirtinimus, kabelius ir darbus.' },
  { title: 'Jūsų veikla', text: 'Parodote, ką ir kaip skaičiuojate dabar, o skaičiuoklė pritaikoma jūsų gaminiams, kainoms ir darbams.' },
]
const veikla = ref(0)

// Pagrindiniai moduliai pradžiai; visas sąrašas – puslapyje „InoSoft“
const pagrindiniai = [
  { id: 'calculator', title: 'Sąmatų skaičiuoklės', text: 'Pagal jūsų veiklos sritį' },
  { id: 'offers', title: 'Pasiūlymai klientams', text: 'Peržiūra ir patvirtinimas internetu' },
  { id: 'projects', title: 'Projektų valdymas', text: 'Visa užsakymo informacija vienoje vietoje' },
  { id: 'contracts', title: 'Sutartys ir sąskaitos', text: 'Užpildomos iš projekto duomenų' },
  { id: 'orders', title: 'Medžiagų užsakymai', text: 'Tiesiai iš sąmatos tiekėjui' },
  { id: 'gatedrawings', title: 'Brėžiniai', text: 'Su pjaustymo sąrašu gamybai' },
  { id: 'fenceproduction', title: 'Gamybos valdymas', text: 'Kas pagaminta ir kiek liko' },
  { id: 'schedule', title: 'Darbų grafikas', text: 'Brigados, gamyba ir transportas' },
  { id: 'installation', title: 'Montavimas', text: 'Objekto informacija brigados telefone' },
  { id: 'warehouse', title: 'Sandėlis ir transportas', text: 'Ką vežti ir kas jau pristatyta' },
  { id: 'reports', title: 'Ataskaitos', text: 'Apyvarta, pelnas ir marža' },
  { id: 'website', title: 'Tinklapio valdymas', text: 'Tekstus ir nuotraukas keičiate patys' },
  { id: 'inbox', title: 'DI sąmatų skaičiavimas', text: 'Sąmata tiesiai iš kliento užklausos' },
  { id: 'inbox', title: 'DI atsakymai klientams', text: 'Atsakymą parengia dirbtinis intelektas' },
  { id: 'fbposts', title: 'DI reklamos įrašai', text: 'Tekstas ir vaizdas iš darbų nuotraukų' },
]
</script>

<template>
  <div>
    <section class="relative isolate overflow-hidden bg-[radial-gradient(900px_700px_at_78%_45%,var(--color-glow)_0,var(--color-haze)_45%,var(--color-mist)_100%)]">
      <div class="wrap grid min-h-[min(860px,100svh)] items-center pt-28 pb-10 lg:grid-cols-[1fr_1.15fr] lg:pt-28">
        <div class="relative z-10">
          <h1 class="didelis lg:whitespace-nowrap">Visos įmonės <br class="max-lg:hidden">valdymas <br class="max-lg:hidden">vienoje <br class="max-lg:hidden">vietoje</h1>
          <p class="mt-6 max-w-md text-2xl leading-snug font-semibold tracking-tight">Mažiau darbo, mažiau klaidų ir daugiau laiko klientams.</p>
          <p class="mt-4 max-w-md text-lg text-onsky">Sąmatos, pasiūlymai, medžiagų užsakymai, gamyba ir darbų grafikai vienoje sistemoje. Tai, kas užimdavo valandas, padaroma vienu mygtuko paspaudimu.</p>
          <p class="mt-8 flex flex-wrap gap-3">
            <NuxtLink to="/inosoft" class="btn">Pamatyti InoSoft</NuxtLink>
            <a href="#kontaktai" class="btn btn-balta">Susisiekti</a>
          </p>
        </div>
        <Sluoksniai class="mx-auto mt-24 -mb-6 w-[88%] [--gylis:0.45] sm:w-[34rem] lg:m-0 lg:ml-[7vw] lg:w-[min(52vw,760px)] lg:[--gylis:0.9]" />
      </div>
    </section>

    <section class="wrap pt-24 sm:pt-32">
      <h2 class="antraste max-w-3xl">Viską padarote vienu paspaudimu</h2>
      <p class="ivadas mt-5">Sąmatą, pasiūlymą, užsakymą ar brėžinį parengiate per akimirką, be perrašinėjimo iš vienos vietos į kitą.</p>

      <div class="mt-12 grid gap-5 lg:grid-cols-12">
        <NuxtLink to="/inosoft/calculator" class="group flex flex-col overflow-hidden rounded-[28px] bg-ink p-7 pr-0 pb-0 text-white sm:p-10 sm:pr-0 sm:pb-0 lg:col-span-7">
          <h3 class="pr-6 text-3xl leading-tight font-semibold tracking-tight">Sąmata per kelias sekundes</h3>
          <p class="mt-3 mb-8 max-w-lg pr-7 text-onink">Įvedate matmenis ir spaudžiate „Skaičiuoti sąmatą“: medžiagos, darbai, savikaina ir pelnas jau suskaičiuoti. Sąmatą galite bet kada redaguoti arba nukopijuoti panašiam užsakymui.</p>
          <div class="mt-auto h-72 overflow-hidden rounded-tl-2xl bg-white shadow-ekranas sm:h-[24rem]">
            <Nuotrauka name="samata-sarasas" alt="Sąmatos medžiagų sąrašas su kiekiais, kainomis ir savikaina" sizes="(min-width: 1024px) 860px, 190vw" class="h-auto w-[190%] max-w-none transition-transform duration-300 ease-out sm:w-[128%] lg:w-[150%] xl:w-[128%] [@media(hover:hover)]:group-hover:-translate-y-[2%]" />
          </div>
        </NuxtLink>
        <NuxtLink to="/inosoft/offers" class="group flex flex-col overflow-hidden rounded-[28px] bg-peach p-7 pb-0 sm:p-10 sm:pb-0 lg:col-span-5">
          <h3 class="text-3xl leading-tight font-semibold tracking-tight">Pasiūlymas klientui vienu mygtuku</h3>
          <p class="mt-3 mb-8 max-w-sm text-clay">Klientas gauna nuorodą, peržiūri pasiūlymą ir iš karto jį patvirtina.</p>
          <div class="mx-auto mt-auto h-80 w-60 overflow-hidden rounded-t-[2.2rem] border-8 border-b-0 border-ink bg-white transition-transform duration-300 ease-out sm:h-[24rem] [@media(hover:hover)]:group-hover:-translate-y-1.5">
            <Nuotrauka name="klientas-2" alt="Pasiūlymas klientui su mygtuku „Patvirtinti pasiūlymą“" sizes="240px" class="h-auto w-full" />
          </div>
        </NuxtLink>
        <NuxtLink to="/inosoft/schedule" class="group grid overflow-hidden rounded-[28px] bg-light p-7 pr-0 pb-0 sm:p-10 sm:pr-0 sm:pb-0 lg:col-span-12 lg:grid-cols-[1fr_2fr] lg:gap-10">
          <div class="pr-7 pb-8 lg:self-center lg:pr-0 lg:pb-10">
            <h3 class="text-3xl leading-tight font-semibold tracking-tight">Aiškus grafikas kiekvienam darbuotojui</h3>
            <p class="mt-3 max-w-md text-mute">Darbus brigadoms ir gamybai sudėliojate viename lange. Kiekvienas darbuotojas prisijungia prie savo paskyros ir mato jam skirtus darbus.</p>
          </div>
          <div class="relative h-64 sm:h-[22rem]">
            <div class="absolute inset-0 left-10 overflow-hidden rounded-tl-2xl bg-[#f0f0f0] shadow-ekranas ring-1 ring-ink/10 sm:left-24">
              <Nuotrauka name="t-savaite" alt="Dviejų brigadų ir gamybos grafikas" sizes="(min-width: 1024px) 760px, 170vw" class="h-auto w-[190%] max-w-none -translate-y-[11%] sm:w-[125%] lg:w-[155%] xl:w-full" />
            </div>
            <div class="absolute bottom-0 left-0 h-52 w-32 overflow-hidden rounded-t-[1.4rem] border-[5px] border-b-0 border-ink bg-white transition-transform duration-300 ease-out sm:h-80 sm:w-48 sm:rounded-t-[2rem] sm:border-[7px] sm:border-b-0 [@media(hover:hover)]:group-hover:-translate-y-1.5">
              <Nuotrauka name="t-telefonas" alt="Brigados darbai telefone" sizes="200px" class="h-auto w-full" />
            </div>
          </div>
        </NuxtLink>
        <NuxtLink to="/inosoft/fenceproduction" class="group flex flex-col overflow-hidden rounded-[28px] bg-peach p-7 pr-0 pb-0 sm:p-10 sm:pr-0 sm:pb-0 lg:col-span-7">
          <h3 class="pr-6 text-3xl leading-tight font-semibold tracking-tight">Gamyba matoma realiu laiku</h3>
          <p class="mt-3 mb-8 max-w-lg pr-7 text-clay">Gamybos darbuotojai pažymi, ką padarė, o jūs iš karto matote, kas pagaminta ir kiek dar liko. Skambinti ir klausinėti nebereikia.</p>
          <div class="mt-auto h-64 overflow-hidden rounded-tl-2xl bg-white shadow-ekranas sm:h-80">
            <Nuotrauka name="gamyba-sarasas" alt="Gamybos lapas: kiek išpjauta, pagaminta ir kiek liko" sizes="(min-width: 1024px) 900px, 230vw" class="h-auto w-[240%] max-w-none transition-transform duration-300 ease-out sm:w-[135%] lg:w-[180%] xl:w-[135%] [@media(hover:hover)]:group-hover:-translate-y-[2%]" />
          </div>
        </NuxtLink>
        <NuxtLink to="/inosoft/orders" class="group flex flex-col overflow-hidden rounded-[28px] bg-ink p-7 pb-0 text-white sm:p-10 sm:pb-0 lg:col-span-5">
          <h3 class="text-3xl leading-tight font-semibold tracking-tight">Medžiagos užsakomos tiesiai iš sąmatos</h3>
          <p class="mt-3 mb-8 max-w-sm text-onink">Pažymite, ko reikia, ir spaudžiate „Užsakyti“. Laišką tiekėjui su kiekiais ir spalvomis parengia sistema.</p>
          <div class="mt-auto h-60 overflow-hidden rounded-t-2xl bg-white shadow-ekranas sm:h-72">
            <Nuotrauka name="medziagos-2-langas" alt="Medžiagų užsakymo langas su pažymėtomis sąmatos eilutėmis" sizes="(min-width: 1024px) 460px, 100vw" class="h-auto w-full transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:-translate-y-[2%]" />
          </div>
        </NuxtLink>
        <NuxtLink to="/inosoft/gatedrawings" class="group grid overflow-hidden rounded-[28px] bg-light p-7 pr-0 pb-0 sm:p-10 sm:pr-0 sm:pb-0 lg:col-span-12 lg:grid-cols-[1fr_2fr] lg:gap-10">
          <div class="pr-7 pb-8 lg:self-center lg:pr-0 lg:pb-10">
            <h3 class="text-3xl leading-tight font-semibold tracking-tight">Vartų brėžinys vienu mygtuku</h3>
            <p class="mt-3 max-w-md text-mute">Matmenys paimami iš sąmatos. Iš karto gaunate brėžinį su pjaustymo sąrašu, PDF ir DXF failus.</p>
          </div>
          <div class="h-56 overflow-hidden rounded-tl-2xl bg-white shadow-ekranas sm:h-72">
            <Nuotrauka name="vartai-2" alt="Stumdomų vartų brėžinys su matmenimis" sizes="(min-width: 1024px) 800px, 165vw" class="h-auto w-[165%] max-w-none -translate-y-[31%] transition-transform duration-300 ease-out sm:w-full lg:w-[125%] xl:w-full [@media(hover:hover)]:group-hover:-translate-y-[33%]" />
          </div>
        </NuxtLink>
      </div>
    </section>

    <section class="wrap pt-24 sm:pt-32">
      <div class="grid gap-x-16 gap-y-5 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <h2 class="antraste max-w-2xl">Universali skaičiuoklė, pritaikoma bet kokiai veiklai</h2>
        <p class="ivadas">Tvoros, vartai, žaliuzės, skardos gaminiai, saulės elektrinės. Skaičiuojama pagal jūsų kainas, medžiagas ir maržas.</p>
      </div>
      <div class="mt-10 grid gap-5 lg:grid-cols-[1fr_2fr]">
        <div class="flex flex-col gap-2" role="tablist" aria-label="Veiklos sritis">
          <button
            v-for="(item, n) in veiklos"
            :id="`veikla-${n}`"
            :key="item.title"
            type="button"
            role="tab"
            :aria-selected="n === veikla"
            aria-controls="veiklos-langas"
            :class="['rounded-[22px] px-6 py-5 text-left transition-colors duration-200', n === veikla ? 'bg-ink text-white' : 'bg-light hover:bg-sky']"
            @click="veikla = n"
          >
            <span class="block text-2xl font-semibold tracking-tight">{{ item.title }}</span>
            <span :class="['mt-1.5 block', n === veikla ? 'text-onink' : 'text-mute']">{{ item.text }}</span>
          </button>
        </div>
        <div id="veiklos-langas" role="tabpanel" :aria-labelledby="`veikla-${veikla}`" class="overflow-hidden rounded-[28px] bg-sky">
          <div v-if="veiklos[veikla]!.img" :key="veikla" class="h-full p-5 transition-opacity duration-250 ease-out sm:p-8 starting:opacity-0">
            <Ekranas :name="veiklos[veikla]!.img!" :alt="`Skaičiuoklė: ${veiklos[veikla]!.title}`" />
          </div>
          <div v-else class="flex h-full min-h-80 flex-col items-start justify-center p-8 transition-opacity duration-250 ease-out sm:p-14 starting:opacity-0">
            <p class="max-w-lg text-3xl leading-tight font-semibold tracking-tight">Jei jūsų darbą galima suskaičiuoti pagal taisykles, jį galima skaičiuoti vienu mygtuku.</p>
            <a href="#kontaktai" class="btn mt-8">Aptarti savo skaičiuoklę</a>
          </div>
        </div>
      </div>
    </section>

    <section class="wrap pt-24 sm:pt-32">
      <div class="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
        <div>
          <h2 class="antraste">Universali modulinė sistema</h2>
          <p class="ivadas mt-5">Įjungiate tik tuos modulius, kurių reikia jūsų įmonei. Įmonei augant, sistema auga kartu: naujas modulis įjungiamas nieko neperdiegiant.</p>
        </div>
        <NuxtLink to="/inosoft#moduliai" class="btn">Visi moduliai</NuxtLink>
      </div>
      <ul class="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="item in pagrindiniai" :key="item.title" class="border-t border-line">
          <NuxtLink :to="`/inosoft/${item.id}`" class="group block py-5">
            <span class="block text-xl font-semibold tracking-tight transition-colors duration-200 group-hover:text-akcentas">{{ item.title }}</span>
            <span class="mt-0.5 block text-mute">{{ item.text }}</span>
          </NuxtLink>
        </li>
      </ul>
      <div class="mt-6 flex flex-wrap items-center justify-between gap-x-14 gap-y-7 rounded-[28px] bg-ink p-8 text-white sm:p-12">
        <div>
          <h3 class="text-3xl leading-tight font-semibold tracking-tight">Modulis, sukurtas tik jūsų verslui</h3>
          <p class="mt-3 max-w-xl text-lg text-onink">Čia tik pagrindiniai moduliai, jų yra daugiau. O jei reikia to, ko dar nėra, sukursiu modulį pagal jūsų norus ir darbo eigą.</p>
        </div>
        <a href="#kontaktai" class="btn btn-balta">Aptarti savo modulį</a>
      </div>
    </section>

    <section class="wrap pt-24 sm:pt-32">
      <div class="grid items-center gap-10 rounded-[28px] bg-light p-6 sm:p-10 lg:grid-cols-[1fr_1.5fr] lg:gap-14 lg:p-14">
        <div>
          <h2 class="antraste">Išsamios vaizdinės instrukcijos</h2>
          <p class="ivadas mt-5">{{ kiek(instrukcijos.length, 'instrukcija', 'instrukcijos', 'instrukcijų') }} biurui, gamybai ir montuotojams. Kiekvienas veiksmas parodytas žingsnis po žingsnio, todėl naujam darbuotojui lengva pradėti.</p>
          <p class="mt-8"><NuxtLink to="/instrukcijos" class="btn">Peržiūrėti instrukcijas</NuxtLink></p>
        </div>
        <button type="button" class="block w-full overflow-hidden rounded-2xl shadow-ekranas" aria-label="Rodyti kitą žingsnį" @click="kadras = (kadras + 1) % kadrai.length">
          <Kadras :kadrai="kadrai" :rodomas="kadras" :mastelis="1.8" />
        </button>
      </div>
    </section>

    <section class="wrap grid gap-x-16 gap-y-6 pt-24 sm:pt-32 lg:grid-cols-[1.3fr_1fr]">
      <h2 class="antraste max-w-2xl">Sukurta taupyti jūsų laiką</h2>
      <div>
        <p class="ivadas">Su sistema kasdien dirba vadybininkai, projektų vadovai, gamybos darbuotojai ir montavimo brigados, prie jos jungiasi tiekėjai ir partneriai. Todėl viskas joje kuriama taip, kad reikėtų kuo mažiau paspaudimų.</p>
        <p class="mt-6"><NuxtLink to="/apie" class="nuoroda">Kaip sistema pritaikoma jūsų įmonei</NuxtLink></p>
      </div>
    </section>
  </div>
</template>
