<template>
  <div class="min-h-screen bg-gray-50 py-12">
    <div class="container mx-auto px-6 max-w-5xl">
      <!-- LOADING SKELETON -->
      <div v-if="loading" class="bg-white shadow-lg rounded-2xl overflow-hidden">
        <SkeletonLoader type="product-detail" />
      </div>

      <!-- PRODUCT CONTENT -->
      <div v-else-if="product" class="bg-white shadow-lg rounded-2xl overflow-hidden">
        <div class="grid md:grid-cols-2 gap-8">
          <!-- GAMBAR -->
          <div class="relative">
            <img :src="product.image" class="w-full h-96 md:h-full object-cover" alt="product" />
            <span
              :class="[
                'absolute top-6 left-6 px-4 py-2 rounded-full text-sm font-semibold bg-[#FFB83D] text-[#0F2A5F]',
              ]"
            >
              {{ categoryLabel }}
            </span>
          </div>

          <!-- INFO -->
          <div class="p-8">
            <!-- NAMA -->
            <h1 class="text-4xl font-bold text-[#0F2A5F] mb-4">
              {{ product.name }}
            </h1>

            <!-- HARGA -->
            <div class="mb-6">
              <p class="text-3xl font-bold text-[#FFB83D]">
                Rp {{ product.price.toLocaleString() }}
              </p>
            </div>

            <!-- DESKRIPSI -->
            <div class="mb-8">
              <h3 class="font-semibold text-[#0F2A5F] mb-3">Deskripsi Produk</h3>
              <p class="text-gray-600 leading-relaxed">
                {{ product.description }}
              </p>
            </div>

            <!-- QUANTITY SELECTOR -->
            <div class="mb-8">
              <h3 class="font-semibold text-[#0F2A5F] mb-3">Jumlah</h3>
              <div class="flex items-center gap-4">
                <button
                  @click="decreaseQty"
                  class="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center text-[#0F2A5F] font-bold text-xl hover:bg-gray-300 transition"
                >
                  -
                </button>

                <span class="text-2xl font-bold text-[#0F2A5F] min-w-[3rem] text-center">
                  {{ quantity }}
                </span>

                <button
                  @click="increaseQty"
                  class="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center text-[#0F2A5F] font-bold text-xl hover:bg-gray-300 transition"
                >
                  +
                </button>
              </div>
            </div>

            <!-- TOMBOL -->
            <button
              @click="handleAddToCart"
              class="w-full py-4 bg-[#0F2A5F] text-white font-bold text-lg rounded-full shadow-lg hover:bg-[#0d2350] transition flex items-center justify-center gap-2"
            >
              <ShoppingCart class="w-5 h-5" />
              Tambah ke Keranjang
            </button>

            <!-- INFO TAMBAHAN -->
            <div class="mt-8 space-y-4">
              <div class="flex items-center gap-3 text-gray-600">
                <CheckCircle class="w-5 h-5 text-green-500" />
                <span>Produk halal dan bersertifikat</span>
              </div>
              <div class="flex items-center gap-3 text-gray-600">
                <CheckCircle class="w-5 h-5 text-green-500" />
                <span>Dikemas dalam kondisi higienis</span>
              </div>
              <div class="flex items-center gap-3 text-gray-600">
                <CheckCircle class="w-5 h-5 text-green-500" />
                <span>Tahan lama hingga 6-12 bulan</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- NOT FOUND -->
      <p v-else class="text-center text-xl text-gray-500 py-20">Produk tidak ditemukan.</p>
    </div>

    <!-- TOAST NOTIFICATION -->
    <Toast
      :show="showToast"
      title="Berhasil Ditambahkan!"
      :message="`${product?.name} telah ditambahkan ke keranjang (${quantity} item)`"
      @close="showToast = false"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { products } from '@/data/products.js'
import { addToCart } from '@/data/cart.js'
import { ShoppingCart, CheckCircle } from 'lucide-vue-next'
import Toast from '@/components/Toast.vue'
import SkeletonLoader from '@/components/SkeletonLoader.vue'

const route = useRoute()
const id = Number(route.params.id)

const product = products.find((p) => p.id === id)
const quantity = ref(1)
const showToast = ref(false)
const loading = ref(true)

onMounted(() => {
  // Simulate loading
  setTimeout(() => {
    loading.value = false
  }, 600)
})

const categoryLabel = computed(() => {
  const labels = {
    sosis: 'Sosis',
    nugget: 'Nugget',
    cireng: 'Cireng',
  }
  return labels[product?.category] || 'Produk'
})

function increaseQty() {
  quantity.value++
}

function decreaseQty() {
  if (quantity.value > 1) {
    quantity.value--
  }
}

function handleAddToCart() {
  if (product) {
    for (let i = 0; i < quantity.value; i++) {
      addToCart(product)
    }
    showToast.value = true
  }
}
</script>
