<script setup>
import { ref, onMounted } from 'vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import logo from '../assets/met-logo.png';
import bg1 from '../assets/fondo1.jpg';
import bg2 from '../assets/fondo2.jpg';
import bg3 from '../assets/fondo3.jpg';
import { useRouter } from 'vue-router';

import { useCarritoStore } from '../stores/carrito'
import { computed } from 'vue'

const carritoStore = useCarritoStore()
// Número de productos distintos
const totalProductos = computed(() => carritoStore.productos.length)

const router = useRouter();

let indiceActual = ref(0);
let fondos = [bg1, bg2, bg3];
let username = ref(localStorage.getItem('username') || '');// obtiene el nombre si ya está logueado

const mostrarCarrito = ref(false)

// Funciones del mini carrito
const agregar = (producto) => carritoStore.agregarProductoUno(producto)
const quitar = (producto) => carritoStore.quitarProducto(producto)
const limpiar = () => carritoStore.limpiarCarrito()

// Cambiar fondos
let interval;
onMounted(() => {
  interval = setInterval(() => {
    indiceActual.value = (indiceActual.value + 1) % fondos.length;
  }, 5000);

  // Escuchar evento de login
  window.addEventListener('user-logged-in', () => {
    username.value = localStorage.getItem('username');
  });
});

const logout = () => {
  localStorage.removeItem('jwt_token');
  localStorage.removeItem('username');
  username.value = '';
  router.push('/login');
};


const pagar = () => {
  // Redirige a la página de broma
  router.push('/pago')
}
</script>

<template>
  <div class="relative h-[650px] bg-cover bg-center transition-all duration-1000"
    :style="{ backgroundImage: `url(${fondos[indiceActual]})` }">

    <div class="absolute inset-0 bg-black/40"></div>

    <div class="relative z-10 flex items-center justify-center h-20 px-8 translate-y-8">
      <ul class="flex items-center gap-8 font-poppins text-white drop-shadow">
        <li>
          <router-link to="/members" class="hover:text-gray-400 transition-colors duration-300">
            Miembros
          </router-link>
        </li>
        <li>
          <router-link to="/albums" class="hover:text-gray-400 transition-colors duration-300">
            Discografía
          </router-link>
        </li>
        <li>
          <router-link to="/">
            <img :src="logo" alt="Logo" class="w-40 cursor-pointer" />
          </router-link>
        </li>
        <li>
          <router-link to="/events" class="hover:text-gray-400 transition-colors duration-300">
            Eventos
          </router-link>
        </li>
        <li>
          <router-link to="/merch" class="hover:text-gray-400 transition-colors duration-300">
            Merch
          </router-link>
        </li>
      </ul>

      <div class="absolute right-40 flex items-center gap-8">
        <!-- Si hay usuario logueado -->
        <template v-if="username">
          <span class="text-white font-semibold">Bienvenido, {{ username }}</span>
          <button @click="logout" class="cursor-pointer hover:text-gray-300 transition-colors duration-300">
            Cerrar sesión
          </button>
        </template>

        <!-- Si NO hay usuario logueado -->
        <template v-else>
          <router-link to="/login" class="inline-block">
            <FontAwesomeIcon :icon="['fas', 'user']" size="lg" class="text-white hover:text-gray-300 cursor-pointer" />
          </router-link>
        </template>

        <div class="relative cursor-pointer" @click="mostrarCarrito = !mostrarCarrito">
          <FontAwesomeIcon :icon="['fas', 'cart-shopping']" size="lg"
            class="text-white hover:text-gray-300 transition" />

          <!-- Badge -->
          <span v-if="totalProductos > 0" class="absolute -top-2 -right-3 bg-red-600 text-white text-xs
       font-bold w-5 h-5 flex items-center justify-center
       rounded-full shadow-lg">
            {{ totalProductos }}
          </span>
        </div>
      </div>
    </div>
  </div>

  <!-- MINI CARRITO MODAL -->
  <div v-if="mostrarCarrito"
    class="absolute right-32 top-20 mt-2 bg-gray-900 border border-gray-700 rounded-xl shadow-xl z-50 p-4 w-96">
    <h3 class="text-white font-bold text-lg mb-2">Tu carrito</h3>

    <div v-if="carritoStore.productos.length === 0" class="text-gray-400 text-center py-4">
      No hay productos en el carrito
    </div>

    <div v-else class="space-y-4 max-h-96 overflow-y-auto">
      <div v-for="item in carritoStore.productos" :key="item.id + '-' + item.tipo" class="flex items-center gap-3">
        <img :src="item.imagen" alt="" class="w-16 h-16 object-cover rounded-lg" />
        <div class="flex-1">
          <p class="text-white font-semibold">{{ item.nombre }}</p>
          <p class="text-gray-400 text-sm">{{ item.tipo }}</p>
          <div class="flex items-center gap-2 mt-1">
            <!-- Restar 1 -->
            <button @click="carritoStore.quitarProducto(item)"
              class="px-2 py-1 bg-gray-700 rounded text-white cursor-pointer">−</button>
            <span class="text-white">{{ item.cantidad }}</span>
            <!-- Sumar 1 -->
            <button
              @click="item.tipo === 'evento' ? carritoStore.agregarEntradaUno(item) : carritoStore.agregarMerchUno(item)"
              class="px-2 py-1 bg-gray-700 rounded text-white cursor-pointer">+</button>
          </div>
        </div>
        <p class="text-white font-semibold">
          {{ item.precio ? (item.precio * item.cantidad).toFixed(2) : '100' }}€
        </p>
      </div>
    </div>

    <div v-if="carritoStore.productos.length > 0" class="mt-4 flex flex-col gap-2">
      <button @click="pagar" 
        class="bg-blue-600 hover:bg-blue-700 text-white cursor-pointer py-2 rounded font-bold">
        Pagar
      </button>
      <button @click="carritoStore.limpiarCarrito()"
        class="bg-gray-700 hover:bg-gray-600 text-white py-2 rounded font-semibold cursor-pointer">
        Vaciar carrito
      </button>
    </div>
  </div>
  <!-- FIN MINI CARRITO MODAL -->

</template>
