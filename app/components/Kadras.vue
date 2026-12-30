<script setup lang="ts">
// Ekrano nuotraukos su kamera: priartėja prie vietos, kurią reikia paspausti, ir ją pažymi
const props = withDefaults(defineProps<{ kadrai: { img: string; alt: string }[]; rodomas?: number; priartinti?: boolean; mastelis?: number; sizes?: string }>(), {
  rodomas: 0,
  priartinti: true,
  mastelis: 1.9,
  sizes: '(min-width: 1024px) 1400px, 200vw',
})
const pirmas = computed(() => nuotraukosInfo(props.kadrai[0]?.img ?? ''))
const info = computed(() => nuotraukosInfo(props.kadrai[props.rodomas]?.img ?? ''))
const zymos = computed(() => info.value?.marks ?? [])

const kamera = computed(() => {
  if (!props.priartinti || !zymos.value.length) return { s: 1, x: 0, y: 0 }
  const kaire = Math.min(...zymos.value.map((z) => z[0]!))
  const virsus = Math.min(...zymos.value.map((z) => z[1]!))
  const desine = Math.max(...zymos.value.map((z) => z[0]! + z[2]!))
  const apacia = Math.max(...zymos.value.map((z) => z[1]! + z[3]!))
  const s = Math.max(1, Math.min(props.mastelis, 74 / (desine - kaire), 74 / (apacia - virsus)))
  const riba = (value: number) => Math.min(0, Math.max(100 - 100 * s, value))
  return { s, x: riba(50 - ((kaire + desine) / 2) * s), y: riba(50 - ((virsus + apacia) / 2) * s) }
})

const zymeklis = ref({ x: 50, y: 60 }) // tarp žingsnių slenka nuo vienos vietos prie kitos
watch(zymos, ([z]) => { if (z) zymeklis.value = { x: z[0]! + z[2]! * 0.62, y: z[1]! + z[3]! * 0.6 } }, { immediate: true })

// Kitas žingsnis įkeliamas iš anksto, kad keičiant nemirktelėtų
const matyti = ref(new Set<number>())
watch(() => props.rodomas, (n) => { matyti.value.add(n).add(n + 1) }, { immediate: true })
</script>

<template>
  <div class="relative overflow-hidden bg-[#f0f0f1]" :style="{ aspectRatio: `${pirmas?.width ?? 16} / ${pirmas?.height ?? 10}` }">
    <div class="kamera absolute inset-0 origin-top-left transition-transform duration-700 ease-in-out" :style="{ transform: `translate(${kamera.x}%, ${kamera.y}%) scale(${kamera.s})` }">
      <template v-for="(kadras, n) in kadrai" :key="n">
        <Nuotrauka
          v-if="matyti.has(n)"
          :name="kadras.img"
          :alt="n === rodomas ? kadras.alt : ''"
          :aria-hidden="n !== rodomas"
          :sizes="sizes"
          :class="['absolute inset-0 size-full object-contain transition-opacity duration-300', n === rodomas ? 'opacity-100' : 'opacity-0']"
        />
      </template>
      <span v-for="(z, n) in zymos" :key="`${rodomas}-${n}`" class="zyma pointer-events-none absolute" :style="{ left: `${z[0]}%`, top: `${z[1]}%`, width: `${z[2]}%`, height: `${z[3]}%` }">
        <i v-if="!info?.laukas" class="zyma-banga absolute rounded-lg bg-org" style="inset: -2px" />
        <i class="absolute rounded-lg border-org" :style="{ inset: `${-5 / kamera.s}px`, borderWidth: `${3.5 / kamera.s}px` }" />
      </span>
      <svg
        v-if="zymos.length && !info?.laukas"
        viewBox="0 0 24 24"
        aria-hidden="true"
        class="zymeklis pointer-events-none absolute w-7 origin-top-left drop-shadow-md transition-[left,top] duration-700 ease-in-out"
        :style="{ left: `${zymeklis.x}%`, top: `${zymeklis.y}%`, transform: `scale(${1 / kamera.s})` }"
      >
        <path d="M4 2.5 19.5 14l-7 .9-3.700 6.200z" fill="#0b1a3b" stroke="#fff" stroke-width="1.6" stroke-linejoin="round" />
      </svg>
    </div>
  </div>
</template>
