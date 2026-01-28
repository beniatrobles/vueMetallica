<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';

import Header from '../components/header.vue';
import Footer from '../components/footer.vue';

const route = useRoute();
const id = route.params.id;

const noticia = ref(null);
const loading = ref(true);
const error = ref(null);

const getNoticiaById = async () => {
  try {
    const response = await axios.get(`http://81.17.96.135:8082/news/${id}`);

    noticia.value = {
      ...response.data,
      imagen_url: `http://81.17.96.135:8082/images${response.data.imagenPath}`
    };
  } catch (err) {
    error.value = 'No se pudo cargar la noticia';
    console.error(err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  getNoticiaById();
});
</script>

<template>
  <div>
    <Header />

    <div class="min-h-screen bg-linear-to-b from-black via-gray-900 to-black">

      <!-- Loading -->
      <div v-if="loading" class="text-center text-white text-xl">
        Cargando noticia...
      </div>

      <!-- Error -->
      <div v-else-if="error" class="text-center text-red-400 text-xl">
        {{ error }}
      </div>

      <!-- Noticia -->
      <div
        v-else
        class="max-w-5xl mx-auto bg-gray-900/30 rounded-xl shadow-xl p-8"
      >
        <!-- Título -->
        <h1 class="text-8xl font-poppins text-white font-bold mb-4">
          {{ noticia.titulo }}
        </h1>

        <!-- Metadata -->
        <div class="flex gap-6 text-gray-400 mb-6">
          <span>📅 {{ noticia.fecha_publicacion }}</span>
          <span class="uppercase tracking-wide">🏷 {{ noticia.etiqueta }}</span>
        </div>

        <!-- Imagen -->
        <img
          :src="noticia.imagen_url"
          :alt="noticia.titulo"
          class="w-full max-h-[500px] object-cover rounded-lg shadow-md mb-8"
        />

        <!-- Contenido -->
        <div
          class="text-2xl max-w-none text-gray-200 leading-relaxed"
          v-html="noticia.contenido"
        ></div>
      </div>

    </div>
    <Footer />
  </div>
</template>
