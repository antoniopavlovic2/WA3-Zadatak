import { createRouter, createWebHistory } from 'vue-router'
import PizzaDetalji from '../pages/PizzaDetalji.vue'

const routes = [
  { path: '/', name: 'popis', component: { render: () => null } },
  { path: '/pizze/:naziv', name: 'pizza-detalji', component: PizzaDetalji },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})