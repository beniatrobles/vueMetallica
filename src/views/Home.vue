<script setup>
import Header from '../components/header.vue';
import Footer from '../components/footer.vue';
import axios from 'axios';
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const news = ref([]);
const page = ref(0);       // Página actual
const size = 4;            // Noticias por página
const totalPages = ref(0); // Total de páginas

let router = useRouter();


let randomAlbums = ref([]);

const topMerch = ref([]);

const getNews = async () => {
  try {
    const response = await axios.get('http://81.17.96.135:8082/news/paginate', {
      params: { page: page.value, size }
    });

    news.value = response.data.content.map(n => ({
      ...n,
      imagen_url: `http://81.17.96.135:8082/images${n.imagenPath}`
    }));
    console.log(news.value);

    totalPages.value = response.data.totalPages;
  } catch (error) {
    console.error('Error al conseguir las noticias', error);
  }
};


const getRandomAlbums = async () => {
  try {
    const response = await axios.get('http://81.17.96.135:8082/albums/random');
    randomAlbums.value = response.data.map(a => ({
      ...a,
      imagen_url: `http://81.17.96.135:8082/images/${a.portadaPath}`
    }));
  } catch (error) {
    console.error('Error al conseguir los álbumes aleatorios', error);
  }
};


const getTopMerch = async () => {
  try {
    const response = await axios.get('http://81.17.96.135:8082/merchs/top5');
    topMerch.value = response.data.map(m => ({
      ...m,
      // Construimos la URL correcta para la imagen
      imagen_url: `http://81.17.96.135:8082/images/${m.imagenPath}`
    }));
  } catch (error) {
    console.error('Error al conseguir los productos merch', error);
  }
};

// Cambiar a página específica
const goToPage = (p) => {
  if (p >= 0 && p < totalPages.value) {
    page.value = p;
    getNews();
  }
};

// Flechas para avanzar / retroceder
const prevPage = () => goToPage(page.value - 1);
const nextPage = () => goToPage(page.value + 1);

let irDetalesAlbumes = (id) => {
  router.push(`/albums/${id}`)
}

let irDetallesMerech = (id) => {
    router.push(`/merch/${id}`)
}

onMounted(() => {
  getNews(),
    getRandomAlbums(),
    getTopMerch();
});
</script>

<template>
  <div>
    <Header />

    <div class="min-h-screen bg-linear-to-b from-black via-gray-900 to-black">

      <div class="m-10">
        <h1 class="font-poppins text-5xl text-white ml-60">Últimas noticias...</h1>
        <hr class="ml-60" />
      </div>

      <!-- Noticias -->
      <div class="flex justify-center">
        <ul>
          <li v-for="(neu, index) in news" :key="neu.id" class="m-10">
            <div :class="[
              'flex items-start gap-8 p-6 rounded-xl shadow-xl transform transition-transform duration-300 hover:scale-105',
              index % 2 === 0 ? 'flex-row' : 'flex-row-reverse',
              'bg-gradient-to-r from-gray-900/30 to-gray-900/10'
            ]">
              <img :src="neu.imagen_url" alt="Imagen de la noticia" class="mt-2 rounded-md shadow-md w-80" />

              <div class="ml-6 mr-6">
                <h3 class="text-xl text-white font-poppins">{{ neu.fechaPublicacion }}</h3>
                <h2 class="text-3xl font-semibold text-white font-poppins">{{ neu.titulo }}</h2>

                <router-link :to="{ name: 'DetallesNoticia', params: { id: neu.id } }"
                  class="font-poppins mt-2 inline-block px-4 py-2 border-2 border-blue-400 text-blue-400 rounded-lg font-semibold transition-colors duration-300 hover:bg-blue-400 hover:text-black">
                  Leer más...
                </router-link>

              </div>
            </div>
          </li>
        </ul>
      </div>

      <!-- Paginación -->
      <div class="flex justify-end items-center gap-2 m-10 mr-60">
        <button @click="prevPage" :disabled="page === 0"
          class="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50 hover:bg-gray-600 cursor-pointer">
          &larr;
        </button>

        <button v-for="p in totalPages" :key="p" @click="goToPage(p - 1)" :class="[
          'px-3 py-1 rounded',
          page === (p - 1)
            ? 'bg-blue-500 text-white'
            : 'bg-gray-700 text-white hover:bg-gray-600 cursor-pointer'
        ]">
          {{ p }}
        </button>

        <button @click="nextPage" :disabled="page >= totalPages - 1"
          class="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50 hover:bg-gray-600 cursor-pointer">
          &rarr;
        </button>
      </div>

      <br><br>

      <!-- Álbumes -->
      <div class="m-10">
        <h1 class="font-poppins text-5xl text-white mr-60 text-right">
          Selección de Álbumes Recomendados
        </h1>
        <hr class="mr-60" />
      </div>

      <div class="flex justify-center gap-8 my-20 flex-wrap">
        <div v-for="album in randomAlbums" :key="album.id" @click="irDetalesAlbumes(album.id)"
          class="flex flex-col cursor-pointer items-center bg-gray-900/20 p-4 rounded-xl shadow-lg hover:scale-105 transform transition-transform duration-300">
          <img :src="album.imagen_url" alt="Imagen del álbum" class="w-64 h-64 object-cover rounded-md shadow-md" />
          <h2 class="mt-4 text-xl font-semibold text-white font-poppins text-center">{{ album.titulo }}</h2>
        </div>
      </div>

      <!-- Merch -->
      <div class="m-10">
        <div class="flex justify-between">
          <h1 class="font-poppins text-5xl text-white ml-60">Artículos merch destacados</h1>
          <router-link
            class="font-poppins text-2xl text-white ml-60 hover:text-blue-400 cursor-pointer transition-colors duration-300"
            to="/merch">Ver todo ++</router-link>
        </div>
        <hr class="ml-60" />
      </div>

      <div class="flex gap-6 justify-center flex-wrap mt-20 p-8">
        <div v-for="m in topMerch" :key="m.id "
          class="flex flex-col items-center bg-gray-900/20 p-4 rounded-xl shadow-md hover:scale-105 transform transition-transform duration-300 cursor-pointer" @click="irDetallesMerech(m.id)">
          <img :src="m.imagen_url" :alt="m.nombre" class="w-48 h-48 object-cover rounded-md shadow-md" />
          <h2 class="mt-2 text-xl text-white text-center font-poppins">{{ m.nombre }}</h2>
        </div>
      </div>

    </div>

    <Footer />
  </div>
</template>
