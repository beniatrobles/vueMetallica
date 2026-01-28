<script setup>
import logo from '../assets/met-logo.png'
</script>

<template>
  <footer class="bg-black text-white font-poppins h-[350px]">
    <div class="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-6">
      
      <!-- Logo -->
      <div class="flex items-center gap-3">
        <img :src="logo" alt="Metallica Logo" class="w-30">
      </div>

      <!-- Redes sociales oficiales -->
      <div class="flex gap-4">
        <a href="https://www.facebook.com/Metallica/" target="_blank" rel="noopener noreferrer" class="hover:text-gray-400 transition-colors duration-300">Facebook</a>
        <a href="https://www.instagram.com/metallica/" target="_blank" rel="noopener noreferrer" class="hover:text-gray-400 transition-colors duration-300">Instagram</a>
        <a href="https://x.com/Metallica" target="_blank" rel="noopener noreferrer" class="hover:text-gray-400 transition-colors duration-300">X / Twitter</a>
        <a href="https://www.youtube.com/user/MetallicaTV" target="_blank" rel="noopener noreferrer" class="hover:text-gray-400 transition-colors duration-300">YouTube</a>
      </div>

    </div>

    <!-- Derechos de autor -->
    <div class="text-center text-gray-400 text-xs mt-4">
      &copy; 2025 Metallica. Todos los derechos reservados.
    </div>
  </footer>
</template>
