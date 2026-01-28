<script setup>
import axios from 'axios';
import Footer from '../components/footer.vue';
import Header from '../components/header.vue';
import { ref, onMounted } from 'vue';

let props = defineProps({
    id: String
})

let member = ref(null)

let getMember = async () => {
    try {
        let response = await axios.get(`http://81.17.96.135:8082/members/${props.id}`)
        member.value = response.data

        member.value = {
            ...response.data,
            imagen_url: `http://81.17.96.135:8082/images/${response.data.imagenPath}`
        }
    } catch (error) {
        console.error('Error al conseguir los miembros', error)
    }
}


onMounted(() => {
    getMember()
})



</script>

<template>
    <div>

        <Header></Header>
        <div class="m-10">
            <div v-if="member">
                <h1 class="font-poppins text-6xl text-white text-center font-semibold tracking-wide mb-20">{{
                    member.nombre }}</h1>
                <div
                    class="max-w-6xl mx-auto bg-gray-900/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-700/40 p-12">
                    <div class="flex gap-14 items-start">

                        <!-- Imagen -->
                        <div class="w-1/3">
                            <img :src="member.imagen_url" :alt="member.nombre"
                                class="rounded-2xl shadow-xl object-cover w-full h-[450px]" />
                        </div>

                        <!-- Información -->
                        <div class="flex-1 text-white space-y-6">

                            <!-- Rol -->
                            <p class="text-xl text-gray-400 uppercase tracking-wide">
                                {{ member.rol }}
                            </p>

                            <!-- Biografía -->
                            <p class="text-lg leading-relaxed text-gray-300">
                                {{ member.biografia }}
                            </p>

                            <!-- Fechas -->
                            <div class="grid grid-cols-2 gap-10 mt-10">

                                <div>
                                    <p class="text-sm text-gray-500">Fecha de nacimiento</p>
                                    <p class="text-lg">{{ member.fechaNacimiento }}</p>
                                </div>

                                <div>
                                    <p class="text-sm text-gray-500">Ingreso a la banda</p>
                                    <p class="text-lg">{{ member.fechaIngreso }}</p>
                                </div>

                                <div>
                                    <p class="text-sm text-gray-500">Fecha Salida</p>

                                    <span v-if="member.fechaSalida == null"
                                        class="inline-block px-4 py-1 rounded-full bg-green-600/20 text-green-400 font-semibold">
                                        Miembro actual
                                    </span>

                                    <span v-else
                                        class="inline-block px-4 py-1 rounded-full bg-red-600/20 text-red-400 font-semibold">
                                        {{ member.fechaSalida }}
                                    </span>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <Footer></Footer>

    </div>
</template>