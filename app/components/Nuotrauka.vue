<script setup lang="ts">
const props = defineProps<{ name: string; alt: string; sizes: string; eager?: boolean }>()
const info = computed(() => nuotraukosInfo(props.name))
</script>

<template>
  <img
    v-if="info"
    :src="`/img/${name}-${info.widths.at(-1)}.webp`"
    :srcset="info.widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', ')"
    :sizes="sizes"
    :width="info.width"
    :height="info.height"
    :alt="alt"
    :loading="eager ? 'eager' : 'lazy'"
    decoding="async"
  />
</template>
