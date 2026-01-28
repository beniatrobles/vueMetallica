<script setup>
import axios from 'axios';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

import fondo from '../assets/registerMetallica.jpg'

let username = ref('');
let email = ref('');
let password = ref('');

let error = ref('');

const router = useRouter();
const login = () => {
  router.push('/login');
};



const register = async () => {
  // Reset error
  error.value = '';

  // ✅ Validaciones básicas
  if(!username.value.trim()) {
    error.value = 'El nombre de usuario es obligatorio';
    return;
  }

  if(!email.value.trim()) {
    error.value = 'El email es obligatorio';
    return;
  }

  // Validar formato de email con regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailRegex.test(email.value)) {
    error.value = 'El email no tiene un formato válido';
    return;
  }

  if(!password.value.trim()) {
    error.value = 'La contraseña es obligatoria';
    return;
  }

  if(password.value.length < 6) {
    error.value = 'La contraseña debe tener al menos 6 caracteres';
    return;
  }

  // Si todo está bien, hacemos el POST
  try {
    await axios.post('http://81.17.96.135:8082/auth/register', {
      nombreUsuario: username.value,
      email: email.value,
      password: password.value
    });
    
    router.push('/login');
  } catch(e){
    if(e.response && e.response.data){
      error.value = e.response.data;
    } else {
      error.value = 'Error al registrar el usuario';
    }
  }
}


</script>

<template>
    <!-- Fondo -->
    <div class="min-h-screen bg-cover bg-center" :style="{ backgroundImage: `url(${fondo})` }">

        <div class="absolute top-6 left-6">
            <router-link to="/" class="thover:text-gray-400 transition-colors duration-300">
                ← Inicio
            </router-link>
        </div>


        <!-- Overlay oscuro -->
        <div class="min-h-screen bg-black/70 flex items-center justify-center">

            <!-- Card de registro -->
            <div class="w-full max-w-md bg-black/20 backdrop-blur-md rounded-xl shadow-2xl p-10 flex flex-col gap-8">

                <h1 class="text-3xl font-bold text-center text-gray-200">
                    Crear cuenta
                </h1>

                <div class="flex flex-col gap-5">
                    <div>
                        <label class="block text-xl font-medium text-gray-300 mb-1">
                            Nombre de usuario
                        </label>
                        <input v-model="username" type="text" placeholder="tu_usuario"
                            class="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>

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

                <button @click="register"
                    class="w-full border border-blue-600 text-blue-600 py-2 rounded-md font-semibold hover:bg-blue-50 transition cursor-pointer">
                    Registrarse
                </button>
                <button @click="login"
                    class="w-full border border-blue-600 text-blue-600 py-2 rounded-md font-semibold hover:bg-blue-50 transition cursor-pointer">
                    Iniciar Sesion
                </button>

                <p v-if="error" class="text-sm text-red-600 text-center">
                    {{ error }}
                </p>

            </div>
        </div>
    </div>
</template>