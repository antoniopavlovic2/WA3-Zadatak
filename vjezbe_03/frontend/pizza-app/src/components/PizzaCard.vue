<script setup>
import { computed } from 'vue'

const props = defineProps({
  pizza: {
    type: Object,
    required: true,
  },
  kolicine: {
    type: Object,
    default: () => ({}),
  },
})

const emit = defineEmits(['promijeni-kolicinu'])

const valuta = new Intl.NumberFormat('hr-HR', {
  style: 'currency',
  currency: 'EUR',
})

function kolicina(velicina) {
  return props.kolicine[velicina] ?? 0
}

const brojOdabranih = computed(() => {
  return Object.values(props.kolicine).reduce(
    (zbroj, broj) => zbroj + broj,
    0,
  )
})

// samo veličine koje imaju cijenu (preskačemo null)
const dostupneVelicine = computed(() => {
  return Object.entries(props.pizza.cijene).filter(
    ([, cijena]) => cijena !== null,
  )
})

function promijeniKolicinu(velicina, promjena) {
  emit('promijeni-kolicinu', props.pizza.id, velicina, promjena)
}
</script>

<template>
  <article
    :aria-labelledby="`pizza-${pizza.id}`"
    class="flex min-w-0 flex-col rounded-2xl border bg-white p-4 shadow-sm"
    :class="
      brojOdabranih > 0
        ? 'border-orange-500 ring-1 ring-orange-500'
        : 'border-stone-200'
    "
  >
    <div class="relative aspect-video overflow-hidden rounded-xl bg-stone-100">
      <img
        v-if="pizza.image_url"
        :src="pizza.image_url"
        :alt="pizza.naziv"
        class="h-full w-full object-cover"
        loading="lazy"
      />

      <span
        v-else
        class="absolute inset-0 grid place-items-center text-sm text-stone-500"
      >
        Slika nije dostupna
      </span>

      <span
        v-if="brojOdabranih > 0"
        class="absolute top-2 right-2 rounded-full bg-orange-600 px-2.5 py-1 text-xs font-semibold text-white"
      >
        Odabrano: {{ brojOdabranih }}
      </span>
    </div>

    <h2
      :id="`pizza-${pizza.id}`"
      class="mt-4 text-lg font-semibold"
    >
      {{ pizza.naziv }}
    </h2>

    <p class="mt-1 text-sm text-stone-600">
      {{ pizza.opis }}
    </p>

    <p
      v-if="pizza.sastojci.length"
      class="mt-2 text-sm text-stone-600"
    >
      <strong>Sastojci:</strong>
      {{ pizza.sastojci.join(', ') }}
    </p>

    <ul class="mt-auto divide-y divide-stone-100 pt-4">
      <li
        v-for="[velicina, cijena] in dostupneVelicine"
        :key="velicina"
        class="flex items-center justify-between gap-2 py-2"
      >
        <div>
          <p class="font-medium capitalize">
            {{ velicina }}
          </p>

          <p class="text-sm text-stone-600">
            {{ valuta.format(cijena) }}
          </p>
        </div>

        <div
          role="group"
          :aria-label="`Količina za ${pizza.naziv}, ${velicina}`"
          class="flex items-center gap-1 rounded-xl bg-stone-100 p-1"
        >
          <button
            type="button"
            :aria-label="`Smanji količinu za ${pizza.naziv}, ${velicina}`"
            :disabled="kolicina(velicina) === 0"
            class="size-9 rounded-lg bg-white text-xl shadow-sm hover:bg-stone-200 disabled:opacity-35"
            @click="promijeniKolicinu(velicina, -1)"
          >
            −
          </button>

          <output class="w-7 text-center text-sm font-semibold tabular-nums">
            {{ kolicina(velicina) }}
          </output>

          <button
            type="button"
            :aria-label="`Povećaj količinu za ${pizza.naziv}, ${velicina}`"
            :disabled="kolicina(velicina) === 99"
            class="size-9 rounded-lg bg-orange-600 text-xl text-white hover:bg-orange-700 disabled:opacity-35"
            @click="promijeniKolicinu(velicina, 1)"
          >
            +
          </button>
        </div>
      </li>
    </ul>
    <RouterLink :to="`/pizze/${encodeURIComponent(pizza.naziv)}`" class="mt-4 block rounded-xl border border-orange-600 px-4 py-2 text-center font-semibold text-orange-700 transition hover:bg-orange-50">
      Detalji Pizze
    </RouterLink>
  </article>
</template>
