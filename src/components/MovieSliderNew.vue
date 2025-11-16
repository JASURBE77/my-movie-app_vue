<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const data = ref([])
const getdatabase = async () => {
    const response = await fetch('https://dummyjson.com/products')
    const json_response = await response.json()
    data.value = json_response.products
}
onMounted(() => {
  getdatabase()
})
</script>
<template>
    <div class="container">
        <h2 class="font-bold text-2xl md:text-3xl mb-6 text-white">Смотреть сейчас</h2>

    <!-- Movies -->
    <div class="overflow-x-auto scrollbar-hide py-5 px-2">
      <div class="flex gap-4">
        <div
          v-for="movie in data"
          :key="movie.id"
         @click="router.push(`/movie/${movie.id}`)"
          class="relative w-[400px] h-[250px] rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer flex-shrink-0"
        >
          <img
            src="../assets/absolutecinema.jpg"
            alt="movie.title"
            class="w-full h-full object-cover"
          />

          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>

          <!-- Top left badges -->
          <div class="absolute top-3 left-3 flex flex-col gap-2">
            <div v-if="movie.rating" class="flex items-center gap-1 bg-yellow-400 text-black px-2 py-1 rounded font-semibold text-sm">
              <span>🏆 {{ movie.rating }}</span>
            </div>
            <div v-if="movie.top" class="flex items-center gap-1 bg-purple-600 text-white px-2 py-1 rounded font-semibold text-sm">
              ⚡ Top-10
            </div>
          </div>

          <!-- Bottom info -->
          <div class="absolute bottom-0 left-0 p-4 w-full text-white">
            <h3 class="text-xl font-bold mb-1">{{ movie.title }}</h3>
            <span class="bg-red-600 px-2 py-1 text-sm rounded font-medium">
              {{ movie.episodes ? 'Все серии' : 'Фильм' }}
            </span>
          </div>
        </div>
      </div>
    </div>
    </div>
</template>