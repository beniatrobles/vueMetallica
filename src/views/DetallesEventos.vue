<script setup>
import { onMounted, ref, computed } from 'vue';
import { useRouter } from 'vue-router'
import Footer from '../components/footer.vue';
import Header from '../components/header.vue';
import axios from 'axios';

import { useCarritoStore } from '../stores/carrito'

const carritoStore = useCarritoStore()

const router = useRouter()
const showLoginModal = ref(false)
const showQuantityModal = ref(false)
const cantidad = ref(1)

let props = defineProps({
    id: String
})

let eventos = ref([]) // lista completa de conciertos
let eventoIndex = ref(0) // índice actual

let evento = computed(() => eventos.value[eventoIndex.value] || null)

// Traer todos los eventos al montar
onMounted(async () => {
    try {
        let response = await axios.get(`http://81.17.96.135:8082/eventos`) // todos los eventos
        eventos.value = response.data.map((e, idx) => ({
            ...e,
            imagen_url: `http://81.17.96.135:8082/images/${e.posterPath}`
        }))

        // Inicializamos el índice con el evento correspondiente al prop id
        const index = eventos.value.findIndex(e => e.id === props.id)
        eventoIndex.value = index >= 0 ? index : 0
    } catch (error) {
        console.error('Error al cargar los eventos', error)
    }
})

// Funciones para navegar
function siguienteEvento() {
    if (eventoIndex.value < eventos.value.length - 1) {
        eventoIndex.value++
    }
}

function anteriorEvento() {
    if (eventoIndex.value > 0) {
        eventoIndex.value--
    }
}

const comprar = () => {
    const token = localStorage.getItem('jwt_token')

    if (!token) {
        showLoginModal.value = true
        return
    }


    cantidad.value = 1
    showQuantityModal.value = true
}

const confirmarCompra = () => {
    carritoStore.agregarEntradaCantidad(evento.value, Number(cantidad.value))
    showQuantityModal.value = false
}
</script>

<template>
    <div class="min-h-screen flex flex-col">
        <Header />

        <main class="grow bg-linear-to-b from-black via-gray-900 to-black text-white relative">
            <div v-if="evento" class="max-w-6xl mx-auto p-6 md:p-12 flex flex-col items-center gap-8">

                <!-- Flechas de navegación -->
                <div class="w-full flex justify-between mb-4">
                    <!-- Botón evento anterior -->
                    <button @click="anteriorEvento" :disabled="eventoIndex === 0"
                        class="text-white cursor-pointer bg-gray-700/50 hover:bg-gray-600 px-4 py-2 rounded-lg disabled:opacity-50 flex items-center gap-2 transition">
                        <!-- Flecha a la izquierda -->
                        <span class="text-lg">◀</span>
                        <span>Evento anterior</span>
                    </button>

                    <!-- Botón siguiente evento -->
                    <button @click="siguienteEvento" :disabled="eventoIndex === eventos.length - 1"
                        class="text-white cursor-pointer bg-gray-700/50 hover:bg-gray-600 px-4 py-2 rounded-lg disabled:opacity-50 flex items-center gap-2 transition">
                        <span>Siguiente evento</span>
                        <!-- Flecha a la derecha -->
                        <span class="text-lg">▶</span>
                    </button>
                </div>

                <!-- Contenedor principal -->
                <div class="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12 w-full">

                    <!-- Poster -->
                    <img :src="evento.imagen_url" alt="Poster del evento"
                        class="w-full md:w-1/3 rounded-xl shadow-2xl" />

                    <!-- Información -->
                    <div class="flex-1 flex flex-col gap-4">
                        <h1 class="text-4xl md:text-5xl font-bold tracking-tight">
                            {{ evento.nombreEvento }}
                        </h1>
                        <p class="text-gray-300 text-lg md:text-xl">
                            {{ evento.descripcion }}
                        </p>
                        <div class="grid grid-cols-2 gap-4 mt-4 text-gray-200">
                            <div><span class="font-semibold">Fecha:</span> {{ evento.fecha }}</div>
                            <div><span class="font-semibold">Ciudad:</span> {{ evento.ciudad }}</div>
                            <div><span class="font-semibold">Recinto:</span> {{ evento.recinto }}</div>
                            <div><span class="font-semibold">Capacidad:</span> {{ evento.capacidad }}</div>
                            <div><span class="font-semibold">País:</span> {{ evento.pais }}</div>
                        </div>

                        <button @click="comprar"
                            class="mt-6 md:mt-8 px-8 py-4 cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg transition-colors duration-300 w-max">
                            Comprar entradas
                        </button>
                    </div>
                </div>
            </div>
        </main>

        <!-- ///////////////////////////////////// MODAL DE LOGIN ///////////////////////////////////////////////////////////////////////// -->
        <div v-if="showLoginModal" class="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

            <div class="bg-gradient-to-br from-gray-900 via-black to-gray-800 
              border-2 border-gray-700 rounded-2xl p-8 max-w-md w-full 
              text-center shadow-2xl animate-fadeIn">

                <p class="text-gray-300 text-lg mb-6">
                    Debes iniciar sesión para comprar entradas

                </p>

                <div class="flex gap-4 justify-center">
                    <button @click="router.push('/login')"
                        class="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg font-bold text-white transition cursor-pointer">
                        Iniciar sesión
                    </button>

                    <button @click="showLoginModal = false"
                        class="border border-gray-500 hover:bg-gray-700 px-6 py-2 rounded-lg font-semibold text-gray-300 transition cursor-pointer">
                        Cancelar
                    </button>
                </div>
            </div>
        </div>

        <!-- Modal seleccionar cantidad de entradas -->
        <div v-if="showQuantityModal" class="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

            <div class="bg-gradient-to-br from-gray-900 via-black to-gray-800 
              border-2 border-gray-700 rounded-2xl p-8 max-w-md w-full 
              text-center shadow-2xl animate-fadeIn">

                <h2 class="text-2xl font-extrabold text-red-600 uppercase tracking-widest mb-4">
                    Seleccionar entradas
                </h2>

                <p class="text-gray-300 mb-6">
                    {{ evento.nombreEvento }}
                </p>

                <!-- Selector -->
                <div class="flex items-center justify-center gap-6 mb-6">

                    <button @click="cantidad > 1 && cantidad--" class="w-10 h-10 rounded-full bg-gray-700 hover:bg-gray-600 
               text-white text-xl font-bold transition cursor-pointer">
                        −
                    </button>

                    <span class="text-2xl font-bold text-white w-10 text-center">
                        {{ cantidad }}
                    </span>

                    <button @click="cantidad < evento.capacidad && cantidad++" class="w-10 h-10 rounded-full bg-gray-700 hover:bg-gray-600 
               text-white text-xl font-bold transition cursor-pointer">
                        +
                    </button>
                </div>

                <p class="text-sm text-gray-400 mb-6">
                    Entradas disponibles: {{ evento.capacidad }}
                </p>

                <!-- Acciones -->
                <div class="flex gap-4 justify-center">
                    <button @click="confirmarCompra" class="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg 
               font-bold text-white transition cursor-pointer">
                        Confirmar
                    </button>

                    <button @click="showQuantityModal = false" class="border border-gray-500 hover:bg-gray-700 px-6 py-2 
               rounded-lg font-semibold text-gray-300 transition cursor-pointer">
                        Cancelar
                    </button>
                </div>

            </div>
        </div>

        <Footer />
    </div>
</template>
