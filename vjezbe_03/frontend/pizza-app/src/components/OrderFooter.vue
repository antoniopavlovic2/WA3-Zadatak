<script setup>
import { ref } from 'vue'
import ObrazacKomponenta from './ObrazacKomponenta.vue'

const props = defineProps({
  kosarica: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['ponisti-odabir', 'naruci', 'ukloni-stavku'])

const valuta = new Intl.NumberFormat('hr-HR', {
  style: 'currency',
  currency: 'EUR',
})

// je li obrazac za dostavu trenutno otvoren
const prikaziObrazac = ref(false)

// obrazac je ispunjen i ispravan: šaljemo košaricu i podatke za dostavu roditelju
function posaljiNarudzbu(podaciDostave) {
  emit('naruci', props.kosarica, podaciDostave)
  prikaziObrazac.value = false
}

// javlja roditelju (App.vue) koju stavku treba ukloniti
function ukloniStavku(stavka) {
  emit('ukloni-stavku', stavka.pizza_id, stavka.velicina)
}
</script>

<template>
  <footer
    class="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5"
  >
    <!-- popis stavki u košarici, svaka ima gumb za brisanje -->
    <ul
      v-if="kosarica.stavke.length"
      class="max-h-40 w-full space-y-2 overflow-y-auto"
    >
      <li
        v-for="stavka in kosarica.stavke"
        :key="`${stavka.pizza_id}-${stavka.velicina}`"
        class="flex items-center justify-between gap-3 rounded-lg bg-stone-50 px-3 py-2 text-sm"
      >
        <span class="min-w-0 flex-1 truncate">
          {{ stavka.naziv }}
          <span class="capitalize">({{ stavka.velicina }})</span>
          × {{ stavka.kolicina }}
        </span>

        <span class="font-medium">{{ valuta.format(stavka.ukupno) }}</span>

        <button
          type="button"
          :aria-label="`Ukloni ${stavka.naziv} (${stavka.velicina}) iz košarice`"
          class="size-7 rounded-lg text-lg leading-none text-stone-500 hover:bg-stone-200 hover:text-red-600"
          @click="ukloniStavku(stavka)"
        >
          ×
        </button>
      </li>
    </ul>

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
        @click="prikaziObrazac = true"
      >
        Naruči
      </button>
    </div>

    <!-- obrazac se pojavi tek kad korisnik klikne Naruči -->
    <ObrazacKomponenta
      v-if="prikaziObrazac"
      :kosarica="kosarica"
      @posalji="posaljiNarudzbu"
      @odustani="prikaziObrazac = false"
    />
  </footer>
</template>