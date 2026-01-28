<script setup>
import { ref, onMounted } from 'vue';
import Footer from '../components/footer.vue';
import Header from '../components/header.vue';
import axios from 'axios';

let props = defineProps({
    id: String
})

let album = ref(null)
let openSongId = ref(null) // Para controlar qué canción está abierta

const toggleSong = (songId) => {
    openSongId.value = openSongId.value === songId ? null : songId
}

let getAlbum = async () => {
    try {
        let response = await axios.get(`http://81.17.96.135:8082/albums/${props.id}`)
        album.value = {
            ...response.data,
            imagen_url: `http://81.17.96.135:8082/images/${response.data.portadaPath}`
        }
    } catch (error) {
        console.error('Error al conseguir los álbumes', error)
    }
}

onMounted(() => {
    getAlbum()
})
</script>

<template>
    <div>
        <Header />

        <div class="flex justify-center">
            <div class="m-10 grid grid-cols-2 gap-16 max-w-6xl w-full" v-if="album">

               
                <div class="flex flex-col items-center">
                    <h1 class="font-poppins text-6xl md:text-6xl mb-8 text-center">{{ album.titulo }}</h1>
                    <img :src="album.imagen_url" :alt="album.titulo" class="rounded-lg shadow-xl w-[80%] md:w-full" />
                    <span class="font-poppins text-2xl m-4" >{{ album.descripcion }}</span>
                    <span class="font-poppins text-3xl">Fecha de lanzamiento: {{ album.fechaLanzamiento}}</span>
                </div>

                
                <div class="flex flex-col gap-4 w-full">
                    <!-- <h2 class="font-poppins text-4xl mb-4 text-center md:text-left">Lista de anciones</h2> -->

                    <div v-for="(song, index) in album.songs" :key="song.id" class="flex flex-col">

                        
                        <div class="flex items-center justify-between  bg-gray-800 rounded-lg p-4 shadow hover:shadow-lg transition-all cursor-pointer "
                            @click="toggleSong(song.id)">
                            <div class="flex items-center gap-4">
                                <span class="font-poppins text-2xl font-semibold text-gray-700 dark:text-gray-200">{{ index + 1 }}.</span>
                                <span class="font-poppins text-3xl text-gray-900 dark:text-gray-100">{{ song.titulo }}</span>
                            </div>

                            
                            <svg xmlns="http://www.w3.org/2000/svg"
                                class="h-6 w-6 transform transition-transform duration-300"
                                :class="{ 'rotate-90': openSongId === song.id }" fill="none" viewBox="0 0 24 24"
                                stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </div>

                        
                        <div v-if="openSongId === song.id" class="mt-2 w-full">
                            <iframe :src="song.enlaceCancion.replace('watch?v=', 'embed/')" width="100%" height="315"
                                frameborder="0" allowfullscreen class="rounded-lg shadow-md"></iframe>
                        </div>

                    </div>
                </div>

            </div>
        </div>

        <Footer />
    </div>
</template>
