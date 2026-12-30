<script setup lang="ts">
// Pradžios paveikslas: sistemos langai sluoksniais, kiekvienas kitos spalvos tema. Pelė juos vos pakreipia.
const sluoksniai = [
  { name: 't-tema-auksine', z: -255 },
  { name: 't-tema-oranzine', z: -90 },
  { name: 't-tema-juoda', z: 75 },
  { name: 'samata-8', z: 240 },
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
  <div class="sluoksniai" role="img" aria-label="Sąmata, darbų grafikas, projektas ir vartų brėžinys – keturi tos pačios sistemos langai skirtingomis spalvomis">
    <div class="sluoksniai-stovas relative aspect-[16/10]">
      <div class="sluoksniai-pokrypis absolute inset-0" :style="{ transform: pokrypis }">
        <div v-for="(item, n) in sluoksniai" :key="item.name" class="sluoksnis absolute inset-0 overflow-hidden rounded-2xl bg-white shadow-[-30px_40px_60px_rgb(40_22_16/0.24)]" :style="{ '--z': `calc(${item.z}px * var(--gylis, 1))`, '--kada': `${n * 110}ms` }">
          <Nuotrauka :name="item.name" alt="" sizes="(min-width: 1024px) 820px, 120vw" eager class="size-full object-cover" />
        </div>
      </div>
    </div>
  </div>
</template>
