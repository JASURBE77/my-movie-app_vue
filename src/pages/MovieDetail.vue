<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import absolutecinema from '../assets/absolutecinema.jpg'

const route = useRoute()
const movieId = route.params.id
const data = ref([])
const movie = ref(null)

const getdatabase = async () => {
  const response = await fetch('https://dummyjson.com/products')
  const json_response = await response.json()
  data.value = json_response.products

  movie.value = data.value.find(item => item.id.toString() === movieId)
}

onMounted(() => {
  getdatabase()
})
</script>

<template>
  <div v-if="movie" class="container mx-auto px-4 py-8">
    <div class="flex flex-col md:flex-row gap-8 items-center md:items-start">

      <img
        :src="absolutecinema"
        :alt="movie.title"
        class="w-full max-w-[650px] h-auto rounded-xl shadow-lg"
      />

      <div class="text-white flex-1">
        <h1 class="text-3xl md:text-4xl font-bold mb-4">{{ movie.title }}</h1>
        <p class="mb-2 font-semibold">Rating: {{ movie.rating }}</p>
        <p class="mb-2">{{ movie.episodes ? "Все серии" : "Фильм" }}</p>
        <p class="text-gray-300 mt-4">{{ movie.description }}</p>

        <div class="mt-6 flex gap-4 flex-wrap">
          <button class="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition">
            Savatchaga
          </button>
          <button class="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition">
            Shikoyat qilish
          </button>
        </div>
      </div>
    </div>
  </div>

  <p v-else class="text-white text-center mt-10">Loading...</p>
</template>
