import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/LoginView.vue'
import VehiculoView from '@/views/VehiculoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: LoginView,
    },

    {
      path: '/vehiculos',
      name: 'vehiculos',
      component: VehiculoView,
      meta: { requiereAuth: true },
    },
  ],
})

/*Configuracion de guardias de rutas*/
router.beforeEach((to, from, next) => {
  const requiereAuth = to.meta.requiereAuth
  const estaAutenticado = localStorage.getItem('estaAutenticado')

  if (requiereAuth && !estaAutenticado) {
    next({ name: 'login' })
  } else {
    next()
  }
})

export default router
