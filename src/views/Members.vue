<script setup>
import Header from '../components/header.vue';
import Footer from '../components/footer.vue';
import axios from 'axios';
import { ref, onMounted} from 'vue';
import { useRouter } from 'vue-router';


let members = ref([])

const router = useRouter();

let getMembers = async () => {
    try {
        let response = await axios.get('http://81.17.96.135:8082/members')
        members.value = response.data.map(a => ({
            ...a,
            imagen_url: `http://81.17.96.135:8082/images/${a.imagenPath}`
        }));

    } catch (error) {
        console.error('Error al conseguir los miembros', error)
    }


}

let irDetallesMiembro = (id) => {
    router.push(`/members/${id}`)
}

onMounted(() => {
    getMembers()
})




</script>

<template>
    <div class="min-h-screen bg-linear-to-b from-black via-gray-900 to-black">
        <Header />

        <div class="px-6 py-20 max-w-7xl mx-auto cursor-pointer">
            <h1 class="font-poppins text-6xl text-white text-center font-semibold tracking-wide mb-20">
                Miembros de Metallica
            </h1>

            <div class="grid gap-16 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 place-items-center">
                <div v-for="member in members" :key="member.id" @click="irDetallesMiembro(member.id)"
                    class="group bg-gray-900/70 p-10 rounded-3xl shadow-2xl border border-gray-700/40 backdrop-blur-lg transition transform hover:-translate-y-2 hover:shadow-[0_0_35px_rgba(0,0,0,0.7)] hover:bg-gray-900/90 max-w-lg w-full">
                    <img :src="member.imagen_url" :alt="member.nombre"
                        class="rounded-2xl shadow-xl w-full h-96 object-cover transition-transform group-hover:scale-105 duration-500" />

                    <h2 class="text-white text-3xl font-bold mt-8 text-center group-hover:text-gray-300 transition">
                        {{ member.nombre }}
                    </h2>

                    <p class="text-gray-400 text-center mt-3 text-lg">
                        {{ member.rol }}
                    </p>
                </div>
            </div>
        </div>

        <Footer />
    </div>
</template>