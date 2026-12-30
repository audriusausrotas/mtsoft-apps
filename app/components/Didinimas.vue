<script setup lang="ts">
const didinimas = useDidinimas()
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
watch(didinimas, (value) => value && dialog.value?.showModal(), { flush: 'post' })
</script>

<template>
  <dialog ref="dialog" class="didinimas m-auto max-h-none max-w-none bg-transparent p-0 text-white" aria-label="Padidinta nuotrauka" @click="dialog?.close()" @close="didinimas = null">
    <template v-if="didinimas">
      <Nuotrauka :key="didinimas.name" :name="didinimas.name" :alt="didinimas.alt" sizes="96vw" eager class="max-h-[86dvh] w-auto max-w-[96vw] rounded-xl bg-white" />
      <p class="mt-3 flex items-center justify-between gap-6">
        <span class="font-medium">{{ didinimas.alt }}</span>
        <button type="button" class="btn btn-balta shrink-0">Uždaryti</button>
      </p>
    </template>
  </dialog>
</template>
