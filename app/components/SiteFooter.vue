<script setup lang="ts">
import { as, meniu } from '~/duomenys/as'

// Tie patys langai kaip puslapio pradžioje: ten išskleisti, čia susideda į vieną
const langai = ['t-tema-oranzine', 't-tema-auksine', 't-tema-juoda', 'samata-8']
</script>

<template>
  <footer id="kontaktai" class="mt-24 overflow-clip bg-ink text-white sm:mt-32">
    <div class="wrap">
      <div class="grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center">
        <div class="relative z-10 pt-20 lg:py-20">
          <h2 class="antraste max-w-2xl">Sutaupykite laiko ir padidinkite darbuotojų produktyvumą 300&nbsp;%</h2>
          <p class="mt-5 max-w-md text-lg text-onink">Paskambinkite arba parašykite, ir parodysiu, kaip sistema veiktų jūsų įmonėje.</p>
          <div class="mt-9 flex flex-wrap gap-3">
            <a :href="`tel:${as.telefonas.replaceAll(' ', '')}`" class="btn min-h-13 px-6 text-lg max-sm:w-full">
              <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
              {{ as.telefonas }}
            </a>
            <a :href="`mailto:${as.pastas}`" class="btn btn-balta min-h-13 px-6 text-lg max-sm:w-full max-sm:px-3 max-sm:text-base">
              <svg viewBox="0 0 24 24" class="size-5 max-[22rem]:hidden" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2m-2 2 9 6 9-6" /></svg>
              {{ as.pastas }}
            </a>
          </div>
        </div>
        <div class="kruva mx-auto mt-10 h-60 w-[88%] sm:h-80 sm:w-[29rem] lg:m-0 lg:ml-[1vw] lg:h-auto lg:w-[min(46vw,660px)]" aria-hidden="true">
          <div class="kruva-stovas relative aspect-[16/10]">
            <div v-for="(name, n) in langai" :key="name" class="kruva-langas absolute inset-0 overflow-hidden rounded-2xl bg-white shadow-[-16px_24px_36px_rgb(0_0_0/0.4)]" :style="{ '--n': n }">
              <Nuotrauka :name="name" alt="" sizes="(min-width: 1024px) 700px, 100vw" class="size-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="relative z-10 border-t border-white/15 bg-ink">
      <div class="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-7 text-onink">
        <nav class="-mx-2.5 flex flex-wrap gap-x-1 lg:gap-x-3" aria-label="Puslapio apačios meniu">
          <NuxtLink v-for="item in meniu" :key="item.to" :to="item.to" class="rounded-xl px-2.5 py-2 font-medium transition-colors hover:bg-white/8 hover:text-white">{{ item.title }}</NuxtLink>
          <a :href="as.linkedin" target="_blank" rel="noopener" class="rounded-xl px-2.5 py-2 font-medium transition-colors hover:bg-white/8 hover:text-white">LinkedIn</a>
        </nav>
        <p>© {{ new Date().getFullYear() }} {{ as.vardas }}</p>
      </div>
    </div>
  </footer>
</template>
