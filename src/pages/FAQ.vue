<template>
  <div>
    <!-- HEADER -->
    <section class="bg-[#0F2A5F] text-white py-16">
      <div class="container mx-auto px-6 text-center">
        <div
          class="w-20 h-20 bg-[#FFB83D] rounded-2xl flex items-center justify-center mb-6 mx-auto"
        >
          <HelpCircle class="w-10 h-10 text-[#0F2A5F]" />
        </div>
        <h1 class="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
        <p class="text-blue-100 text-lg">Temukan jawaban untuk pertanyaan yang sering diajukan</p>
      </div>
    </section>

    <div class="container mx-auto px-6 py-16">
      <FAQ />

      <!-- MASIH ADA PERTANYAAN -->
      <section
        class="mt-20 bg-gradient-to-r from-[#0F2A5F] to-[#1a3d7a] text-white rounded-2xl p-10 text-center"
      >
        <h2 class="text-3xl font-bold mb-4">Masih Ada Pertanyaan?</h2>
        <p class="text-blue-100 mb-8">Tim customer service kami siap membantu Anda</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/6282254355447"
            target="_blank"
            class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#FFB83D] text-[#0F2A5F] rounded-full font-semibold hover:bg-[#f5b133] transition"
          >
            <MessageCircle class="w-5 h-5" />
            Hubungi via WhatsApp (+62 822-5435-5447)
          </a>
          <router-link
            to="/contact"
            class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-full font-semibold hover:bg-white/20 transition"
          >
            <Mail class="w-5 h-5" />
            Kirim Email
          </router-link>
        </div>
      </section>

      <!-- TIPS BERBELANJA -->
      <section class="mt-20">
        <h2 class="text-3xl font-bold text-[#0F2A5F] text-center mb-12">
          Tips Berbelanja di FrozenFresh
        </h2>

        <div class="grid md:grid-cols-3 gap-8">
          <div class="text-center">
            <div
              class="w-16 h-16 bg-[#FFB83D] rounded-2xl flex items-center justify-center mb-4 mx-auto"
            >
              <span class="text-3xl font-bold text-[#0F2A5F]">1</span>
            </div>
            <h3 class="text-xl font-bold text-[#0F2A5F] mb-3">Cek Promo Rutin</h3>
            <p class="text-gray-600">
              Kunjungi halaman produk kami secara berkala untuk mendapatkan promo spesial & tangga
              tertentu. Follow Instagram @frozenfresh untuk update promo terbaru!
            </p>
          </div>

          <div class="text-center">
            <div
              class="w-16 h-16 bg-[#FFB83D] rounded-2xl flex items-center justify-center mb-4 mx-auto"
            >
              <span class="text-3xl font-bold text-[#0F2A5F]">2</span>
            </div>
            <h3 class="text-xl font-bold text-[#0F2A5F] mb-3">Manfaatkan Gratis Ongkir</h3>
            <p class="text-gray-600">
              Beli minimal Rp 150.000 untuk mendapatkan gratis ongkir untuk area Jabodetabek. Lebih
              hemat jika pesan bareng teman atau keluarga!
            </p>
          </div>

          <div class="text-center">
            <div
              class="w-16 h-16 bg-[#FFB83D] rounded-2xl flex items-center justify-center mb-4 mx-auto"
            >
              <span class="text-3xl font-bold text-[#0F2A5F]">3</span>
            </div>
            <h3 class="text-xl font-bold text-[#0F2A5F] mb-3">Simpan dengan Benar</h3>
            <p class="text-gray-600">
              Simpan produk di freezer dengan suhu -18°C untuk hasil terbaik. Jangan lupa tandai
              tanggal beli untuk track kesegaran produk!
            </p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import FAQ from '@/components/FAQ.vue'
import { HelpCircle, MessageCircle, Mail } from 'lucide-vue-next'
</script>
