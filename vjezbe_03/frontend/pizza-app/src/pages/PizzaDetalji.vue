
<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api/axios.js'

const route = useRoute()
const router = useRouter()

const pizza = ref(null)
const ucitavanje = ref(true)
const greska = ref('')

const valuta = new Intl.NumberFormat('hr-HR', {
  style: 'currency',
  currency: 'EUR',
})

const dostupneVelicine = computed(() => {
  return Object.entries(pizza.value?.cijene ?? {}).filter(
    ([, cijena]) => cijena !== null
  )
})

async function dohvatiPizzu() {
  ucitavanje.value = true
  greska.value = ''
  pizza.value = null

  try {
    const naziv = encodeURIComponent(route.params.naziv)
    const { data } = await api.get(`/pizze/${naziv}`)

    pizza.value = data
  } catch (error) {
    greska.value =
      error.response?.data?.message ??
      'Pizzu nije moguće učitati. Provjeri vezu s poslužiteljem.'
  } finally {
    ucitavanje.value = false
  }
}

watch(() => route.params.naziv, dohvatiPizzu, {
  immediate: true,
})
</script>

<template>
  <div class="p-6">
    <button
      type="button"
      @click="router.push('/')"
      class="mb-6 rounded-xl bg-stone-700 px-4 py-2 text-white hover:bg-stone-800"
    >
      ← Natrag na popis
    </button>

    <p v-if="ucitavanje">
      Učitavanje pizze...
    </p>

    <p v-else-if="greska" class="text-red-700" role="alert">
      {{ greska }}
    </p>

    <article
      v-else-if="pizza"
      class="overflow-hidden rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
    >
      <img
        v-if="pizza.image_url"
        :src="pizza.image_url"
        :alt="pizza.naziv"
        class="mb-6 aspect-video w-full rounded-xl object-cover"
      />

      <h1 class="mb-3 text-3xl font-bold">
        {{ pizza.naziv }}
      </h1>

      <p class="mb-4 text-stone-600">
        {{ pizza.opis }}
      </p>

      <div v-if="pizza.sastojci?.length" class="mb-6">
        <h2 class="mb-2 font-semibold">Sastojci</h2>
        <p class="text-stone-600">
          {{ pizza.sastojci.join(', ') }}
        </p>
      </div>

      <h2 class="mb-3 text-xl font-semibold">Cijene po veličinama</h2>

      <ul class="divide-y divide-stone-100">
        <li
          v-for="[velicina, cijena] in dostupneVelicine"
          :key="velicina"
          class="flex justify-between py-3"
        >
          <span class="font-medium capitalize">{{ velicina }}</span>
          <span>{{ valuta.format(cijena) }}</span>
        </li>
      </ul>
    </article>
  </div>
</template>
