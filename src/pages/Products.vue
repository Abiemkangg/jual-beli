<template>
  <div>
    <!-- HEADER -->
    <section class="bg-[#0F2A5F] text-white py-16">
      <div class="container mx-auto px-6 text-center">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">Produk Kami</h1>
        <p class="text-blue-100 text-lg">Pilihan frozen food premium berkualitas tinggi</p>
      </div>
    </section>

    <div class="container mx-auto px-6 py-12">
      <!-- SEARCH BAR WITH SUGGESTIONS -->
      <div class="max-w-2xl mx-auto mb-12 relative">
        <div class="relative">
          <input
            v-model="searchQuery"
            @focus="showSuggestions = true"
            @input="handleSearchInput"
            type="text"
            placeholder="Cari produk frozen food..."
            class="w-full px-6 py-4 pl-14 pr-4 rounded-full border-2 border-gray-200 focus:border-[#FFB83D] focus:outline-none text-lg"
          />
          <Search class="w-6 h-6 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <button
            v-if="searchQuery"
            @click="clearSearch"
            class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X class="w-5 h-5" />
          </button>
        </div>

        <!-- SEARCH SUGGESTIONS DROPDOWN -->
        <div
          v-if="showSuggestions && searchSuggestions.length > 0"
          class="absolute z-10 w-full mt-2 bg-white rounded-xl shadow-xl border border-gray-200 max-h-96 overflow-y-auto"
        >
          <div
            v-for="product in searchSuggestions"
            :key="product.id"
            @click="selectProduct(product)"
            class="flex items-center gap-4 p-4 hover:bg-gray-50 cursor-pointer transition border-b border-gray-100 last:border-0"
          >
            <img
              :src="product.image"
              :alt="product.name"
              class="w-16 h-16 object-cover rounded-lg"
            />
            <div class="flex-1">
              <h4 class="font-semibold text-[#0F2A5F]" v-html="highlightText(product.name)"></h4>
              <p class="text-sm text-gray-600">Rp {{ product.price.toLocaleString() }}</p>
            </div>
            <span class="px-3 py-1 bg-[#FFB83D] text-[#0F2A5F] text-xs font-semibold rounded-full">
              {{ product.category }}
            </span>
          </div>
        </div>

        <!-- NO RESULTS -->
        <div
          v-if="showSuggestions && searchQuery && searchSuggestions.length === 0"
          class="absolute z-10 w-full mt-2 bg-white rounded-xl shadow-xl border border-gray-200 p-6 text-center"
        >
          <p class="text-gray-500">Produk tidak ditemukan</p>
        </div>
      </div>

      <!-- FILTER BUTTONS -->
      <div class="flex flex-wrap justify-center gap-4 mb-12">
        <button
          @click="selectedCategory = 'all'"
          :class="[
            'px-6 py-3 rounded-full font-semibold transition',
            selectedCategory === 'all'
              ? 'bg-[#0F2A5F] text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300',
          ]"
        >
          Semua Produk
        </button>

        <button
          @click="selectedCategory = 'sosis'"
          :class="[
            'px-6 py-3 rounded-full font-semibold transition',
            selectedCategory === 'sosis'
              ? 'bg-[#0F2A5F] text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300',
          ]"
        >
          Sosis
        </button>

        <button
          @click="selectedCategory = 'nugget'"
          :class="[
            'px-6 py-3 rounded-full font-semibold transition',
            selectedCategory === 'nugget'
              ? 'bg-[#0F2A5F] text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300',
          ]"
        >
          Nugget
        </button>

        <button
          @click="selectedCategory = 'cireng'"
          :class="[
            'px-6 py-3 rounded-full font-semibold transition',
            selectedCategory === 'cireng'
              ? 'bg-[#0F2A5F] text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300',
          ]"
        >
          Cireng
        </button>
      </div>

      <!-- LOADING SKELETON -->
      <div v-if="loading" class="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        <SkeletonLoader v-for="i in 8" :key="i" type="product-card" />
      </div>

      <!-- GRID PRODUK -->
      <div v-else class="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        <ProductCard v-for="item in filteredProducts" :key="item.id" v-bind="item" />
      </div>

      <!-- EMPTY STATE -->
      <div v-if="!loading && filteredProducts.length === 0" class="text-center py-20">
        <p class="text-gray-500 text-lg">Tidak ada produk di kategori ini</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search, X } from 'lucide-vue-next'
import ProductCard from '../components/ProductCard.vue'
import SkeletonLoader from '../components/SkeletonLoader.vue'
import { products } from '../data/products.js'

const route = useRoute()
const router = useRouter()
const selectedCategory = ref('all')
const searchQuery = ref('')
const loading = ref(true)
const showSuggestions = ref(false)

// Check if there's a category or search query parameter
onMounted(() => {
  if (route.query.category) {
    selectedCategory.value = route.query.category
  }
  if (route.query.search) {
    searchQuery.value = route.query.search
  }

  // Simulate loading
  setTimeout(() => {
    loading.value = false
  }, 800)
})

const filteredProducts = computed(() => {
  let filtered = products

  // Filter by category
  if (selectedCategory.value !== 'all') {
    filtered = filtered.filter((p) => p.category === selectedCategory.value)
  }

  // Filter by search query
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(
      (p) => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query),
    )
  }

  return filtered
})

const searchSuggestions = computed(() => {
  if (!searchQuery.value.trim()) return []

  const query = searchQuery.value.toLowerCase()
  return products
    .filter(
      (p) => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query),
    )
    .slice(0, 5) // Limit to 5 suggestions
})

const handleSearchInput = () => {
  showSuggestions.value = searchQuery.value.trim().length > 0
}

const selectProduct = (product) => {
  showSuggestions.value = false
  searchQuery.value = ''
  router.push(`/product/${product.id}`)
}

const clearSearch = () => {
  searchQuery.value = ''
  showSuggestions.value = false
}

const highlightText = (text) => {
  if (!searchQuery.value.trim()) return text

  const regex = new RegExp(`(${searchQuery.value.trim()})`, 'gi')
  return text.replace(regex, '<mark class="bg-[#FFB83D] text-[#0F2A5F] px-1 rounded">$1</mark>')
}
</script>
