<script setup lang="ts">
// Vieno užsakymo kelias: slenkant tekstą, šalia keičiasi sistemos langas
const zingsniai = [
  { img: 'uzklausa-3', title: 'Paskambina klientas', text: 'Užklausą užrašote arba ji ateina iš tinklapio. Vienu mygtuku ji tampa projektu.' },
  { img: 'samata-8', title: 'Suskaičiuojate sąmatą', text: 'Įvedate ilgį, aukštį ir vartus. Medžiagas, darbus, savikainą ir pelną suskaičiuoja sistema.' },
  { img: 'klientas-2', title: 'Klientas patvirtina', text: 'Pasiūlymą atsidaro telefone. Patvirtinus projekto būsena pasikeičia.' },
  { img: 'vartai-5', title: 'Paruošiate brėžinius', text: 'Vartai nubraižomi pagal tuos pačius matmenis, su pjaustymo sąrašu gamybai.' },
  { img: 'cechas-4', title: 'Perduodate į gamybą', text: 'Planšetėje matyti, kas išpjauta ir kiek liko. Biuras tai mato tuo pačiu metu.' },
  { img: 't-grafikas', title: 'Suplanuojate montavimą', text: 'Įdedate darbą brigadai į dieną, ir jis atsiranda jos telefone.' },
  { img: 'montuotojas-3', title: 'Brigada sumontuoja', text: 'Pažymi atliktus darbus ir įkelia nuotraukas tiesiai iš objekto.' },
  { img: 'saskaita-5', title: 'Išsiunčiate dokumentus', text: 'Sutartis, sąskaita, aktas ir garantija užpildomi iš projekto.' },
]
const n = ref(0)
const punktai = useTemplateRef<HTMLElement[]>('punktai')
let stebetojas: IntersectionObserver | undefined
onMounted(() => {
  stebetojas = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && (n.value = Number((entry.target as HTMLElement).dataset.n))), { rootMargin: '-48% 0px -48% 0px' })
  punktai.value?.forEach((item) => stebetojas?.observe(item))
})
onBeforeUnmount(() => stebetojas?.disconnect())
</script>

<template>
  <div class="grid gap-x-14 lg:grid-cols-[1fr_1.7fr]">
    <ol class="space-y-14 lg:space-y-0 lg:py-[16vh]">
      <li v-for="(item, i) in zingsniai" :key="item.img" ref="punktai" :data-n="i" :class="['transition-opacity duration-300 lg:flex lg:min-h-[46vh] lg:flex-col lg:justify-center', i === n ? '' : 'lg:opacity-30']">
        <h3 class="text-3xl leading-tight font-semibold tracking-tight">{{ item.title }}</h3>
        <p class="mt-3 max-w-md text-lg text-mute">{{ item.text }}</p>
        <div class="mt-6 rounded-[28px] bg-sky p-5 lg:hidden"><Ekranas :name="item.img" :alt="item.title" /></div>
      </li>
    </ol>
    <div class="hidden lg:block">
      <div class="sticky top-24 grid h-[calc(100dvh-8rem)] max-h-[760px] place-items-center rounded-[28px] bg-[radial-gradient(700px_500px_at_70%_35%,var(--color-glow)_0,var(--color-haze)_55%,var(--color-mist)_100%)] p-8">
        <div v-for="(item, i) in zingsniai" :key="item.img" :class="['col-start-1 row-start-1 w-full transition-[opacity,transform] duration-500 ease-out motion-reduce:transform-none', i === n ? '' : 'pointer-events-none opacity-0', i > n ? 'translate-y-10' : i < n ? '-translate-y-6 scale-[0.97]' : '']" :aria-hidden="i !== n">
          <Ekranas :name="item.img" :alt="item.title" :tabindex="i === n ? 0 : -1" />
        </div>
      </div>
    </div>
  </div>
</template>
