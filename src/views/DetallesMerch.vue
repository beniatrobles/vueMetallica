<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import Footer from '../components/footer.vue'
import Header from '../components/header.vue'
import axios from 'axios'
import { useCarritoStore } from '../stores/carrito'

const carritoStore = useCarritoStore()

const router = useRouter()
const showLoginModal = ref(false)
const showQuantityModal = ref(false)
const cantidad = ref(1)

let props = defineProps({
    id: String
})

let merch = ref(null)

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
    // Llamamos al método de la store que acepta cantidad
    carritoStore.agregarMerchCantidad(merch.value, Number(cantidad.value))

    // Cerramos el modal
    showQuantityModal.value = false
}
onMounted(async () => {
    try {
        let response = await axios.get(`http://81.17.96.135:8082/merchs/${props.id}`)
        merch.value = {
            ...response.data,
            imagen_url: `http://81.17.96.135:8082/images/${response.data.imagenPath}`
        }
    } catch (error) {
        console.error('Error al conseguir los merchandising', error)
    }
})
</script>
<template>
    <Header />

    <div v-if="merch" class="max-w-6xl mx-auto px-6 py-12">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

            <!-- Imagen -->
            <div class="flex justify-center md:justify-start">
                <img :src="merch.imagen_url" :alt="merch.nombre"
                    class="rounded-6xl shadow-xl w-full max-w-4xl object-cover" />
            </div>

            <!-- Información -->
            <div class="space-y-6">
                <h1 class="text-5xl font-bold text-white">
                    {{ merch.nombre }}
                </h1>

                <p class="text-2xl font-semibold text-gray-200">
                    {{ merch.precio }} €
                </p>

                <!-- Stock -->
                <div>
                    <p v-if="merch.stock === 0" class="text-red-600 font-semibold">
                        No hay stock
                    </p>

                    <p v-else-if="merch.stock > 0 && merch.stock <= 40" class="text-orange-500 font-semibold">
                        Poco stock (quedan {{ merch.stock }} unidades)
                    </p>

                    <p v-else class="text-green-600 font-semibold">
                        Hay stock disponible
                    </p>
                </div>

                <!-- Descripción -->
                <p class="text-gray-400 leading-relaxed">
                    {{ merch.descripcion }}
                </p>

                <!-- Botón -->
                <button :disabled="merch.stock === 0" class="w-full md:w-auto px-6 py-3 rounded-lg font-semibold transition
                           bg-blue-600 hover:bg-blue-700 text-white cursor-pointer
                           disabled:bg-gray-400 disabled:cursor-not-allowed" @click="comprar">
                    Añadir al carrito
                </button>
            </div>
        </div>
    </div>


    <!-- ///////////////////////////////////// MODAL DE LOGIN ///////////////////////////////////////////////////////////////////////// -->
    <div v-if="showLoginModal" class="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

        <div class="bg-gradient-to-br from-gray-900 via-black to-gray-800 
              border-2 border-gray-700 rounded-2xl p-8 max-w-md w-full 
              text-center shadow-2xl animate-fadeIn">

            <p class="text-gray-300 text-lg mb-6">
                Debes iniciar sesión para comprar merchandising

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

    <!-- Modal seleccionar cantidad -->
    <div v-if="showQuantityModal" class="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

        <div class="bg-gradient-to-br from-gray-900 via-black to-gray-800 
              border-2 border-gray-700 rounded-2xl p-8 max-w-md w-full 
              text-center shadow-2xl animate-fadeIn">

            <h2 class="text-2xl font-extrabold text-red-500 uppercase tracking-widest mb-4">
                Seleccionar cantidad
            </h2>

            <p class="text-gray-300 mb-6">
                ¿Cuántas unidades deseas comprar?
            </p>

            <!-- Selector -->
            <div class="flex items-center justify-center gap-6 mb-6">

                <button @click="cantidad > 1 && cantidad--" class="w-10 h-10 rounded-full bg-gray-700 hover:bg-gray-600 
               text-white text-xl font-bold transition cursor-pointer"">
                    −
                </button>

                <span class="text-2xl font-bold text-white w-10 text-center">
                    {{ cantidad }}
                </span>

                <button @click="cantidad < merch.stock && cantidad++" class="w-10 h-10 rounded-full bg-gray-700 hover:bg-gray-600 
               text-white text-xl font-bold transition cursor-pointer">
                    +
                </button>
            </div>

            <p class="text-sm text-gray-400 mb-6">
                Stock disponible: {{ merch.stock }}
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
</template>
