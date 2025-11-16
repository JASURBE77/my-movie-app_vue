<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import InputSearchModal from './InputSearchModal.vue'
import IconSearch from './icons/IconSearch.vue'
import IconLanguage from './icons/IconLanguage.vue'

const isOpen = ref(false)
const openSearch = ref(false)
const searchText = ref('')

console.log(openSearch.value);

</script>


<template>
  <div class=" bg-black mx-auto">
    <InputSearchModal   :isOpen="openSearch" @close="openSearch = false"     />
    <div class="container">
          <nav>
      <div class="flex items-center justify-between p-6 relative">
        <!-- Left section -->
        <div class="flex items-center gap-5 max-[500px]:gap-2">
          <div class="md:hidden cursor-pointer text-white text-2xl" @click="isOpen = !isOpen">
            {{ isOpen ? '❌' : '☰' }}
          </div>
          <RouterLink to="/">
            <img src="../assets/Logo.svg" class="w-[5.5rem] lg:w-[9.5rem]" alt="Logo" />
          </RouterLink>
        </div>

        <!-- Mobile right -->
        <div class="flex md:hidden items-center gap-5 max-[500px]:gap-2 ">
       <div class="dropdown bg-transparent dropdown-end">
  <div tabindex="0" role="button" class="btn m-1"><IconLanguage class="text-white" />uzb</div>
  <ul tabindex="-1" class="dropdown-content absolute  menu  bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a>eng</a></li>
    <li><a> ru</a></li>
  </ul>
</div>
          <RouterLink to="/login">
            <button class="bg-red-600 text-white px-4 py-2 rounded">Войти</button>
          </RouterLink>
        </div>

        <!-- Desktop menu -->
        <ul class="hidden md:flex items-center gap-8 text-white">
          <li class="text-xl hover:text-gray-300 cursor-pointer">Главное</li>
          <li class="text-xl hover:text-gray-300 cursor-pointer">Каналы</li>
          <li class="text-xl hover:text-gray-300 cursor-pointer">Спорт</li>
          <li class="text-xl hover:text-gray-300 cursor-pointer" @click="openSearch = true">
            <IconSearch class="text-white" />

        </li>
        </ul>

        <!-- Desktop right -->
        <div class="hidden md:flex items-center gap-5">
          <div class="dropdown dropdown-end bg-transparent">
  <div tabindex="0" role="button" class="btn m-1 bg-transparent"><IconLanguage class="text-white" /> uzb</div>
  <ul tabindex="-1" class="dropdown-content menu bg-base-100 rounded-box z-1 bg-transparent w-52 p-2 shadow-sm">
    <li><a>eng</a></li>
    <li><a> ru</a></li>
  </ul>
</div>
          <RouterLink to="/login">
            <button class="bg-red-600 text-white px-4 py-2 rounded">Войти</button>
          </RouterLink>
        </div>
      </div>

      <!-- Mobile search -->
      <div class="flex items-center md:hidden mt-2">
        <input
          type="text"
          v-model="searchText"
          @input="openSearch = true"
          placeholder="search . . ."
          class="p-2 rounded-sm w-full text-white border-2 border-base-300 bg-black focus:outline-none"
        />
        <span class="text-xl -ml-10 cursor-pointer" @click="openSearch = true"><IconSearch class="text-white" /></span>
      </div>

      <!-- Mobile sidebar menu -->
      <div v-if="isOpen">
        <div class="fixed inset-0 bg-opacity-50 z-40" @click="isOpen = false"></div>
        <div
          class="fixed top-0 left-0 w-[60%] h-full bg-black shadow-xl z-50 transform transition-transform duration-300 ease-in-out"
          :style="{ transform: isOpen ? 'translateX(0)' : 'translateX(-100%)' }"
        >
          <div class="flex justify-end p-4 text-2xl cursor-pointer" @click="isOpen = false">✕</div>
          <ul class="flex flex-col gap-6 px-5 text-white text-xl">
            <li class="hover:text-gray-300 cursor-pointer">Главное</li>
            <li class="hover:text-gray-300 cursor-pointer">Каналы</li>
            <li class="hover:text-gray-300 cursor-pointer">Спорт</li>
            <li class="hover:text-gray-300 cursor-pointer">Контакты</li>
          </ul>
        </div>
      </div>

    </nav>
    </div>
  
  </div>
</template>
