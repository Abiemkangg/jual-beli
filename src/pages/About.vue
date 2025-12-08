<template>
  <div>
    <!-- HEADER -->
    <section class="bg-[#0F2A5F] text-white py-16">
      <div class="container mx-auto px-6 text-center">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">Tentang FrozenFresh</h1>
        <p class="text-blue-100 text-lg max-w-2xl mx-auto">
          Perusahaan frozen food premium yang menghadirkan solusi praktis untuk keluarga Indonesia
        </p>
      </div>
    </section>

    <!-- PROFIL PERUSAHAAN -->
    <section class="py-16 bg-white">
      <div class="container mx-auto px-6">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-3xl font-bold text-[#0F2A5F] mb-6">Profil Perusahaan</h2>
            <p class="text-gray-600 leading-relaxed mb-4">
              FrozenFresh didirikan dengan visi untuk menyediakan frozen food berkualitas premium
              yang aman, halal, dan praktis untuk semua keluarga Indonesia.
            </p>
            <p class="text-gray-600 leading-relaxed mb-4">
              Dengan menggunakan bahan-bahan pilihan terbaik dan teknologi pembekuan modern, kami
              memastikan setiap produk tetap segar dan lezat hingga sampai ke tangan Anda.
            </p>
            <p class="text-gray-600 leading-relaxed">
              Kami berkomitmen untuk terus berinovasi menghadirkan produk-produk baru yang sesuai
              dengan selera dan kebutuhan masyarakat Indonesia.
            </p>
          </div>

          <div class="relative">
            <img
              src="/foto/about-hero.jpg"
              alt="FrozenFresh Family"
              class="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- VISI & MISI -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-6">
        <div class="grid md:grid-cols-2 gap-10">
          <!-- VISI -->
          <div class="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <div class="w-16 h-16 bg-[#FFB83D] rounded-2xl flex items-center justify-center mb-6">
              <Target class="w-8 h-8 text-[#0F2A5F]" />
            </div>
            <h3 class="text-2xl font-bold text-[#0F2A5F] mb-4">Visi Kami</h3>
            <p class="text-gray-600 leading-relaxed">
              Menjadi perusahaan frozen food terdepan di Indonesia yang dipercaya oleh jutaan
              keluarga sebagai pilihan utama untuk makanan berkualitas, praktis, dan sehat.
            </p>
          </div>

          <!-- MISI -->
          <div class="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <div class="w-16 h-16 bg-[#0F2A5F] rounded-2xl flex items-center justify-center mb-6">
              <Lightbulb class="w-8 h-8 text-[#FFB83D]" />
            </div>
            <h3 class="text-2xl font-bold text-[#0F2A5F] mb-4">Misi Kami</h3>
            <ul class="space-y-3 text-gray-600">
              <li class="flex items-start gap-3">
                <CheckCircle class="w-5 h-5 text-[#FFB83D] mt-1 flex-shrink-0" />
                <span
                  >Menghadirkan produk frozen food berkualitas premium dengan harga terjangkau</span
                >
              </li>
              <li class="flex items-start gap-3">
                <CheckCircle class="w-5 h-5 text-[#FFB83D] mt-1 flex-shrink-0" />
                <span>Menjaga standar kebersihan dan kehalalan dalam setiap proses produksi</span>
              </li>
              <li class="flex items-start gap-3">
                <CheckCircle class="w-5 h-5 text-[#FFB83D] mt-1 flex-shrink-0" />
                <span>Memberikan pelayanan terbaik kepada pelanggan</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- NILAI PRODUK KAMI -->
    <section class="py-16 bg-white">
      <div class="container mx-auto px-6">
        <h2 class="text-3xl font-bold text-[#0F2A5F] text-center mb-12">Nilai Produk Kami</h2>

        <div class="grid md:grid-cols-3 gap-8">
          <div class="text-center">
            <div
              class="w-24 h-24 bg-gradient-to-br from-[#0F2A5F] to-[#1a3d7a] rounded-2xl flex items-center justify-center mb-6 mx-auto"
            >
              <Snowflake class="w-12 h-12 text-[#FFB83D]" />
            </div>
            <h3 class="text-xl font-bold text-[#0F2A5F] mb-3">Fresh & Frozen</h3>
            <p class="text-gray-600 leading-relaxed">
              Kami memastikan produk tetap segar dengan teknologi pembekuan terkini
            </p>
          </div>

          <div class="text-center">
            <div
              class="w-24 h-24 bg-gradient-to-br from-[#0F2A5F] to-[#1a3d7a] rounded-2xl flex items-center justify-center mb-6 mx-auto"
            >
              <Award class="w-12 h-12 text-[#FFB83D]" />
            </div>
            <h3 class="text-xl font-bold text-[#0F2A5F] mb-3">Halal & Berkualitas</h3>
            <p class="text-gray-600 leading-relaxed">
              Semua produk bersertifikasi halal dan melalui kontrol kualitas ketat
            </p>
          </div>

          <div class="text-center">
            <div
              class="w-24 h-24 bg-gradient-to-br from-[#0F2A5F] to-[#1a3d7a] rounded-2xl flex items-center justify-center mb-6 mx-auto"
            >
              <Users class="w-12 h-12 text-[#FFB83D]" />
            </div>
            <h3 class="text-xl font-bold text-[#0F2A5F] mb-3">Untuk Keluarga</h3>
            <p class="text-gray-600 leading-relaxed">
              Produk kami dirancang khusus untuk memenuhi kebutuhan keluarga Indonesia
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- SERTIFIKASI & PENGHARGAAN -->
    <section class="py-16 bg-[#0F2A5F] text-white">
      <div class="container mx-auto px-6 text-center">
        <div
          class="w-20 h-20 bg-[#FFB83D] rounded-2xl flex items-center justify-center mb-8 mx-auto"
        >
          <Award class="w-10 h-10 text-[#0F2A5F]" />
        </div>

        <h2 class="text-3xl font-bold mb-6">Sertifikasi & Penghargaan</h2>
        <p class="text-blue-100 mb-10 max-w-2xl mx-auto">
          FrozenFresh telah mendapatkan berbagai sertifikasi mutu dan penghargaan dari lembaga
          terkemuka sebagai bukti komitmen kami terhadap kualitas.
        </p>

        <div class="flex flex-wrap justify-center gap-6">
          <div class="bg-white/10 backdrop-blur-sm px-8 py-4 rounded-2xl border border-white/20">
            <p class="font-semibold text-lg">Sertifikat Halal MUI</p>
          </div>
          <div class="bg-white/10 backdrop-blur-sm px-8 py-4 rounded-2xl border border-white/20">
            <p class="font-semibold text-lg">BPOM Certified</p>
          </div>
          <div class="bg-white/10 backdrop-blur-sm px-8 py-4 rounded-2xl border border-white/20">
            <p class="font-semibold text-lg">ISO 22000</p>
          </div>
          <div class="bg-white/10 backdrop-blur-sm px-8 py-4 rounded-2xl border border-white/20">
            <p class="font-semibold text-lg">HACCP</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { Target, Lightbulb, CheckCircle, Snowflake, Award, Users } from 'lucide-vue-next'
</script>
