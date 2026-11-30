<script setup>
import { reactive } from 'vue'

defineProps({
  kosarica: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['posalji', 'odustani'])

const valuta = new Intl.NumberFormat('hr-HR', {
  style: 'currency',
  currency: 'EUR',
})

const dostava = reactive({ prezime: '', adresa: '', telefon: '' })
const greske = reactive({ prezime: '', adresa: '', telefon: '' })

function validiraj(){
    if(dostava.prezime.trim() === ''){
        greske.prezime = 'Unesite prezime!';
    } else {
        greske.prezime = '';
    }
    if(dostava.adresa.trim() === ''){
        greske.adresa = 'Unesite adresu!';
    } else {
        greske.adresa = '';
    }
    if(dostava.telefon.trim() === ''){
        greske.telefon = 'Unesite br telefona!';
    } 
    
    const telefon = dostava.telefon.trim()
    if (telefon === '') {
        greske.telefon = 'Unesite broj telefona!'
    } else if (!/^\+?[0-9\s\-/]{6,15}$/.test(telefon)) {
        greske.telefon = 'Neispravan broj telefona!'
    } else {
        greske.telefon = ''
    }
  
    return greske.prezime === '' && greske.adresa === '' && greske.telefon === ''
}

function posalji(){
    if(!validiraj()){
        return 
    }
    else{
    emit('posalji', {
    prezime: dostava.prezime.trim(),
    adresa: dostava.adresa.trim(),
    telefon: dostava.telefon.trim(),
  })
    }
}
// TODO 4: napiši funkciju posalji() koja poziva validiraj(), a ako je sve u redu emitira 'posalji' s podacima iz `dostava`
</script>

<template>
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
    role="dialog"
    aria-modal="true"
    aria-labelledby="obrazac-naslov"
    @click.self="emit('odustani')"
  >
    <form
      class="max-h-full w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
      novalidate
      @submit.prevent="posalji"
    >
      <h2 id="obrazac-naslov" class="text-xl font-bold">
        Podaci za dostavu
      </h2>

      <!-- sažetak narudžbe -->
      <ul class="mt-4 max-h-40 space-y-1 overflow-y-auto text-sm text-stone-700">
        <li
          v-for="stavka in kosarica.stavke"
          :key="`${stavka.pizza_id}-${stavka.velicina}`"
          class="flex justify-between gap-3"
        >
          <span>
            {{ stavka.naziv }}
            <span class="capitalize">({{ stavka.velicina }})</span>
            × {{ stavka.kolicina }}
          </span>
          <span>{{ valuta.format(stavka.ukupno) }}</span>
        </li>
      </ul>

      <p class="mt-3 border-t border-stone-200 pt-3 text-lg font-bold">
        Ukupno: {{ valuta.format(kosarica.ukupno) }}
      </p>

      <!-- polja obrasca -->
      <div class="mt-5 space-y-4">
        <div>
          <label for="dostava-prezime" class="block text-sm font-medium">
            Prezime
          </label>
          <input
            id="dostava-prezime"
            v-model="dostava.prezime"
            type="text"
            autocomplete="family-name"
            class="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
            :class="{ 'border-red-500': greske.prezime }"
          />
          <p v-if="greske.prezime" role="alert" class="mt-1 text-sm text-red-700">
            {{ greske.prezime }}
          </p>
        </div>

        <div>
          <label for="dostava-adresa" class="block text-sm font-medium">
            Adresa
          </label>
          <input
            id="dostava-adresa"
            v-model="dostava.adresa"
            type="text"
            autocomplete="street-address"
            class="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
            :class="{ 'border-red-500': greske.adresa }"
          />
          <p v-if="greske.adresa" role="alert" class="mt-1 text-sm text-red-700">
            {{ greske.adresa }}
          </p>
        </div>

        <div>
          <label for="dostava-telefon" class="block text-sm font-medium">
            Broj telefona
          </label>
          <input
            id="dostava-telefon"
            v-model="dostava.telefon"
            type="tel"
            autocomplete="tel"
            class="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
            :class="{ 'border-red-500': greske.telefon }"
          />
          <p v-if="greske.telefon" role="alert" class="mt-1 text-sm text-red-700">
            {{ greske.telefon }}
          </p>
        </div>
      </div>

      <div class="mt-6 flex justify-end gap-3">
        <button
          type="button"
          class="rounded-lg px-4 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100"
          @click="emit('odustani')"
        >
          Odustani
        </button>

        <button
          type="submit"
          class="rounded-lg bg-orange-600 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-700"
        >
          Pošalji narudžbu
    </button>
      </div>
    </form>
  </div>
</template>
