<template>
  <div
    class="bg-white shadow-lg rounded-xl overflow-hidden hover:-translate-y-2 transition border border-gray-100 group"
  >
    <!-- GAMBAR -->
    <div class="relative">
      <img :src="image" alt="product image" class="w-full h-48 object-cover" />
      <!-- CATEGORY BADGE -->
      <span
        :class="[
          'absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold',
          categoryColor,
        ]"
      >
        {{ categoryLabel }}
      </span>
    </div>

    <div class="p-5">
      <!-- NAMA -->
      <h2 class="text-xl font-semibold text-[#0F2A5F] mb-2">
        {{ name }}
      </h2>

      <!-- HARGA -->
      <p class="text-lg font-bold text-[#FFB83D] mb-4">Rp {{ price.toLocaleString() }}</p>

      <router-link
        :to="`/product/${id}`"
        class="flex items-center justify-center gap-2 bg-[#0F2A5F] text-white py-3 rounded-full font-medium hover:bg-[#0d2350] transition"
      >
        <ShoppingCart class="w-4 h-4" />
        Tambah
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { ShoppingCart } from 'lucide-vue-next'

const props = defineProps({
  id: Number,
  name: String,
  price: Number,
  image: String,
  description: String,
  category: String,
})

const categoryLabel = computed(() => {
  const labels = {
    sosis: 'Sosis',
    nugget: 'Nugget',
    cireng: 'Cireng',
  }
  return labels[props.category] || 'produk'
})

const categoryColor = computed(() => {
  const colors = {
    sosis: 'bg-[#FFB83D] text-[#0F2A5F]',
    nugget: 'bg-[#FFB83D] text-[#0F2A5F]',
    cireng: 'bg-[#FFB83D] text-[#0F2A5F]',
  }
  return colors[props.category] || 'bg-gray-200 text-gray-700'
})
</script>
