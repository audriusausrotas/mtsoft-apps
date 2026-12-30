<script setup lang="ts">
// Pradžios paveikslas: vieno užsakymo ekranai sluoksniais. Pelė juos vos pakreipia.
const sluoksniai = [
  { name: 'vartai-5', z: -150, alt: 'Vartų brėžinys' },
  { name: 't-projektas-tamsi', z: 40, alt: 'Projektas tamsioje temoje' },
  { name: 'samata-8', z: 230, alt: 'Sąmata' },
]
const pokrypis = ref('')
const judinti = (event: PointerEvent) => {
  if (event.pointerType !== 'mouse') return
  const x = event.clientX / innerWidth - 0.5
  const y = event.clientY / innerHeight - 0.5
  pokrypis.value = `rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`
}
onMounted(() => addEventListener('pointermove', judinti, { passive: true }))
onBeforeUnmount(() => removeEventListener('pointermove', judinti))
</script>

<template>
  <div class="sluoksniai" role="img" aria-label="Sąmata, projektas ir vartų brėžinys – trys tos pačios sistemos langai">
    <div class="sluoksniai-stovas relative aspect-[16/10]">
      <div class="sluoksniai-pokrypis absolute inset-0" :style="{ transform: pokrypis }">
        <div v-for="(item, n) in sluoksniai" :key="item.name" class="sluoksnis absolute inset-0 overflow-hidden rounded-2xl bg-white shadow-[-30px_40px_60px_rgb(20_50_140/0.22)]" :style="{ '--z': `calc(${item.z}px * var(--gylis, 1))`, '--kada': `${n * 110}ms` }">
          <Nuotrauka :name="item.name" alt="" sizes="(min-width: 1024px) 820px, 120vw" eager class="size-full object-cover" />
        </div>
      </div>
    </div>
  </div>
</template>
