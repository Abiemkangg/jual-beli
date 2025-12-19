<template>
  <div>
    
    <section class="relative bg-gradient-to-br from-blue-50 to-white py-8 md:py-12">
      <div class="container mx-auto px-4 md:px-6">
        <div class="grid md:grid-cols-2 gap-8 md:gap-12 items-center">

          <div class="mt-0 md:-mt-8">
            <h1
              class="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-[#0F2A5F] mb-3 md:mb-4 leading-tight"
            >
              Fresh & Frozen<br />
              <span class="text-[#FFB83D]">Ready Anytime!!</span>
            </h1>

            <p class="text-gray-600 text-sm sm:text-base md:text-lg mb-6 md:mb-8 leading-relaxed">
              Nikmati berbagai pilihan makanan beku berkualitas tinggi yang praktis, lezat, dan
              bergizi untuk keluarga Anda. Siap kapan pun Anda butuhkan!
            </p>

            <router-link
              to="/products"
              class="inline-flex items-center gap-2 px-8 py-4 bg-[#0F2A5F] text-white rounded-full shadow-xl font-semibold hover:bg-[#0d2350] transition transform hover:scale-105"
            >
              <ShoppingCart class="w-5 h-5" />
              Order Now
            </router-link>

            <!-- ICONS ROW -->
            <div class="flex gap-3 sm:gap-4 md:gap-6 mt-6 md:mt-10">
              <div @click="selectProduct('sosis')" class="text-center group cursor-pointer">
                <div
                  class="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl md:rounded-2xl flex items-center justify-center mb-1 md:mb-2 mx-auto overflow-hidden group-hover:scale-105 transition-all"
                  :class="
                    selectedCategory === 'sosis'
                      ? 'bg-[#0F2A5F] ring-2 md:ring-4 ring-[#FFB83D]'
                      : 'bg-[#FFB83D]'
                  "
                >
                  <img
                    src="/foto/kimbo-sosis-bakar mini-original-keju-500g.jpeg"
                    alt="Sosis"
                    class="w-full h-full object-cover"
                  />
                </div>
                <p
                  class="text-xs sm:text-sm font-medium"
                  :class="
                    selectedCategory === 'sosis' ? 'text-[#0F2A5F] font-bold' : 'text-gray-700'
                  "
                >
                  Sosis
                </p>
              </div>
              <div @click="selectProduct('nugget')" class="text-center group cursor-pointer">
                <div
                  class="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl md:rounded-2xl flex items-center justify-center mb-1 md:mb-2 mx-auto overflow-hidden group-hover:scale-105 transition-all"
                  :class="
                    selectedCategory === 'nugget'
                      ? 'bg-[#0F2A5F] ring-2 md:ring-4 ring-[#FFB83D]'
                      : 'bg-[#FFB83D]'
                  "
                >
                  <img
                    src="/foto/zaitun-nugget-crispy-500g.jpeg"
                    alt="Nugget"
                    class="w-full h-full object-cover"
                  />
                </div>
                <p
                  class="text-xs sm:text-sm font-medium"
                  :class="
                    selectedCategory === 'nugget' ? 'text-[#0F2A5F] font-bold' : 'text-gray-700'
                  "
                >
                  Nugget
                </p>
              </div>
              <div @click="selectProduct('cireng')" class="text-center group cursor-pointer">
                <div
                  class="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl md:rounded-2xl flex items-center justify-center mb-1 md:mb-2 mx-auto overflow-hidden group-hover:scale-105 transition-all"
                  :class="
                    selectedCategory === 'cireng'
                      ? 'bg-[#0F2A5F] ring-2 md:ring-4 ring-[#FFB83D]'
                      : 'bg-[#FFB83D]'
                  "
                >
                  <img
                    src="/foto/cireng-original.jpeg"
                    alt="Cireng"
                    class="w-full h-full object-cover"
                  />
                </div>
                <p
                  class="text-xs sm:text-sm font-medium"
                  :class="
                    selectedCategory === 'cireng' ? 'text-[#0F2A5F] font-bold' : 'text-gray-700'
                  "
                >
                  Cireng
                </p>
              </div>
            </div>
          </div>

          <!-- RIGHT IMAGE -->
          <div class="relative">
            <div
              class="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl p-8 shadow-2xl"
            >
              <img
                :src="selectedProductImage"
                :alt="selectedProductName"
                class="w-full h-auto rounded-2xl shadow-lg transition-all duration-500"
              />
              <div
                class="absolute bottom-8 right-8 bg-[#0F2A5F] text-white px-6 py-3 rounded-full shadow-xl"
              >
                <p class="text-sm font-semibold">Premium Quality Frozen Food</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FEATURE ICONS -->
    <section class="py-10 md:py-16 bg-white">
      <div class="container mx-auto px-4 md:px-6">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          <div class="text-center">
            <div
              class="w-14 h-14 md:w-20 md:h-20 bg-[#FFB83D] rounded-xl md:rounded-2xl flex items-center justify-center mb-2 md:mb-4 mx-auto hover:scale-110 transition"
            >
              <Award class="w-7 h-7 md:w-10 md:h-10 text-[#0F2A5F]" />
            </div>
            <h3 class="font-semibold text-[#0F2A5F] mb-1 md:mb-2 text-sm md:text-base">Kualitas Premium</h3>
            <p class="text-xs md:text-sm text-gray-600">Bahan pilihan berkualitas tinggi</p>
          </div>

          <div class="text-center">
            <div
              class="w-14 h-14 md:w-20 md:h-20 bg-[#0F2A5F] rounded-xl md:rounded-2xl flex items-center justify-center mb-2 md:mb-4 mx-auto hover:scale-110 transition"
            >
              <Shield class="w-7 h-7 md:w-10 md:h-10 text-[#FFB83D]" />
            </div>
            <h3 class="font-semibold text-[#0F2A5F] mb-1 md:mb-2 text-sm md:text-base">Halal & Higienis</h3>
            <p class="text-xs md:text-sm text-gray-600">Tersertifikasi halal dan aman</p>
          </div>

          <div class="text-center">
            <div
              class="w-14 h-14 md:w-20 md:h-20 bg-[#FFB83D] rounded-xl md:rounded-2xl flex items-center justify-center mb-2 md:mb-4 mx-auto hover:scale-110 transition"
            >
              <Truck class="w-7 h-7 md:w-10 md:h-10 text-[#0F2A5F]" />
            </div>
            <h3 class="font-semibold text-[#0F2A5F] mb-1 md:mb-2 text-sm md:text-base">Pengiriman Cepat</h3>
            <p class="text-xs md:text-sm text-gray-600">Dikirim dalam kondisi beku</p>
          </div>

          <div class="text-center">
            <div
              class="w-14 h-14 md:w-20 md:h-20 bg-[#0F2A5F] rounded-xl md:rounded-2xl flex items-center justify-center mb-2 md:mb-4 mx-auto hover:scale-110 transition"
            >
              <Star class="w-7 h-7 md:w-10 md:h-10 text-[#FFB83D]" />
            </div>
            <h3 class="font-semibold text-[#0F2A5F] mb-1 md:mb-2 text-sm md:text-base">Terpercaya</h3>
            <p class="text-xs md:text-sm text-gray-600">Dipercaya ribuan keluarga</p>
          </div>
        </div>
      </div>
    </section>

    <!-- KATEGORI POPULER -->
    <section class="py-12 md:py-20 bg-gray-50">
      <div class="container mx-auto px-4 md:px-6">
        <div class="text-center mb-8 md:mb-12">
          <h2 class="text-2xl md:text-3xl lg:text-4xl font-bold text-[#0F2A5F] mb-2 md:mb-3">Kategori Populer</h2>
          <p class="text-gray-600 text-sm md:text-base lg:text-lg">Pilihan favorit pelanggan kami</p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          <router-link
            to="/products?category=sosis"
            class="bg-white rounded-xl md:rounded-2xl p-4 md:p-8 shadow-lg hover:-translate-y-2 transition transform text-center group"
          >
            <div
              class="bg-[#FFB83D] w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-6 group-hover:scale-110 transition overflow-hidden"
            >
              <img
                src="/foto/kimbo-sosis-bakar mini-original-keju-500g.jpeg"
                alt="Sosis"
                class="w-full h-full object-cover"
              />
            </div>
            <h3 class="text-base md:text-xl font-bold text-[#0F2A5F]">Sosis</h3>
          </router-link>

          <router-link
            to="/products?category=nugget"
            class="bg-white rounded-xl md:rounded-2xl p-4 md:p-8 shadow-lg hover:-translate-y-2 transition transform text-center group"
          >
            <div
              class="bg-[#FFB83D] w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-6 group-hover:scale-110 transition overflow-hidden"
            >
              <img
                src="/foto/zaitun-nugget-crispy-500g.jpeg"
                alt="Nugget"
                class="w-full h-full object-cover"
              />
            </div>
            <h3 class="text-base md:text-xl font-bold text-[#0F2A5F]">Nugget</h3>
          </router-link>

          <router-link
            to="/products?category=cireng"
            class="bg-white rounded-xl md:rounded-2xl p-4 md:p-8 shadow-lg hover:-translate-y-2 transition transform text-center group col-span-2 md:col-span-1"
          >
            <div
              class="bg-[#FFB83D] w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-6 group-hover:scale-110 transition overflow-hidden"
            >
              <img
                src="/foto/cireng-original.jpeg"
                alt="Cireng"
                class="w-full h-full object-cover"
              />
            </div>
            <h3 class="text-base md:text-xl font-bold text-[#0F2A5F]">Cireng</h3>
          </router-link>
        </div>
      </div>
    </section>

    <!-- TESTIMONI PELANGGAN -->
    <section class="py-12 md:py-20 bg-white">
      <div class="container mx-auto px-4 md:px-6">
        <div class="text-center mb-8 md:mb-12">
          <h2 class="text-2xl md:text-3xl lg:text-4xl font-bold text-[#0F2A5F] mb-2 md:mb-3">Testimoni Pelanggan</h2>
          <p class="text-gray-600 text-sm md:text-base lg:text-lg">Apa kata mereka tentang FrozenFresh</p>
        </div>

        <div class="grid md:grid-cols-3 gap-6 md:gap-8">
          <div
            class="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition"
          >
            <div class="flex gap-1 mb-4">
              <Star class="w-5 h-5 fill-[#FFB83D] text-[#FFB83D]" />
              <Star class="w-5 h-5 fill-[#FFB83D] text-[#FFB83D]" />
              <Star class="w-5 h-5 fill-[#FFB83D] text-[#FFB83D]" />
              <Star class="w-5 h-5 fill-[#FFB83D] text-[#FFB83D]" />
              <Star class="w-5 h-5 fill-[#FFB83D] text-[#FFB83D]" />
            </div>
            <p class="text-gray-700 mb-6 leading-relaxed italic">
              "Produk FrozenFresh sangat membantu saya sebagai ibu bekerja. Praktis dan anak-anak
              suka!"
            </p>
            <p class="font-semibold text-[#0F2A5F]">Ibu Sarah</p>
          </div>

          <div
            class="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition"
          >
            <div class="flex gap-1 mb-4">
              <Star class="w-5 h-5 fill-[#FFB83D] text-[#FFB83D]" />
              <Star class="w-5 h-5 fill-[#FFB83D] text-[#FFB83D]" />
              <Star class="w-5 h-5 fill-[#FFB83D] text-[#FFB83D]" />
              <Star class="w-5 h-5 fill-[#FFB83D] text-[#FFB83D]" />
              <Star class="w-5 h-5 fill-[#FFB83D] text-[#FFB83D]" />
            </div>
            <p class="text-gray-700 mb-6 leading-relaxed italic">
              "Dimsum dan nuggetnya enak banget! Halal dan bersih. Recommended untuk semua
              keluarga."
            </p>
            <p class="font-semibold text-[#0F2A5F]">Bapak Andi</p>
          </div>

          <div
            class="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition"
          >
            <div class="flex gap-1 mb-4">
              <Star class="w-5 h-5 fill-[#FFB83D] text-[#FFB83D]" />
              <Star class="w-5 h-5 fill-[#FFB83D] text-[#FFB83D]" />
              <Star class="w-5 h-5 fill-[#FFB83D] text-[#FFB83D]" />
              <Star class="w-5 h-5 fill-[#FFB83D] text-[#FFB83D]" />
              <Star class="w-5 h-5 fill-[#FFB83D] text-[#FFB83D]" />
            </div>
            <p class="text-gray-700 mb-6 leading-relaxed italic">
              "Harga terjangkau dengan kualitas premium. Packaging rapi dan frozen tetap terjaga!"
            </p>
            <p class="font-semibold text-[#0F2A5F]">Ibu Maya</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA SECTION -->
    <section class="py-12 md:py-20 bg-gradient-to-r from-[#0F2A5F] to-[#1a3d7a]">
      <div class="container mx-auto px-4 md:px-6 text-center">
        <h2 class="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 md:mb-4">Siap Mencoba FrozenFresh?</h2>
        <p class="text-blue-100 text-sm md:text-base lg:text-lg mb-6 md:mb-8 max-w-2xl mx-auto">
          Pesan sekarang dan nikmati kelezatan frozen food premium untuk keluarga Anda
        </p>
        <router-link
          to="/products"
          class="inline-block px-6 md:px-10 py-3 md:py-4 bg-[#FFB83D] text-[#0F2A5F] rounded-full shadow-2xl font-bold text-base md:text-lg hover:bg-[#f5b133] transition transform hover:scale-105"
        >
          Mulai Belanja Sekarang
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ShoppingCart, Package, Award, Shield, Truck, Star } from 'lucide-vue-next'

const selectedCategory = ref('sosis')

const productImages = {
  sosis: '/foto/kimbo-sosis-bakar mini-original-keju-500g.jpeg',
  nugget: '/foto/zaitun-nugget-crispy-500g.jpeg',
  cireng: '/foto/cireng-original.jpeg',
}

const productNames = {
  sosis: 'Sosis Bakar Keju Premium',
  nugget: 'Nugget Ayam Krispi',
  cireng: 'Cireng Salju',
}

const selectedProductImage = computed(() => productImages[selectedCategory.value])
const selectedProductName = computed(() => productNames[selectedCategory.value])

function selectProduct(category) {
  selectedCategory.value = category
}
</script>

<style scoped>
/* Additional animations if needed */
</style>
