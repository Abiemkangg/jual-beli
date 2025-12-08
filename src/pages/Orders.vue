<template>
  <div>
    <!-- HEADER -->
    <section class="bg-[#0F2A5F] text-white py-16">
      <div class="container mx-auto px-6 text-center">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">Riwayat Pesanan</h1>
        <p class="text-blue-100 text-lg">Lihat semua pesanan Anda di sini</p>
      </div>
    </section>

    <div class="container mx-auto px-6 py-12">
      <!-- LOADING STATE -->
      <div v-if="loading" class="space-y-4">
        <div v-for="i in 3" :key="i" class="bg-white rounded-2xl p-6 shadow-lg animate-pulse">
          <div class="flex justify-between mb-4">
            <div class="h-6 bg-gray-200 rounded w-32"></div>
            <div class="h-6 bg-gray-200 rounded w-24"></div>
          </div>
          <div class="h-4 bg-gray-200 rounded w-48 mb-4"></div>
          <div class="h-4 bg-gray-200 rounded w-full"></div>
        </div>
      </div>

      <!-- EMPTY STATE -->
      <div v-else-if="orders.length === 0" class="text-center py-20">
        <Package class="w-24 h-24 text-gray-300 mx-auto mb-6" />
        <h2 class="text-2xl font-bold text-[#0F2A5F] mb-4">Belum Ada Pesanan</h2>
        <p class="text-gray-600 mb-8">Mulai belanja dan buat pesanan pertama Anda!</p>
        <router-link
          to="/products"
          class="inline-block px-8 py-4 bg-[#0F2A5F] text-white rounded-full font-semibold hover:bg-[#0d2350] transition"
        >
          Belanja Sekarang
        </router-link>
      </div>

      <!-- ORDERS LIST -->
      <div v-else class="space-y-6">
        <div
          v-for="order in orders"
          :key="order.id"
          class="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition border border-gray-100"
        >
          <!-- ORDER HEADER -->
          <div class="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div>
              <div class="flex items-center gap-3 mb-2">
                <h3 class="text-xl font-bold text-[#0F2A5F]">{{ order.id }}</h3>
                <span
                  class="px-4 py-1 rounded-full text-sm font-semibold"
                  :class="getStatusClass(order.status)"
                >
                  {{ getStatusText(order.status) }}
                </span>
              </div>
              <p class="text-gray-500 text-sm">{{ formatDate(order.date) }}</p>
            </div>
            <button
              @click="selectedOrder = order"
              class="flex items-center gap-2 px-5 py-2 bg-[#0F2A5F] text-white rounded-full hover:bg-[#0d2350] transition"
            >
              <Eye class="w-4 h-4" />
              Detail
            </button>
          </div>

          <!-- ORDER ITEMS PREVIEW -->
          <div class="border-t border-gray-100 pt-4 mb-4">
            <div class="flex flex-wrap gap-2 mb-3">
              <span
                v-for="(item, idx) in order.items.slice(0, 3)"
                :key="idx"
                class="text-sm text-gray-600"
              >
                {{ item.name }} x{{ item.qty
                }}{{ idx < Math.min(order.items.length - 1, 2) ? ',' : '' }}
              </span>
              <span v-if="order.items.length > 3" class="text-sm text-gray-400">
                +{{ order.items.length - 3 }} produk lainnya
              </span>
            </div>
          </div>

          <!-- ORDER FOOTER -->
          <div class="flex items-center justify-between border-t border-gray-100 pt-4">
            <div>
              <p class="text-sm text-gray-500 mb-1">Total Pembayaran</p>
              <p class="text-2xl font-bold text-[#FFB83D]">
                Rp {{ order.totalPrice.toLocaleString() }}
              </p>
            </div>
            <div class="text-right">
              <p class="text-sm text-gray-500">{{ order.paymentMethod }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ORDER DETAIL MODAL -->
    <Teleport to="body">
      <div
        v-if="selectedOrder"
        class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        @click="selectedOrder = null"
      >
        <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" @click.stop>
          <!-- MODAL HEADER -->
          <div
            class="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between rounded-t-2xl"
          >
            <h2 class="text-2xl font-bold text-[#0F2A5F]">Detail Pesanan</h2>
            <button
              @click="selectedOrder = null"
              class="text-gray-400 hover:text-gray-600 transition"
            >
              <X class="w-6 h-6" />
            </button>
          </div>

          <div class="p-6 space-y-6">
            <!-- ORDER INFO -->
            <div>
              <h3 class="font-semibold text-[#0F2A5F] mb-3 flex items-center gap-2">
                <Info class="w-5 h-5" />
                Informasi Pesanan
              </h3>
              <div class="bg-gray-50 rounded-xl p-4 space-y-3">
                <div class="flex justify-between">
                  <span class="text-gray-600">ID Pesanan:</span>
                  <span class="font-semibold">{{ selectedOrder.id }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600">Tanggal:</span>
                  <span class="font-semibold">{{ formatDate(selectedOrder.date) }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600">Status:</span>
                  <span
                    class="px-3 py-1 rounded-full text-sm font-semibold"
                    :class="getStatusClass(selectedOrder.status)"
                  >
                    {{ getStatusText(selectedOrder.status) }}
                  </span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600">Pembayaran:</span>
                  <span class="font-semibold">{{ selectedOrder.paymentMethod }}</span>
                </div>
              </div>
            </div>

            <!-- SHIPPING INFO -->
            <div>
              <h3 class="font-semibold text-[#0F2A5F] mb-3 flex items-center gap-2">
                <MapPin class="w-5 h-5" />
                Informasi Pengiriman
              </h3>
              <div class="bg-gray-50 rounded-xl p-4 space-y-3">
                <div>
                  <span class="text-gray-600 text-sm">Telepon:</span>
                  <p class="font-semibold">{{ selectedOrder.phone }}</p>
                </div>
                <div>
                  <span class="text-gray-600 text-sm">Alamat:</span>
                  <p class="font-semibold">{{ selectedOrder.address }}</p>
                </div>
              </div>
            </div>

            <!-- DELIVERY STATUS -->
            <div>
              <h3 class="font-semibold text-[#0F2A5F] mb-3 flex items-center gap-2">
                <ShoppingBag class="w-5 h-5" />
                Status Pengiriman
              </h3>
              <div class="bg-gray-50 rounded-xl p-4">
                <div class="flex gap-6">
                  <label class="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="deliveryStatus"
                      :value="true"
                      v-model="selectedOrder.delivered"
                      @change="updateDeliveryStatus(selectedOrder.id, true)"
                      class="w-5 h-5 text-[#0F2A5F] focus:ring-[#FFB83D]"
                    />
                    <span class="font-semibold text-green-600">Terkirim</span>
                  </label>
                  <label class="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="deliveryStatus"
                      :value="false"
                      v-model="selectedOrder.delivered"
                      @change="updateDeliveryStatus(selectedOrder.id, false)"
                      class="w-5 h-5 text-[#0F2A5F] focus:ring-[#FFB83D]"
                    />
                    <span class="font-semibold text-red-600">Belum Terkirim</span>
                  </label>
                </div>
                <div v-if="selectedOrder.delivered">
                  <p class="text-sm text-green-600 mt-3 flex items-center gap-2">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fill-rule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Pesanan telah sampai ke tujuan
                  </p>

                  <!-- RATING SECTION -->
                  <div class="mt-4 pt-4 border-t border-gray-200">
                    <p class="text-sm font-semibold text-[#0F2A5F] mb-2">
                      Berikan Rating untuk Pesanan Ini:
                    </p>
                    <div class="flex items-center gap-2">
                      <button
                        v-for="star in 5"
                        :key="star"
                        @click="setRating(selectedOrder.id, star)"
                        @mouseenter="hoverRating = star"
                        @mouseleave="hoverRating = 0"
                        class="transition-transform hover:scale-110"
                      >
                        <Star
                          :class="[
                            'w-8 h-8 transition-colors',
                            star <= (hoverRating || selectedOrder.rating || 0)
                              ? 'fill-[#FFB83D] text-[#FFB83D]'
                              : 'fill-none text-gray-300',
                          ]"
                        />
                      </button>
                      <span
                        v-if="selectedOrder.rating"
                        class="ml-2 text-sm font-semibold text-[#FFB83D]"
                      >
                        {{ selectedOrder.rating }}/5
                      </span>
                    </div>
                    <p v-if="selectedOrder.rating" class="text-sm text-gray-600 mt-2">
                      Terima kasih atas rating Anda!
                    </p>
                  </div>
                </div>
                <p v-else class="text-sm text-orange-600 mt-3 flex items-center gap-2">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fill-rule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Pesanan sedang dalam pengiriman
                </p>
              </div>
            </div>

            <!-- ITEMS -->
            <div>
              <h3 class="font-semibold text-[#0F2A5F] mb-3 flex items-center gap-2">
                <ShoppingBag class="w-5 h-5" />
                Produk Dipesan
              </h3>
              <div class="space-y-3">
                <div
                  v-for="(item, idx) in selectedOrder.items"
                  :key="idx"
                  class="flex gap-4 bg-gray-50 rounded-xl p-4"
                >
                  <img
                    :src="item.image"
                    :alt="item.name"
                    class="w-20 h-20 object-cover rounded-lg"
                  />
                  <div class="flex-1">
                    <h4 class="font-semibold text-[#0F2A5F]">{{ item.name }}</h4>
                    <p class="text-sm text-gray-600">Qty: {{ item.qty }}</p>
                    <p class="text-[#FFB83D] font-semibold mt-1">
                      Rp {{ item.price.toLocaleString() }}
                    </p>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#0F2A5F]">
                      Rp {{ (item.price * item.qty).toLocaleString() }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- TOTAL -->
            <div class="border-t pt-4">
              <div class="flex items-center justify-between text-2xl font-bold">
                <span class="text-[#0F2A5F]">Total Pembayaran:</span>
                <span class="text-[#FFB83D]"
                  >Rp {{ selectedOrder.totalPrice.toLocaleString() }}</span
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Package, Eye, X, MapPin, ShoppingBag, Info, Star } from 'lucide-vue-next'
import { getOrders } from '@/data/orders.js'

const orders = ref([])
const selectedOrder = ref(null)
const loading = ref(true)
const hoverRating = ref(0)

onMounted(() => {
  setTimeout(() => {
    orders.value = getOrders()
    loading.value = false
  }, 500)
})

function getStatusClass(status) {
  const classes = {
    pending: 'bg-yellow-100 text-yellow-700',
    processing: 'bg-blue-100 text-blue-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
  }
  return classes[status] || 'bg-gray-100 text-gray-700'
}

function getStatusText(status) {
  const texts = {
    pending: 'Menunggu Pembayaran',
    processing: 'Sedang Diproses',
    completed: 'Selesai',
    cancelled: 'Dibatalkan',
  }
  return texts[status] || status
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function updateDeliveryStatus(orderId, isDelivered) {
  // Update status in localStorage
  const allOrders = getOrders()
  const orderIndex = allOrders.findIndex((o) => o.id === orderId)

  if (orderIndex !== -1) {
    allOrders[orderIndex].delivered = isDelivered
    localStorage.setItem('frozenFreshOrders', JSON.stringify(allOrders))

    // Update local state
    const localIndex = orders.value.findIndex((o) => o.id === orderId)
    if (localIndex !== -1) {
      orders.value[localIndex].delivered = isDelivered
    }
  }
}

function setRating(orderId, rating) {
  // Update rating in localStorage
  const allOrders = getOrders()
  const orderIndex = allOrders.findIndex((o) => o.id === orderId)

  if (orderIndex !== -1) {
    allOrders[orderIndex].rating = rating
    localStorage.setItem('frozenFreshOrders', JSON.stringify(allOrders))

    // Update local state
    const localIndex = orders.value.findIndex((o) => o.id === orderId)
    if (localIndex !== -1) {
      orders.value[localIndex].rating = rating
    }

    // Update selected order
    if (selectedOrder.value && selectedOrder.value.id === orderId) {
      selectedOrder.value.rating = rating
    }
  }
}
</script>
