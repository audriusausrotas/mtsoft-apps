<script setup lang="ts">
import type { TemaSuPunktais } from '~/duomenys/temos'

defineProps<{ tema: TemaSuPunktais }>()
</script>

<template>
  <div class="space-y-12">
    <section v-for="dalis in tema.dalys" :key="dalis.title">
      <h3 class="text-2xl font-semibold tracking-tight">{{ dalis.title }}</h3>
      <ul class="mt-3 grid gap-x-10 gap-y-1">
        <li v-for="item in dalis.punktai" :key="item.id" class="min-w-0"><InstrukcijosEilute :item="item" /></li>
      </ul>
    </section>
  </div>
</template>
