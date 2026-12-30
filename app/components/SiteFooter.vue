<script setup lang="ts">
import { as, meniu } from '~/duomenys/as'
</script>

<template>
  <footer id="kontaktai" class="mt-24 bg-ink text-white sm:mt-32">
    <div class="wrap grid gap-14 py-20 lg:grid-cols-[1.5fr_1fr] lg:py-28">
      <div>
        <h2 class="antraste max-w-2xl">Sutaupykite laiko ir padidinkite darbuotojų produktyvumą 300&nbsp;%</h2>
        <p class="mt-5 max-w-lg text-lg text-[#c3cdea]">Paskambinkite arba parašykite, ir parodysiu, kaip sistema veiktų jūsų įmonėje.</p>
        <p class="mt-9 flex flex-wrap gap-3">
          <a :href="`mailto:${as.pastas}`" class="btn">{{ as.pastas }}</a>
          <a :href="`tel:${as.telefonas.replaceAll(' ', '')}`" class="btn btn-balta">{{ as.telefonas }}</a>
        </p>
      </div>
      <div class="flex flex-col justify-between gap-12 lg:items-end">
        <ul class="grid grid-cols-2 gap-x-14 gap-y-3 font-medium">
          <li v-for="item in meniu" :key="item.to"><NuxtLink :to="item.to" class="hover:underline">{{ item.title }}</NuxtLink></li>
          <li><a :href="as.linkedin" target="_blank" rel="noopener" class="hover:underline">LinkedIn</a></li>
        </ul>
        <p class="text-[#a9b6da]">© {{ new Date().getFullYear() }} {{ as.vardas }}</p>
      </div>
    </div>
  </footer>
</template>
