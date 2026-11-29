<script setup>
const props = defineProps({
  kosarica: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits([
  'ponisti-odabir',
  'naruci',
])

const valuta = new Intl.NumberFormat('hr-HR', {
  style: 'currency',
  currency: 'EUR',
})

function naruci() {
  emit('naruci', props.kosarica)
}
</script>

<template>
  <footer
    class="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5"
  >
    <div aria-live="polite" aria-atomic="true">
      <p class="text-sm text-stone-500">
        Broj pizza: {{ kosarica.brojPizza }}
      </p>

      <p class="mt-1 text-xl font-bold">
        Ukupno: {{ valuta.format(kosarica.ukupno) }}
      </p>
    </div>

    <div class="flex flex-wrap items-center gap-3">
      <button
        type="button"
        :disabled="kosarica.brojPizza === 0"
        class="rounded-lg px-4 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100 disabled:opacity-40"
        @click="emit('ponisti-odabir')"
      >
        Poništi odabir
      </button>

      <button
        type="button"
        :disabled="kosarica.brojPizza === 0"
        class="rounded-lg bg-orange-600 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-40"
        @click="naruci"
      >
        Naruči
      </button>
    </div>
  </footer>
</template>