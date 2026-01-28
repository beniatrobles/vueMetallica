<script setup>
import axios from 'axios';
import Footer from '../components/footer.vue';
import Header from '../components/header.vue';
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

let eventos = ref([])

const router = useRouter()

let getEventos = async () => {
    try {
        let response = await axios.get('http://81.17.96.135:8082/eventos')
        eventos.value = response.data.map(a => ({
            ...a,
            imagen_url: `http://81.17.96.135:8082/images/${a.posterPath}`
        }))
    } catch (error) {
        console.error('Error al conseguir los eventos', error)
    }
}


const irDetallesEventos = (id) => {
    router.push(`/events/${id}`)
}

onMounted(() => {
    getEventos()
})

console.log(eventos)




</script>

<template>
    <div>
        <Header />
        <div class="px-6 py-20 min-h-screen bg-linear-to-b from-black via-gray-900 to-black">
            <h1 class="font-poppins text-6xl text-white text-center font-semibold tracking-wide mb-20">M72 TOUR</h1>


            <div class="">
                <div class="grid grid-cols-4 gap-8">
                    <div v-for="evento in eventos" :key="evento.id" @click="irDetallesEventos(evento.id)"
                        class="flex flex-col cursor-pointer items-center  p-4 rounded-xl shadow-lg hover:scale-105 transform transition-transform duration-300">
                        <img :src="evento.imagen_url" alt="Imagen del evento"
                            class="w-80 h-80 object-cover rounded-md shadow-md" />
                        <h2 class="mt-4 text-xl font-semibold text-white font-poppins text-center">{{
                            evento.nombreEvento }}
                        </h2>
                        <p class="text-2xl">{{ evento.fecha }}</p>
                    </div>
                </div>
            </div>

        </div>


        <Footer />
    </div>

</template>