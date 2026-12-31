<script setup lang="ts">
import { temuSarasas } from '~/duomenys/temos'

// Tema – adrese (?tema=gamyba): grįžus iš instrukcijos ar gavus nuorodą, atsidaro ta pati.
const route = useRoute()
const kuri = ref(temuSarasas[0]!.id)
const tema = computed(() => temuSarasas.find((kita) => kita.id === kuri.value)!)
const turinys = useTemplateRef('turinys')
onMounted(() => {
  watch(() => route.query.tema, (id) => { kuri.value = temuSarasas.some((kita) => kita.id === id) ? String(id) : temuSarasas[0]!.id }, { immediate: true })
})
const rinktis = async (id: string) => {
  await navigateTo({ query: { tema: id } }, { replace: true })
  await nextTick()
  if (turinys.value!.getBoundingClientRect().top < 0) turinys.value!.scrollIntoView({ block: 'start' })
}
</script>

<template>
  <div class="wrap grid gap-x-14 gap-y-8 pt-8 lg:grid-cols-[17rem_1fr]">
    <label class="lg:hidden">
      <span class="sr-only">Tema</span>
      <select :value="kuri" class="w-full rounded-xl bg-light px-5 py-4 text-lg font-semibold" @change="rinktis(($event.target as HTMLSelectElement).value)"><option v-for="kita in temuSarasas" :key="kita.id" :value="kita.id">{{ kita.title }}</option></select>
    </label>
    <nav class="max-lg:hidden" aria-label="Instrukcijų temos">
      <ul class="sticky top-28 space-y-1">
        <li v-for="kita in temuSarasas" :key="kita.id">
          <button type="button" :aria-pressed="kita.id === kuri" :class="['flex w-full items-baseline justify-between gap-3 rounded-xl px-4 py-2.5 text-left leading-snug font-semibold transition-colors duration-150', kita.id === kuri ? 'bg-ink text-white' : 'hover:bg-light']" @click="rinktis(kita.id)">
            {{ kita.title }}<span :class="['text-sm font-normal tabular-nums', kita.id === kuri ? 'text-onink' : 'text-mute']">{{ kita.kiekis }}</span>
          </button>
        </li>
      </ul>
    </nav>
    <section ref="turinys" class="min-w-0 scroll-mt-28">
      <h2 class="antraste">{{ tema.title }}</h2>
      <p class="ivadas mt-3 mb-10">{{ tema.trumpai }}</p>
      <TemosVidus :key="tema.id" :tema="tema" />
    </section>
  </div>
</template>
