<script setup>
import { ref } from 'vue'

const phoneNumber = ref('')
// const postCode= async () => {}
</script>

<template>
  <div class="relative min-h-screen w-full bg-black overflow-hidden">
    <!-- Background image + gradient -->
    <div class="absolute inset-0">
      <img
        src="https://yastatic.net/s3/passport-auth-customs/customs/_/28d2b488.jpg"
        class="w-full h-full object-cover opacity-40"
        alt="bg"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-black/20 to-black/70"></div>
    </div>

    <!-- Login card -->
    <div class="relative z-10 flex items-center justify-center min-h-screen px-4">
      <div class="w-full max-w-md bg-[#1e1e22]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl">
        
        <div class="flex justify-center mb-2">
          <h1 class="text-xl font-bold">Яндекс ID</h1>
        </div>
        <p class="text-center text-gray-300 text-sm mb-4">
          Войдите с Яндекс ID
        </p>

        <!-- Input -->
        <div class="bg-white/10 border border-white/10 rounded-xl flex items-center px-4 py-3">
          <!-- Flag -->
          <div class="w-9 h-6 rounded bg-white overflow-hidden mr-3">
            <img
              src="https://flagcdn.com/w320/uz.png"
              alt="uz"
              class="w-full h-full object-cover"
            />
          </div>

          <input
            v-model="phoneNumber"
            type="number" 
            v-if="!phoneNumber.startsWith('+998')"
            maxlength="12"
            placeholder="+998 (00) 000-00-00"
            class="flex-1 bg-transparent text-white outline-none placeholder-gray-400"
          />

          <button @click="phoneNumber = ''" class="text-gray-400 hover:text-white">✕</button>
        </div>

        <!-- Buttons -->
        <button class="mt-5 w-full bg-white text-black font-semibold py-3 rounded-xl hover:bg-gray-200 transition">
          Далее
        </button>

        <button class="mt-3 w-full py-3 rounded-xl bg-white/10 border border-white/10 text-white hover:bg-white/20 transition">
          Другой способ входа
        </button>

        <p class="text-gray-400 text-xs text-center mt-6">
          Яндекс ID — ключ для всех сервисов
        </p>

      </div>
    </div>
  </div>
</template>
