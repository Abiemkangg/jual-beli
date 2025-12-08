<template>
  <div>
    <!-- HEADER -->
    <section class="bg-[#0F2A5F] text-white py-16">
      <div class="container mx-auto px-6 text-center">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">Hubungi Kami</h1>
        <p class="text-blue-100 text-lg">Kami siap melayani dan menjawab pertanyaan Anda</p>
      </div>
    </section>

    <div class="container mx-auto px-6 py-16">
      <div class="grid md:grid-cols-2 gap-12">
        <!-- FORM KIRIM PESAN -->
        <div>
          <h2 class="text-2xl font-bold text-[#0F2A5F] mb-6">Kirim Pesan</h2>

          <form @submit.prevent="submitForm" class="space-y-6">
            <div>
              <label class="block mb-2 font-medium text-gray-700">Nama Lengkap</label>
              <input
                v-model="name"
                required
                placeholder="Masukkan nama Anda"
                class="w-full border border-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFB83D]"
              />
            </div>

            <div>
              <label class="block mb-2 font-medium text-gray-700">Email</label>
              <input
                v-model="email"
                type="email"
                required
                placeholder="nama@email.com"
                class="w-full border border-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFB83D]"
              />
            </div>

            <div>
              <label class="block mb-2 font-medium text-gray-700">Pesan</label>
              <textarea
                v-model="message"
                required
                placeholder="Tulis pesan Anda di sini..."
                class="w-full border border-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFB83D]"
                rows="5"
              ></textarea>
            </div>

            <button
              type="submit"
              class="w-full bg-[#0F2A5F] text-white py-4 rounded-full font-semibold hover:bg-[#0d2350] transition flex items-center justify-center gap-2"
            >
              <Send class="w-5 h-5" />
              Kirim Pesan
            </button>
          </form>
        </div>

        <!-- INFORMASI KONTAK -->
        <div>
          <h2 class="text-2xl font-bold text-[#0F2A5F] mb-6">Informasi Kontak</h2>

          <div class="space-y-6">
            <!-- ALAMAT -->
            <div class="flex gap-4 p-6 bg-gray-50 rounded-2xl border border-gray-200">
              <div
                class="w-12 h-12 bg-[#FFB83D] rounded-xl flex items-center justify-center flex-shrink-0"
              >
                <MapPin class="w-6 h-6 text-[#0F2A5F]" />
              </div>
              <div>
                <h3 class="font-semibold text-[#0F2A5F] mb-1">Alamat Toko</h3>
                <p class="text-gray-600">
                  Jl. Mulawarman Gg. Wonorame No. 23<br />
                  Kalimantan Timur, Balikpapan Selatan<br />
                  Indonesia
                </p>
              </div>
            </div>

            <!-- TELEPON -->
            <div class="flex gap-4 p-6 bg-gray-50 rounded-2xl border border-gray-200">
              <div
                class="w-12 h-12 bg-[#FFB83D] rounded-xl flex items-center justify-center flex-shrink-0"
              >
                <Phone class="w-6 h-6 text-[#0F2A5F]" />
              </div>
              <div>
                <h3 class="font-semibold text-[#0F2A5F] mb-1">Telepon</h3>
                <p class="text-gray-600">
                  +62 822-5435-5447<br />
                  +62 823-5436-5448
                </p>
              </div>
            </div>

            <!-- EMAIL -->
            <div class="flex gap-4 p-6 bg-gray-50 rounded-2xl border border-gray-200">
              <div
                class="w-12 h-12 bg-[#FFB83D] rounded-xl flex items-center justify-center flex-shrink-0"
              >
                <Mail class="w-6 h-6 text-[#0F2A5F]" />
              </div>
              <div>
                <h3 class="font-semibold text-[#0F2A5F] mb-1">Email</h3>
                <p class="text-gray-600">
                  info@frozenfresh.co.id<br />
                  support@frozenfresh.co.id
                </p>
              </div>
            </div>
          </div>

          <!-- IKUTI KAMI -->
          <div class="mt-8 p-6 bg-[#0F2A5F] rounded-2xl text-white">
            <h3 class="font-bold text-xl mb-4">Ikuti Kami</h3>

            <div class="space-y-3">
              <a
                href="#"
                class="flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition"
              >
                <div class="w-10 h-10 bg-pink-600 rounded-lg flex items-center justify-center">
                  <Instagram class="w-5 h-5 text-white" />
                </div>
                <div>
                  <p class="font-semibold">Instagram</p>
                  <p class="text-sm text-blue-200">@frozenfresh.id</p>
                </div>
              </a>

              <a
                href="#"
                class="flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition"
              >
                <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Facebook class="w-5 h-5 text-white" />
                </div>
                <div>
                  <p class="font-semibold">Facebook</p>
                  <p class="text-sm text-blue-200">FrozenFresh Indonesia</p>
                </div>
              </a>

              <a
                href="#"
                class="flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition"
              >
                <div class="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                  <MessageCircle class="w-5 h-5 text-white" />
                </div>
                <div>
                  <p class="font-semibold">WhatsApp</p>
                  <p class="text-sm text-blue-200">+62 822-5435-5447</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- JAM OPERASIONAL -->
      <div class="mt-16 bg-gradient-to-r from-[#0F2A5F] to-[#1a3d7a] text-white rounded-2xl p-10">
        <h2 class="text-3xl font-bold text-center mb-10">Jam Operasional</h2>

        <div class="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div class="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
            <Clock class="w-10 h-10 mx-auto mb-3 text-[#FFB83D]" />
            <p class="font-semibold mb-2">Senin - Jumat</p>
            <p class="text-blue-100">08:00 - 20:00</p>
          </div>

          <div class="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
            <Clock class="w-10 h-10 mx-auto mb-3 text-[#FFB83D]" />
            <p class="font-semibold mb-2">Sabtu</p>
            <p class="text-blue-100">08:00 - 18:00</p>
          </div>

          <div class="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
            <Clock class="w-10 h-10 mx-auto mb-3 text-[#FFB83D]" />
            <p class="font-semibold mb-2">Minggu</p>
            <p class="text-blue-100">09:00 - 15:00</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import {
  Send,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  MessageCircle,
  Clock,
} from 'lucide-vue-next'

const name = ref('')
const email = ref('')
const message = ref('')

function submitForm() {
  alert('Pesan terkirim! Kami akan segera menghubungi Anda.')
  name.value = ''
  email.value = ''
  message.value = ''
}
</script>
