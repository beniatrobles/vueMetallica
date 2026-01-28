<script setup>
import { useRouter } from 'vue-router'
import fondo from '../assets/registerMetallica.jpg'
import { useCarritoStore } from '../stores/carrito'

const router = useRouter()
const carritoStore = useCarritoStore()

// Función que limpia carrito y vuelve al inicio
const volverInicio = () => {
  carritoStore.limpiarCarrito() // Borra todos los productos
  router.push('/')
}
</script>

<template>
    <div class="min-h-screen flex flex-col items-center justify-center bg-cover bg-center relative text-white"
        :style="{ backgroundImage: `url(${fondo})` }">
        <!-- Overlay oscuro para resaltar textos -->
        <div class="absolute inset-0 bg-black/60"></div>

        <!-- Contenedor principal -->
        <div class="relative flex flex-col items-center justify-start pt-32 space-y-12 w-full text-center">

            <!-- Título -->
            <h1 class="text-7xl text-center font-extrabold text-red-600 animate-dropFade" style="animation-delay: 1s;">
                METALLICA FAN-PAGE 🤘
            </h1>

            <!-- Subtítulo -->
            <p class="text-2xl md:text-3xl max-w-2xl text-gray-200 animate-dropFade" style="animation-delay: 2s;">
                Esto es una página no-oficial, por lo que no se pueden hacer pagos de ningún tipo
            </p>

            <!-- Mensaje de agradecimiento -->
            <div class="text-3xl md:text-5xl font-extrabold text-yellow-400 rounded-xl shadow-2xl p-6 animate-dropFade"
                style="animation-delay: 3s;">
                ¡Gracias por visitarnos!
            </div>

            <!-- Botón -->
            <button @click="volverInicio"
                class="bg-blue-600 hover:bg-blue-700 text-white font-bold px-10 py-4 rounded-lg shadow-2xl transition transform cursor-pointer animate-dropFade"
                style="animation-delay: 4.5s;">
                Volver al inicio
            </button>

        </div>
    </div>
</template>
