<script setup>
import axios from 'axios';
import Footer from '../components/footer.vue';
import Header from '../components/header.vue';
import { onMounted, ref ,computed} from 'vue';
import { useRouter } from 'vue-router';


let categorias = ref([])
let merch = ref([])
let categoriaSeleccionada = ref('')

let router = useRouter();


let getCategories = async () => {
    try {
        let response = await axios.get('http://81.17.96.135:8082/merchs/categorias')
        categorias.value = response.data
    } catch (error) {
        console.error('Error al conseguir las categorias', error)
    }
}

let getMerch = async () => {
    try {
        let response = await axios.get('http://81.17.96.135:8082/merchs')
        merch.value = response.data.map(a => ({
            ...a,
            imagen_url: `http://81.17.96.135:8082/images/${a.imagenPath}`
        }))
    } catch (error) {
        console.error('Error al conseguir los merchandising', error)
    }
}

let merchFiltrado = computed(()=>{
    if(!categoriaSeleccionada.value){
        return merch.value;
    }

    return merch.value.filter(m => m.categoria === categoriaSeleccionada.value)
})


let irDetallesMerech = (id) => {
    router.push(`/merch/${id}`)
}

onMounted(() => {
    getCategories(),
    getMerch()
})

console.log(merch)
    


</script>

<template>
    <div>
        <Header></Header>
        <div class="px-6 py-20 min-h-screen bg-linear-to-b from-black via-gray-900 to-black">
            <h1 class="font-poppins text-6xl text-white text-center font-semibold tracking-wide mb-20">Merchandising</h1>
            <div class="flex justify-end mb-10 mr-8">
                <select
                    v-model="categoriaSeleccionada"
                    class="px-4 py-2 rounded bg-gray-800 text-white border border-gray-600"
                >
                    <option value="">Todas las categorías</option>

                    <option
                        v-for="categoria in categorias"
                        :key="categoria"
                        :value="categoria"
                    >
                        {{ categoria }}
                    </option>
                </select>
            </div>

            <div>
                <div class="grid grid-cols-4 gap-8">
                    <div v-for="m in merchFiltrado" :key="m.id" @click="irDetallesMerech(m.id)"
                        class="flex flex-col cursor-pointer items-center  p-4 rounded-xl shadow-lg hover:scale-105 transform transition-transform duration-300">
                        <img :src="m.imagen_url" alt="Imagen del evento"
                            class="w-80 h-80 object-cover rounded-md shadow-md" />
                        <h2 class="mt-4 text-xl font-semibold text-white font-poppins text-center">{{ m.nombre }}</h2>
                        <p class="text-2xl">{{ m.precio }}€</p>
                    </div>
                </div>

            </div>

        </div>
        <Footer></Footer>
    </div>

</template>