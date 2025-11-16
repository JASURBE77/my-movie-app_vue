<script setup>
import { defineEmits, defineProps, ref , onMounted, computed } from "vue";
import IconSearch from "./icons/IconSearch.vue";
const data = ref([])

const InputMovieSearch = ref("")

const props = defineProps({
  isOpen: { type: Boolean, default: false }, // modalni ochiq/yopiq holati
});

const emit = defineEmits(["close"]);


const getdatabase = async () => {
  const response = await fetch('https://dummyjson.com/products')
  const json_response = await response.json()
  data.value = json_response.products

}

const getfilteredmodalSearchBase = computed(() => {
    return data.value.filter((eleme) => eleme.title.trim().toLowerCase().includes(InputMovieSearch.value.trim().toLowerCase()))
})



onMounted(() => {
  getdatabase()
})
function closeModal() {
  emit("close"); // parent componentga signal yuboradi
}
</script>

<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-32 z-50 px-4"
  >
    <div
      class="bg-[#1c1c1e] border border-white/10 w-full max-w-lg rounded-2xl p-5 shadow-xl"
    >
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-white text-xl font-semibold">Поиск</h2>
        <button @click="closeModal">
          <span class="text-gray-300 hover:text-white w-6 h-6">✕</span>
        </button>
      </div>
      <!-- input va list -->

      <div>
        <div
          class="flex items-center gap-3 bg-white/10 border border-white/20 px-4 py-3 rounded-xl mb-4"
        >
          <span class="text-gray-300"><IconSearch class="text-white" /></span>
          <input
            type="text"
            v-model="InputMovieSearch"
            placeholder="Введите название..."
            class="w-full bg-transparent outline-none text-white placeholder-gray-400"
          />
        </div>
        <ul class="space-y-3 max-h-80 overflow-y-auto pr-2">
          <li
            v-for="movie in getfilteredmodalSearchBase.slice(0, 10)"
            :key="movie.id"
            class="flex items-center gap-4 p-2 rounded-lg hover:bg-white/10 cursor-pointer transition"
          >
            <img
              class="w-14 h-20 object-cover rounded-md"
              src="../assets/absolutecinema.jpg"
              alt="movie.title"
            />
            <span class="text-white text-lg">{{ movie.title }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
