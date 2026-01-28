import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import Members from '../views/Members.vue'
import Albums from '../views/Albums.vue'
import Eventos from '../views/Eventos.vue'
import Merch from '../views/Merch.vue'
import DetallesMiembro from '../views/DetallesMiembro.vue'
import DetallesAlbumes from '../views/DetallesAlbumes.vue'
import DetallesEventos from '../views/DetallesEventos.vue'
import DetallesMerch from '../views/DetallesMerch.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import DetallesNoticia from '../views/DetallesNoticia.vue'
import BromaPago from '../views/BromaPago.vue'







const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/members', name: 'Members', component: Members },
  { path: '/albums', name: 'Albums', component: Albums },
  { path: '/events', name: 'Eventos', component: Eventos },
  { path: '/merch', name: 'Merch', component: Merch },
  { path: '/members/:id', name: 'DetallesMiembro', component: DetallesMiembro, props: true },
  { path: '/albums/:id', name: 'DetallesAlbumes', component: DetallesAlbumes, props: true },
  { path: '/events/:id', name: 'DetallesEventos', component: DetallesEventos, props: true },
  { path: '/merch/:id', name: 'DetallesMerch', component: DetallesMerch, props: true },
  { path: '/login', name: 'Login', component: Login },
  { path: '/register', name: 'Register', component: Register },
  { path: '/noticias/:id', name: 'DetallesNoticia', component: DetallesNoticia, props: true },
  { path: '/pago', name: 'BromaPago', component: BromaPago },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Navegación con back / forward
    if (savedPosition) {
      return savedPosition
    }
    // Siempre subir arriba al cambiar de ruta
    return { top: 0 }
  }
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('jwt_token');

  // Si ya estás logueado, no puedes entrar a login ni register
  if ((to.path === '/login' || to.path === '/register') && token) {
    next('/'); // Redirige al home
  } 
  // Proteger rutas con requiresAuth
  else if (to.meta.requiresAuth && !token) {
    next('/login'); // Redirige al login si no hay token
  } 
  else {
    next(); // Permite navegar normalmente
  }
});

export default router
