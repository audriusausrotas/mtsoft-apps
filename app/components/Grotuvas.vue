<script setup lang="ts">
// Instrukcija: kairėje žingsniai, dešinėje ekranas, kuris pats priartėja prie reikiamos vietos. Telefone – žingsnis ir jo vaizdas vienas po kito.
import type { Zingsnis } from '~/duomenys/instrukcijos'

const props = defineProps<{ zingsniai: Zingsnis[] }>()
const n = ref(0)
const groja = ref(false)
const kadrai = computed(() => props.zingsniai.map(({ img, title }) => ({ img, alt: title })))
const telefonas = computed(() => arTelefonas(props.zingsniai[0]?.img ?? ''))
const didinimas = useDidinimas()
const eiti = (kur: number) => {
  n.value = Math.min(props.zingsniai.length - 1, Math.max(0, kur))
  history.replaceState(history.state, '', `#${n.value + 1}`)
}
const ranka = (kur: number) => {
  groja.value = false
  eiti(kur)
}
const groti = () => {
  if (!groja.value && n.value === props.zingsniai.length - 1) eiti(0)
  groja.value = !groja.value
}
const klavisas = (event: KeyboardEvent) => {
  if (didinimas.value || event.altKey || event.ctrlKey || event.metaKey || (event.target as HTMLElement).closest('input, textarea')) return
  if (event.key === 'ArrowRight') ranka(n.value + 1)
  if (event.key === 'ArrowLeft') ranka(n.value - 1)
}
let laikmatis: ReturnType<typeof setInterval> | undefined
watch(groja, (value) => {
  clearInterval(laikmatis)
  if (value) laikmatis = setInterval(() => (n.value === props.zingsniai.length - 1 ? (groja.value = false) : eiti(n.value + 1)), 3600)
})
const isAdreso = () => {
  const kelintas = Number(location.hash.slice(1))
  if (kelintas >= 1 && kelintas <= props.zingsniai.length) n.value = kelintas - 1
}
onMounted(() => {
  isAdreso()
  addEventListener('hashchange', isAdreso)
  addEventListener('keydown', klavisas)
})
onBeforeUnmount(() => {
  clearInterval(laikmatis)
  removeEventListener('hashchange', isAdreso)
  removeEventListener('keydown', klavisas)
})
</script>

<template>
  <div class="grid gap-x-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,25rem)_minmax(0,1fr)]">
    <ol class="space-y-10 lg:space-y-1">
      <li v-for="(item, i) in zingsniai" :id="String(i + 1)" :key="i">
        <div :class="['relative lg:rounded-2xl lg:px-4 lg:py-3 lg:transition-colors lg:duration-200', i === n ? 'lg:bg-sky' : 'lg:hover:bg-light']">
          <h2 class="flex gap-4 text-lg leading-snug font-semibold">
            <span :class="['grid size-8 shrink-0 place-items-center rounded-full bg-akcentas text-base text-white tabular-nums lg:transition-colors', i === n ? '' : 'lg:bg-light lg:text-mute']">{{ i + 1 }}</span>
            <span class="pt-0.5 lg:hidden">{{ item.title }}</span>
            <button type="button" class="hidden pt-0.5 text-left after:absolute after:inset-0 lg:block" :aria-current="i === n ? 'step' : undefined" @click="ranka(i)">{{ item.title }}</button>
          </h2>
          <div v-if="item.text" :class="['grid transition-[grid-template-rows] duration-250 ease-out', i === n ? 'lg:grid-rows-[1fr]' : 'lg:grid-rows-[0fr]']">
            <p :class="['overflow-hidden pl-12 text-mute transition-opacity duration-200', i === n ? 'lg:text-ink/80' : 'lg:opacity-0']"><span class="block pt-1">{{ item.text }}</span></p>
          </div>
        </div>
        <button type="button" class="mt-4 block w-full lg:hidden" :aria-label="`Padidinti: ${item.title}`" @click="didinimas = { name: item.img, alt: item.title }">
          <Kadras :kadrai="[{ img: item.img, alt: item.title }]" :mastelis="telefonas ? 1.3 : 2.3" sizes="220vw" :class="telefonas ? 'mx-auto max-w-64 rounded-[2rem] border-8 border-ink' : 'rounded-2xl ring-1 ring-line'" />
        </button>
      </li>
    </ol>

    <div class="hidden lg:block">
      <div class="sticky top-24 overflow-hidden rounded-[28px] bg-sky">
        <div class="bg-ink text-white">
          <div class="flex items-center gap-2 p-3">
            <button type="button" class="btn btn-tamsi pl-4 max-xl:pr-4" @click="groti">
              <svg viewBox="0 0 24 24" class="size-5 shrink-0" fill="currentColor" aria-hidden="true"><path :d="groja ? 'M7 5h3.500v14H7zM13.500 5H17v14h-3.500z' : 'M8 5v14l11-7z'" /></svg>
              {{ groja ? 'Stabdyti rodymą' : 'Rodyti automatiškai' }}
            </button>
            <p class="ml-auto pr-3 whitespace-nowrap text-onink tabular-nums" aria-live="polite">{{ n + 1 }} iš {{ zingsniai.length }}</p>
            <button type="button" class="btn btn-tamsi max-xl:px-4" :disabled="n === 0" @click="ranka(n - 1)">Atgal</button>
            <button type="button" class="btn max-xl:px-4" :disabled="n === zingsniai.length - 1" @click="ranka(n + 1)">Toliau</button>
          </div>
          <div class="flex gap-1 px-4 pb-3" aria-hidden="true">
            <span v-for="(_, i) in zingsniai" :key="i" class="h-1 flex-1 overflow-hidden rounded-full bg-white/18">
              <i v-if="i <= n" :key="`${groja}`" :class="['block h-full rounded-full bg-org', groja && i === n ? 'eiga' : '']" />
            </span>
          </div>
        </div>
        <div :class="telefonas ? 'grid place-items-center py-6' : 'p-5'">
          <button type="button" :class="['block cursor-zoom-in overflow-hidden shadow-ekranas', telefonas ? 'w-[min(19rem,calc((100dvh-20rem)*0.46))] rounded-[2.2rem] border-8 border-ink' : 'mx-auto w-[min(100%,calc((100dvh-17rem)*1.6))] rounded-2xl']" :aria-label="`Padidinti: ${zingsniai[n]?.title}`" @click="didinimas = { name: zingsniai[n]!.img, alt: zingsniai[n]!.title }">
            <Kadras :kadrai="kadrai" :rodomas="n" :priartinti="!telefonas" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
