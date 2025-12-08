<template>
  <div class="container mx-auto px-6 py-12">
    <h1 class="text-3xl font-bold text-[#0F2A5F] mb-10 text-center">Keranjang Belanja</h1>

    <div v-if="cart.length > 0" class="grid md:grid-cols-3 gap-10">
      <!-- LIST PRODUK -->
      <div class="md:col-span-2 space-y-6">
        <div
          v-for="item in cart"
          :key="item.id"
          class="flex bg-white p-4 shadow-md rounded-xl border"
        >
          <!-- GAMBAR -->
          <img
            :src="item.image"
            class="w-28 h-28 object-cover rounded-lg border"
            alt="product image"
          />

          <!-- DETAIL PRODUK -->
          <div class="ml-4 w-full">
            <h2 class="text-xl font-semibold text-[#0F2A5F]">
              {{ item.name }}
            </h2>

            <p class="text-gray-600">Rp {{ item.price.toLocaleString() }}</p>

            <!-- QTY BUTTON -->
            <div class="flex items-center gap-3 mt-3">
              <button
                @click="decrease(item.id)"
                class="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                -
              </button>

              <span class="font-semibold">
                {{ item.qty }}
              </span>

              <button
                @click="increase(item.id)"
                class="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                +
              </button>
            </div>

            <button class="mt-3 text-red-600 hover:underline" @click="remove(item.id)">
              Hapus
            </button>
          </div>
        </div>
      </div>

      <!-- TOTAL BELANJA & CHECKOUT -->
      <div class="bg-white p-6 shadow-lg rounded-xl border h-max">
        <h3 class="text-xl font-bold text-[#0F2A5F] mb-4">Ringkasan Belanja</h3>

        <p class="text-lg font-semibold mb-6">
          Total:
          <span class="text-[#FFB83D]"> Rp {{ totalPrice.toLocaleString() }} </span>
        </p>

        <button
          v-if="!showCheckoutForm"
          @click="showCheckoutForm = true"
          class="w-full py-3 bg-[#FFB83D] text-[#0F2A5F] rounded-full font-semibold shadow hover:bg-[#f5b133] transition"
        >
          Checkout
        </button>

        <!-- CHECKOUT FORM -->
        <div v-else class="space-y-4">
          <!-- NOMOR TELEPON -->
          <div>
            <label class="block text-sm font-semibold text-[#0F2A5F] mb-2"> Nomor Telepon * </label>
            <input
              v-model="phone"
              type="tel"
              placeholder="08xx-xxxx-xxxx"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFB83D]"
              required
            />
          </div>

          <!-- ALAMAT -->
          <div>
            <label class="block text-sm font-semibold text-[#0F2A5F] mb-2">
              Alamat Pengantaran *
            </label>
            <textarea
              v-model="address"
              rows="3"
              placeholder="Masukkan alamat lengkap..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFB83D]"
              required
            ></textarea>
          </div>

          <!-- METODE PEMBAYARAN -->
          <div>
            <label class="block text-sm font-semibold text-[#0F2A5F] mb-3">
              Metode Pembayaran *
            </label>

            <div class="space-y-3">
              <!-- TUNAI -->
              <label
                class="flex items-center p-4 border-2 rounded-lg cursor-pointer transition"
                :class="
                  paymentMethod === 'tunai'
                    ? 'border-[#FFB83D] bg-[#FFF9F0]'
                    : 'border-gray-200 hover:border-gray-300'
                "
              >
                <input
                  type="radio"
                  v-model="paymentMethod"
                  value="tunai"
                  class="w-5 h-5 text-[#FFB83D] focus:ring-[#FFB83D]"
                />
                <div class="ml-3 flex items-center gap-3">
                  <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Banknote class="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p class="font-semibold text-[#0F2A5F]">Tunai (COD)</p>
                    <p class="text-xs text-gray-500">Bayar saat barang diterima</p>
                  </div>
                </div>
              </label>

              <!-- QRIS -->
              <label
                class="flex items-center p-4 border-2 rounded-lg cursor-pointer transition"
                :class="
                  paymentMethod === 'qris'
                    ? 'border-[#FFB83D] bg-[#FFF9F0]'
                    : 'border-gray-200 hover:border-gray-300'
                "
              >
                <input
                  type="radio"
                  v-model="paymentMethod"
                  value="qris"
                  class="w-5 h-5 text-[#FFB83D] focus:ring-[#FFB83D]"
                />
                <div class="ml-3 flex items-center gap-3">
                  <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <QrCode class="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p class="font-semibold text-[#0F2A5F]">QRIS</p>
                    <p class="text-xs text-gray-500">Scan & bayar dengan e-wallet</p>
                  </div>
                </div>
              </label>
            </div>
          </div>

          <!-- BUTTONS -->
          <div class="flex gap-3 pt-4">
            <button
              @click="cancelCheckout"
              class="flex-1 py-3 bg-gray-200 text-gray-700 rounded-full font-semibold hover:bg-gray-300 transition"
            >
              Batal
            </button>
            <button
              @click="processCheckout"
              :disabled="!isCheckoutValid"
              class="flex-1 py-3 bg-[#0F2A5F] text-white rounded-full font-semibold hover:bg-[#0d2350] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Proses Pembayaran
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- KOSONG -->
    <p v-else class="text-center text-xl mt-20 text-gray-500">Keranjang masih kosong</p>

    <!-- QR CODE MODAL -->
    <Teleport to="body">
      <div
        v-if="showQRModal"
        class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        @click="showQRModal = false"
      >
        <div
          class="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto p-8"
          @click.stop
        >
          <h2 class="text-2xl font-bold text-[#0F2A5F] mb-6 text-center">Pembayaran QRIS</h2>

          <div class="bg-gradient-to-br from-[#0F2A5F] to-[#1a3d7a] rounded-xl p-6 mb-6">
            <div class="bg-white rounded-lg p-4">
              <img :src="qrCodeData" alt="QR Code" class="w-full" />
            </div>
            <p class="text-white text-center mt-4 font-semibold">
              Scan QR Code dengan aplikasi e-wallet
            </p>
          </div>

          <div class="bg-[#FFF8E7] rounded-lg p-4 mb-6">
            <p class="text-sm text-gray-700 mb-2">
              <strong>Total Pembayaran:</strong>
            </p>
            <p class="text-3xl font-bold text-[#FFB83D]">Rp {{ totalPrice.toLocaleString() }}</p>
          </div>

          <div class="space-y-2 text-sm text-gray-600 mb-6">
            <p>✓ Scan QR Code menggunakan aplikasi e-wallet favorit Anda</p>
            <p>✓ Lakukan pembayaran sesuai nominal</p>
            <p>✓ Klik tombol "Konfirmasi Pembayaran" setelah selesai</p>
          </div>

          <div class="flex gap-4">
            <button
              @click="showQRModal = false"
              class="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-full font-semibold hover:bg-gray-50 transition"
            >
              Batal
            </button>
            <button
              @click="confirmOrder"
              class="flex-1 py-3 bg-[#0F2A5F] text-white rounded-full font-semibold hover:bg-[#0d2350] transition"
            >
              Konfirmasi Pembayaran
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Banknote, QrCode } from 'lucide-vue-next'
import { getCart, increaseQty, decreaseQty, removeFromCart, getTotalPrice } from '@/data/cart.js'
import { saveOrder } from '@/data/orders.js'

const router = useRouter()
const cart = ref(getCart())
const totalPrice = ref(getTotalPrice())
const showCheckoutForm = ref(false)
const showQRModal = ref(false)
const phone = ref('')
const address = ref('')
const paymentMethod = ref('tunai')
const qrCodeData = ref('')

const isCheckoutValid = computed(() => {
  return phone.value.trim() !== '' && address.value.trim() !== '' && paymentMethod.value !== ''
})

function increase(id) {
  increaseQty(id)
  cart.value = getCart()
  totalPrice.value = getTotalPrice()
}

function decrease(id) {
  decreaseQty(id)
  cart.value = getCart()
  totalPrice.value = getTotalPrice()
}

function remove(id) {
  removeFromCart(id)
  cart.value = getCart()
  totalPrice.value = getTotalPrice()
}

function cancelCheckout() {
  showCheckoutForm.value = false
  phone.value = ''
  address.value = ''
  paymentMethod.value = 'tunai'
}

function generateQRCode() {
  // Use static QRIS image from bank
  qrCodeData.value = '/qris/qris-FrozenFresh.jpg'
  showQRModal.value = true
}

function processCheckout() {
  if (!isCheckoutValid.value) {
    alert('Mohon lengkapi semua data!')
    return
  }

  if (paymentMethod.value === 'qris') {
    generateQRCode()
  } else {
    confirmOrder()
  }
}

function confirmOrder() {
  const orderData = {
    items: cart.value,
    totalPrice: totalPrice.value,
    phone: phone.value,
    address: address.value,
    paymentMethod: paymentMethod.value === 'tunai' ? 'Tunai (COD)' : 'QRIS',
  }

  const savedOrder = saveOrder(orderData)

  alert(
    `Pesanan ${savedOrder.id} berhasil dibuat!\n\nTotal: Rp ${totalPrice.value.toLocaleString()}\nPembayaran: ${orderData.paymentMethod}\n\nPesanan akan dikirim ke:\n${address.value}\n\nKontak: ${phone.value}`,
  )

  // Reset form and cart
  cancelCheckout()
  showQRModal.value = false
  localStorage.removeItem('cart')
  cart.value = []
  totalPrice.value = 0

  // Redirect to orders page
  setTimeout(() => {
    router.push('/orders')
  }, 1000)
}
</script>
