<script setup>
import axios from 'axios';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

import fondo from '../assets/loginMetallica.jpg';

const email = ref('');
const password = ref('');
const error = ref('');
const router = useRouter();


const showSuccessModal = ref(false);
const usernameLogged = ref('');

// Redirigir a registro
const register = () => {
  router.push('/register');
};

// Función de login
const login = async () => {
  error.value = '';

  // Validaciones básicas
  if (!email.value.trim() || !password.value.trim()) {
    error.value = 'Email y contraseña son obligatorios';
    return;
  }

  try {
    // POST a backend
    const response = await axios.post('http://81.17.96.135:8082/auth/login', {
      email: email.value,
      password: password.value
    });

    // Recibimos JWT y nombre del usuario desde backend
    const token = response.data.token;
    const username = response.data.nombreUsuario;

    // Guardarlo en localStorage
    localStorage.setItem('jwt_token', token);
    localStorage.setItem('username', username);




    window.dispatchEvent(new Event('user-logged-in'));

    showSuccessModal.value = true;
    usernameLogged.value = username;

    // Redirigir a la página protegida
    setTimeout(() => {
      showSuccessModal.value = false;
      router.push('/');
    }, 2000);

  } catch (e) {
    if (e.response && e.response.status === 401) {
      error.value = 'Email o contraseña incorrectos';
    } else {
      error.value = 'Error al iniciar sesión';
      console.error(e);
    }
  }
};
</script>

<template>

  <!-- Fondo -->
  <div class="min-h-screen bg-cover bg-center" :style="{ backgroundImage: `url(${fondo})` }">


    <!-- Modal de login exitoso -->
<div v-if="showSuccessModal"
     class="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
  <div class="bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-8 rounded-2xl shadow-2xl border-2  flex flex-col items-center space-y-4">
    

    <h2 class="text-2xl font-extrabold uppercase tracking-wider drop-shadow-lg text-yellow-400">
      ¡Login exitoso!
    </h2>

    <p class="text-lg text-gray-300 font-semibold">
      Bienvenido, <span class="text-white">{{ usernameLogged }}</span>
    </p>

  </div>
</div>

    <div class="absolute top-6 left-6">
      <router-link to="/" class="hover:text-gray-400 transition-colors duration-300">
        ← Inicio
      </router-link>
    </div>
    <!-- Overlay oscuro -->
    <div class="min-h-screen bg-black/70 flex items-center justify-center">

      <!-- Card de login -->
      <div class="w-full max-w-md bg-black/20 backdrop-blur-md rounded-xl shadow-2xl p-10 flex flex-col gap-8">

        <h1 class="text-3xl font-bold text-center text-gray-200">
          Iniciar sesión
        </h1>

        <div class="flex flex-col gap-5">
          <div>
            <label class="block text-xl font-medium text-gray-300 mb-1">
              Email
            </label>
            <input v-model="email" type="email" placeholder="correo@ejemplo.com"
              class="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div>
            <label class="block text-xl font-medium text-gray-300 mb-1">
              Contraseña
            </label>
            <input v-model="password" type="password" placeholder="••••••••"
              class="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>

        <div class="flex gap-4">
          <button @click="login"
            class="flex-1 border border-blue-600 text-blue-600 py-2 rounded-md font-semibold hover:bg-blue-50 transition cursor-pointer">
            Iniciar Sesion
          </button>

          <button @click="register"
            class="flex-1 border border-blue-600 text-blue-600 py-2 rounded-md font-semibold hover:bg-blue-50 transition cursor-pointer">
            Regístrarse
          </button>
        </div>

        <p v-if="error" class="text-sm text-red-600 text-center">
          {{ error }}
        </p>

      </div>
    </div>
  </div>
</template>