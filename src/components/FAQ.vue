<template>
  <div class="space-y-8">
    <!-- TENTANG PRODUK -->
    <div>
      <div class="flex items-center gap-3 mb-4">
        <div class="w-12 h-12 bg-[#FFB83D] rounded-xl flex items-center justify-center">
          <Package class="w-6 h-6 text-[#0F2A5F]" />
        </div>
        <h3 class="text-2xl font-bold text-[#0F2A5F]">Tentang Produk</h3>
      </div>

      <div class="space-y-3">
        <div
          v-for="(item, index) in productFAQs"
          :key="`product-${index}`"
          class="border border-gray-200 rounded-xl overflow-hidden hover:border-[#FFB83D] transition"
        >
          <button
            @click="toggle(`product-${index}`)"
            class="flex justify-between items-center w-full text-left p-5 hover:bg-gray-50 transition"
          >
            <span class="font-semibold text-[#0F2A5F] pr-4">{{ item.question }}</span>
            <ChevronDown
              :class="[
                'w-5 h-5 text-[#FFB83D] flex-shrink-0 transition-transform',
                openIndex === `product-${index}` ? 'rotate-180' : '',
              ]"
            />
          </button>

          <div
            v-if="openIndex === `product-${index}`"
            class="px-5 pb-5 text-gray-600 leading-relaxed"
          >
            {{ item.answer }}
          </div>
        </div>
      </div>
    </div>

    <!-- PEMESANAN -->
    <div>
      <div class="flex items-center gap-3 mb-4">
        <div class="w-12 h-12 bg-[#FFB83D] rounded-xl flex items-center justify-center">
          <ShoppingBag class="w-6 h-6 text-[#0F2A5F]" />
        </div>
        <h3 class="text-2xl font-bold text-[#0F2A5F]">Pemesanan</h3>
      </div>

      <div class="space-y-3">
        <div
          v-for="(item, index) in orderFAQs"
          :key="`order-${index}`"
          class="border border-gray-200 rounded-xl overflow-hidden hover:border-[#FFB83D] transition"
        >
          <button
            @click="toggle(`order-${index}`)"
            class="flex justify-between items-center w-full text-left p-5 hover:bg-gray-50 transition"
          >
            <span class="font-semibold text-[#0F2A5F] pr-4">{{ item.question }}</span>
            <ChevronDown
              :class="[
                'w-5 h-5 text-[#FFB83D] flex-shrink-0 transition-transform',
                openIndex === `order-${index}` ? 'rotate-180' : '',
              ]"
            />
          </button>

          <div
            v-if="openIndex === `order-${index}`"
            class="px-5 pb-5 text-gray-600 leading-relaxed"
          >
            {{ item.answer }}
          </div>
        </div>
      </div>
    </div>

    <!-- PENGIRIMAN -->
    <div>
      <div class="flex items-center gap-3 mb-4">
        <div class="w-12 h-12 bg-[#FFB83D] rounded-xl flex items-center justify-center">
          <Truck class="w-6 h-6 text-[#0F2A5F]" />
        </div>
        <h3 class="text-2xl font-bold text-[#0F2A5F]">Pengiriman</h3>
      </div>

      <div class="space-y-3">
        <div
          v-for="(item, index) in deliveryFAQs"
          :key="`delivery-${index}`"
          class="border border-gray-200 rounded-xl overflow-hidden hover:border-[#FFB83D] transition"
        >
          <button
            @click="toggle(`delivery-${index}`)"
            class="flex justify-between items-center w-full text-left p-5 hover:bg-gray-50 transition"
          >
            <span class="font-semibold text-[#0F2A5F] pr-4">{{ item.question }}</span>
            <ChevronDown
              :class="[
                'w-5 h-5 text-[#FFB83D] flex-shrink-0 transition-transform',
                openIndex === `delivery-${index}` ? 'rotate-180' : '',
              ]"
            />
          </button>

          <div
            v-if="openIndex === `delivery-${index}`"
            class="px-5 pb-5 text-gray-600 leading-relaxed"
          >
            {{ item.answer }}
          </div>
        </div>
      </div>
    </div>

    <!-- PENGEMBALIAN & GARANSI -->
    <div>
      <div class="flex items-center gap-3 mb-4">
        <div class="w-12 h-12 bg-[#FFB83D] rounded-xl flex items-center justify-center">
          <RotateCcw class="w-6 h-6 text-[#0F2A5F]" />
        </div>
        <h3 class="text-2xl font-bold text-[#0F2A5F]">Pengembalian & Garansi</h3>
      </div>

      <div class="space-y-3">
        <div
          v-for="(item, index) in returnFAQs"
          :key="`return-${index}`"
          class="border border-gray-200 rounded-xl overflow-hidden hover:border-[#FFB83D] transition"
        >
          <button
            @click="toggle(`return-${index}`)"
            class="flex justify-between items-center w-full text-left p-5 hover:bg-gray-50 transition"
          >
            <span class="font-semibold text-[#0F2A5F] pr-4">{{ item.question }}</span>
            <ChevronDown
              :class="[
                'w-5 h-5 text-[#FFB83D] flex-shrink-0 transition-transform',
                openIndex === `return-${index}` ? 'rotate-180' : '',
              ]"
            />
          </button>

          <div
            v-if="openIndex === `return-${index}`"
            class="px-5 pb-5 text-gray-600 leading-relaxed"
          >
            {{ item.answer }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Package, ShoppingBag, Truck, RotateCcw, ChevronDown } from 'lucide-vue-next'

const openIndex = ref(null)

function toggle(index) {
  openIndex.value = openIndex.value === index ? null : index
}

const productFAQs = [
  {
    question: 'Apakah produk FrozenFresh halal?',
    answer:
      'Ya, semua produk FrozenFresh telah bersertifikat halal dari MUI dan aman untuk dikonsumsi.',
  },
  {
    question: 'Berapa lama daya tahan produk frozen food?',
    answer:
      'Produk dapat bertahan hingga 6-12 bulan jika disimpan dengan benar di freezer pada suhu -18°C.',
  },
  {
    question: 'Bagaimana cara memasak produk frozen food?',
    answer:
      'Setiap produk memiliki petunjuk memasak di kemasan. Umumnya bisa digoreng, dikukus, atau di-oven tanpa dicairkan terlebih dahulu.',
  },
  {
    question: 'Apakah produk mengandung pengawet?',
    answer:
      'Tidak, produk kami diawetkan secara alami melalui proses pembekuan tanpa tambahan bahan pengawet kimia.',
  },
]

const orderFAQs = [
  {
    question: 'Bagaimana cara memesan produk FrozenFresh?',
    answer:
      'Anda dapat memesan melalui website kami dengan memilih produk, menambahkan ke keranjang, lalu melakukan checkout.',
  },
  {
    question: 'Berapa minimal pemesanan?',
    answer: 'Minimal pemesanan adalah Rp 100.000 untuk mendapatkan gratis ongkir ke area tertentu.',
  },
  {
    question: 'Metode pembayaran apa saja yang tersedia?',
    answer: 'Kami menerima transfer bank, e-wallet (GoPay, OVO, Dana), dan kartu kredit/debit.',
  },
  {
    question: 'Apakah bisa pesan dalam jumlah banyak untuk reseller?',
    answer:
      'Tentu! Kami menyediakan harga khusus untuk pembelian grosir. Silakan hubungi customer service kami.',
  },
]

const deliveryFAQs = [
  {
    question: 'Berapa lama waktu pengiriman?',
    answer:
      'Untuk area Jakarta dan sekitarnya 1-2 hari kerja. Untuk luar kota 2-4 hari kerja tergantung lokasi.',
  },
  {
    question: 'Apakah produk tetap beku saat sampai?',
    answer:
      'Ya, kami menggunakan cooler box dan dry ice untuk memastikan produk tetap beku hingga sampai ke tangan Anda.',
  },
  {
    question: 'Apakah ada biaya pengiriman?',
    answer:
      'Gratis ongkir untuk pembelian minimal Rp 150.000 untuk area tertentu. Cek detail di halaman checkout.',
  },
  {
    question: 'Apakah bisa kirim ke luar kota/pulau?',
    answer:
      'Bisa, kami melayani pengiriman ke seluruh Indonesia menggunakan jasa ekspedisi terpercaya dengan packaging khusus.',
  },
]

const returnFAQs = [
  {
    question: 'Bagaimana kebijakan pengembalian produk?',
    answer:
      'Kami menerima pengembalian dalam 24 jam jika produk rusak atau tidak sesuai pesanan dengan bukti foto dan video unboxing.',
  },
  {
    question: 'Apakah ada garansi uang kembali?',
    answer:
      'Ya, jika produk terbukti rusak karena kesalahan kami, kami akan mengganti produk atau mengembalikan uang 100%.',
  },
  {
    question: 'Bagaimana cara komplain jika ada masalah?',
    answer:
      'Hubungi customer service kami melalui WhatsApp atau email dengan menyertakan nomor pesanan dan bukti foto/video.',
  },
  {
    question: 'Apakah bisa tukar produk jika tidak cocok?',
    answer:
      'Maaf, untuk produk frozen food yang sudah dikirim tidak dapat ditukar kecuali ada kerusakan dari pihak kami.',
  },
]
</script>
