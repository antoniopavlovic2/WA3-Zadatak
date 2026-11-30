<script setup>
import { computed, onMounted, ref } from 'vue'
import Header from './components/Header.vue'
import PizzaCard from './components/PizzaCard.vue'
import OrderFooter from './components/OrderFooter.vue'
import api from './api/axios.js'
import { useRoute } from 'vue-router'

const route = useRoute()
const jeStranicaDetalja = computed(() => route.name === 'pizza-detalji')

const pizze = ref([])
const ucitavanje = ref(true)
const greska = ref('')
const kolicine = ref({})

async function ucitajPizze() {
  ucitavanje.value = true
  greska.value = ''

  try {
    const { data } = await api.get('/pizze')

    if (!Array.isArray(data)) {
      throw new Error('Očekivan je niz pizza.')
    }

    pizze.value = data
  } catch {
    greska.value = 'Ponudu pizza nije moguće učitati.'
  } finally {
    ucitavanje.value = false
  }
}

onMounted(ucitajPizze)

function kolicina(id, velicina) {
  return kolicine.value[id]?.[velicina] ?? 0
}

function promijeniKolicinu(id, velicina, promjena) {
  const novaKolicina = Math.max(
    0,
    Math.min(99, kolicina(id, velicina) + promjena),
  )

  kolicine.value[id] ??= {}
  kolicine.value[id][velicina] = novaKolicina
}

const kosarica = computed(() => {
  const stavke = []

  let brojPizza = 0
  let ukupnoCenti = 0

  for (const pizza of pizze.value) {
    for (const [velicina, cijena] of Object.entries(pizza.cijene)) {
      if (cijena === null) continue

      const broj = kolicina(pizza.id, velicina)

      if (broj === 0) continue

      const cijenaCenti = Math.round(cijena * 100)
      const ukupnaCijenaCenti = cijenaCenti * broj

      stavke.push({
        pizza_id: pizza.id,
        naziv: pizza.naziv,
        velicina: velicina,
        kolicina: broj,
        cijena: cijenaCenti / 100,
        ukupno: ukupnaCijenaCenti / 100,
      })

      brojPizza += broj
      ukupnoCenti += ukupnaCijenaCenti
    }
  }

  return {
    stavke,
    brojPizza,
    ukupno: ukupnoCenti / 100,
  }
})

function ponistiOdabir() {
  kolicine.value = {}
}

function ukloniStavku(pizzaId, velicina) {
  if (kolicine.value[pizzaId]) {
    kolicine.value[pizzaId][velicina] = 0
  }
}

const statusNarudzbe = ref(null)   // { tip: 'uspjeh' | 'greska', poruka: '...' }

async function naruci(podaciKosarice, podaci_dostava) {
  statusNarudzbe.value = null
  try {
    const narucene_pizze = podaciKosarice.stavke.map(stavka => ({
      naziv: stavka.naziv,
      velicina: stavka.velicina,
      kolicina: stavka.kolicina,
    }))

    const odgovor = await api.post('/narudzbe', { narucene_pizze, podaci_dostava })
    statusNarudzbe.value = {
      tip: 'uspjeh',
      poruka: odgovor.data.message,
    }

    ponistiOdabir()
  } catch (error) {
     statusNarudzbe.value = {
      tip: 'greska',
      poruka: error.response?.data?.message ?? 'Poslužitelj nije dostupan.',
    }
  }
}
</script>

<template>
  <div lang="hr">
    <Header />

    <main
      class="min-h-dvh bg-stone-50 px-4 py-10 font-sans text-stone-900 sm:px-8 sm:py-16"
    >
      <div class="mx-auto max-w-5xl">
        <RouterView v-if="jeStranicaDetalja" />
        <template v-else>
        <header class="mb-8">
          <p class="mb-2 text-xs font-bold tracking-widest text-orange-700 uppercase">
            Pizza meni
          </p>

          <h1 class="text-3xl font-bold tracking-tight sm:text-4xl">
            Odaberi svoju pizzu
          </h1>

          <p class="mt-3 text-sm text-stone-600">
            Odaberi veličinu i količinu za svaku pizzu.
          </p>
        </header>

        <p v-if="ucitavanje" role="status">
          Učitavanje ponude…
        </p>

        <div v-else-if="greska">
          <p role="alert" class="text-red-700">
            {{ greska }}
          </p>

          <button
            type="button"
            class="mt-2 font-medium text-orange-700 underline"
            @click="ucitajPizze"
          >
            Pokušaj ponovno
          </button>
        </div>

        <p v-else-if="pizze.length === 0">
          Trenutačno nema pizza u ponudi.
        </p>

        <section
          v-else
          aria-label="Ponuda pizza"
          class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <PizzaCard
            v-for="pizza in pizze"
            :key="pizza.id"
            :pizza="pizza"
            :kolicine="kolicine[pizza.id] ?? {}"
            @promijeni-kolicinu="promijeniKolicinu"
          />
        </section>

        <div v-if="statusNarudzbe" :role="statusNarudzbe.tip === 'greska' ? 'alert' : 'status'" class="mb-4 rounded-lg px-4 py-3 text-sm" :class="statusNarudzbe.tip === 'uspjeh' ? 'bg-green-100 text-green-800': 'bg-red-100 text-red-800'">
          {{ statusNarudzbe.poruka }}
        </div>

        <OrderFooter
          v-if="!ucitavanje && !greska && pizze.length > 0"
          :kosarica="kosarica"
          @ponisti-odabir="ponistiOdabir"
          @ukloni-stavku="ukloniStavku"
          @naruci="naruci"
        />
        </template>
      </div>
    </main>
  </div>
</template>
