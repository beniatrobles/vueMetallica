<script setup>
import axios from 'axios';
import Footer from '../components/footer.vue';
import Header from '../components/header.vue';
import { ref,onMounted } from 'vue';
import { useRouter } from 'vue-router';


let albums = ref([])

let router = useRouter();

let getAlbums = async () =>{
    try {
        let response = await axios.get('http://81.17.96.135:8082/albums')
        albums.value = response.data.map(a =>({
            ...a,
            imagen_url: `http://81.17.96.135:8082/images/${a.portadaPath}`
        }))
        
    } catch (error) {
        console.error('Error al conseguir los albumes', error)
    }
}

let irDetalesAlbumes = (id) => {
    router.push(`/albums/${id}`)
}

onMounted(() => {
    getAlbums()
})
</script>

<template>
    <div >
        <Header />

        <div class="px-6 py-20 min-h-screen bg-linear-to-b from-black via-gray-900 to-black">
            <h1 class="font-poppins text-6xl text-white text-center font-semibold tracking-wide mb-20">Discografia</h1>

            <div class="grid grid-cols-4 gap-8">
                <div 
                    v-for="album in albums" 
                    :key="album.id"
                    @click="irDetalesAlbumes(album.id)"
                    class="flex flex-col cursor-pointer items-center  p-4 rounded-xl shadow-lg hover:scale-105 transform transition-transform duration-300"
                >
                    <img 
                        :src="album.imagen_url" 
                        class="w-80 h-80 object-cover rounded-md shadow-md" 
                        alt=""
                    >
                    <h2 class="mt-4 text-xl font-semibold text-white font-poppins text-center">
                        {{ album.titulo }}
                    </h2>
                    
                
                </div>
            </div>
        </div>

        <Footer />
    </div>
</template>
