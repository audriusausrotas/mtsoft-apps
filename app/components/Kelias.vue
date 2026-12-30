<script setup lang="ts">
import { etapai } from '~/duomenys/kelias'

// Vieno užsakymo kelias: slenkant žingsnius, šalia (telefone – viršuje) keičiasi sistemos langas
const visi = etapai.flatMap((etapas) => etapas.zingsniai)
const eile = etapai.map((_, e) => etapai.slice(0, e).reduce((suma, etapas) => suma + etapas.zingsniai.length, 0))
const n = ref(0)
// Kiti langai įkeliami tik priartėjus
const matyti = ref(new Set<number>())
watch(n, (i) => { matyti.value.add(i - 1).add(i).add(i + 1).add(i + 2) }, { immediate: true })

const dydis = (name: string) => {
  const { width = 16, height = 10 } = nuotraukosInfo(name) ?? {}
  return { '--santykis': width / height, '--daugiausia': `${Math.round(width * 0.66)}px` }
}
const rusis = (name: string) => (arTelefonas(name) ? 'telefonas' : name.endsWith('-langas') ? '' : 'platus')

const saknis = useTemplateRef<HTMLElement>('saknis')
let stebetojas: IntersectionObserver | undefined
let platu: MediaQueryList | undefined
const stebeti = () => {
  stebetojas?.disconnect()
  stebetojas = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && (n.value = Number((entry.target as HTMLElement).dataset.n))), { rootMargin: platu?.matches ? '-49% 0px -50% 0px' : '-64% 0px -35% 0px' })
  saknis.value?.querySelectorAll('[data-n]').forEach((item) => stebetojas?.observe(item))
}
// Pelės ratukas: vienas pasukimas – vienas žingsnis, kad nė vienas neprašoktų. Jutiklinis kilimėlis ir telefonas slenka įprastai.
let tikslas = -1 // žingsnis, prie kurio dabar slenkama
let kadras = 0
const vieta = (i: number) => {
  const { top, height } = saknis.value!.querySelector(`[data-n="${i}"]`)!.getBoundingClientRect()
  return Math.round(scrollY + top + height / 2 - innerHeight * 0.495)
}
const slinkti = (i: number) => {
  cancelAnimationFrame(kadras)
  tikslas = i
  const nuo = scrollY, iki = vieta(i), pradzia = performance.now(), trukme = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 420
  const zingsnis = (dabar: number) => {
    const t = Math.min(1, Math.max(0, (dabar - pradzia) / trukme))
    scrollTo({ top: nuo + (iki - nuo) * (1 - (1 - t) ** 3), behavior: 'instant' })
    if (t < 1) kadras = requestAnimationFrame(zingsnis)
    else tikslas = -1
  }
  kadras = requestAnimationFrame(zingsnis)
}
const ratukas = (event: WheelEvent) => {
  const dantukas = event.deltaMode === 1 || (Math.abs(event.deltaY) >= 40 && (event as WheelEvent & { wheelDeltaY: number }).wheelDeltaY % 120 === 0)
  if (!platu?.matches || !dantukas || event.ctrlKey || event.shiftKey || !event.deltaY || !saknis.value || (event.target as Element).closest('dialog, aside')) return
  const kryptis = Math.sign(event.deltaY), paskutinis = visi.length - 1
  let kitas = tikslas + kryptis
  if (tikslas < 0) {
    const pirmo = vieta(0), galo = vieta(paskutinis), suolis = Math.max(300, Math.abs(event.deltaY))
    if (scrollY < pirmo - 4) kitas = kryptis > 0 && scrollY + suolis >= pirmo ? 0 : -1
    else if (scrollY > galo + 4) kitas = kryptis < 0 && scrollY - suolis <= galo ? paskutinis : -1
    else kitas = n.value + kryptis
  }
  if (kitas < 0 || kitas > paskutinis) { cancelAnimationFrame(kadras); tikslas = -1; return }
  event.preventDefault()
  slinkti(kitas)
}
onMounted(() => {
  addEventListener('wheel', ratukas, { passive: false })
  platu = matchMedia('(min-width: 64rem)')
  platu.addEventListener('change', stebeti)
  stebeti()
})
onBeforeUnmount(() => { removeEventListener('wheel', ratukas); cancelAnimationFrame(kadras); stebetojas?.disconnect(); platu?.removeEventListener('change', stebeti) })
</script>

<template>
  <div ref="saknis" class="gap-x-14 lg:grid lg:grid-cols-[1fr_1.7fr]">
    <div class="sticky top-18 z-10 -mx-5 bg-white px-5 pt-3 pb-4 lg:top-24 lg:order-2 lg:mx-0 lg:self-start lg:bg-transparent lg:p-0">
      <div class="langai grid justify-items-center overflow-hidden rounded-[28px] bg-[radial-gradient(700px_500px_at_70%_35%,var(--color-glow)_0,var(--color-haze)_55%,var(--color-mist)_100%)] p-4 pb-0 lg:items-center lg:p-8">
        <template v-for="(item, i) in visi" :key="item.img">
          <div
            v-if="matyti.has(i)"
            :class="['langas col-start-1 row-start-1 transition-[opacity,transform] duration-400 ease-out motion-reduce:transform-none', rusis(item.img), i === n ? '' : 'pointer-events-none opacity-0', i > n ? 'translate-y-8' : i < n ? '-translate-y-5' : '']"
            :style="dydis(item.img)"
            :aria-hidden="i !== n"
          >
            <Ekranas :name="item.img" :alt="item.title" :tabindex="i === n ? 0 : -1" />
          </div>
        </template>
      </div>
    </div>
    <div class="space-y-10 pt-4 pb-[12svh] lg:space-y-12 lg:pt-6 lg:pb-[32vh]">
      <section v-for="(etapas, e) in etapai" :id="etapas.id" :key="etapas.id" class="lg:scroll-mt-[calc(50vh-13rem)]">
        <h2 class="text-3xl leading-tight font-semibold tracking-tight lg:text-4xl">{{ etapas.title }}</h2>
        <ol class="mt-2 lg:mt-3">
          <li v-for="(item, i) in etapas.zingsniai" :key="item.img" :data-n="eile[e]! + i" :class="['py-4 transition-opacity duration-300 lg:py-5', eile[e]! + i === n ? '' : 'opacity-55']">
            <h3 class="text-xl leading-snug font-semibold tracking-tight">{{ item.title }}</h3>
            <p class="mt-1.5 max-w-md text-mute">{{ item.text }}</p>
          </li>
        </ol>
      </section>
    </div>
  </div>
</template>

<style scoped>
/* Telefone rodoma lango viršutinė dalis, kompiuteryje langas visas telpa į aukštį */
.langai { height: 38svh; }
.langas { width: 100%; }
.langas.telefonas { width: 12.5rem; }
.langas.platus { width: 145%; justify-self: start; }
@media (min-width: 64rem) {
  .langai { --aukstis: min(100dvh - 8rem, 760px); height: var(--aukstis); }
  .langas, .langas.telefonas, .langas.platus { width: min(100%, var(--daugiausia), (var(--aukstis) - 4rem) * var(--santykis)); justify-self: center; }
}
</style>
