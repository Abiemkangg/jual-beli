<template>
  <footer class="bg-[#0F2A5F] text-white mt-20">
    <div class="container mx-auto px-6 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-10">
        <!-- BRAND -->
        <div>
          <div class="flex items-center gap-3 mb-4">
            <div class="bg-[#FFB83D] p-2.5 rounded-xl">
              <Snowflake class="w-7 h-7 text-[#0F2A5F]" />
            </div>
            <span class="text-2xl font-bold">
              Frozen<span class="text-[#FFB83D]">Fresh</span>
            </span>
          </div>

          <p class="text-blue-200 leading-relaxed mb-6">
            Premium Frozen Food berkualitas tinggi untuk keluarga Indonesia.
          </p>

          <div class="flex gap-3">
            <a
              href="https://instagram.com/frozenfresh.id"
              target="_blank"
              class="w-10 h-10 bg-white/10 hover:bg-[#FFB83D] rounded-lg flex items-center justify-center transition group"
            >
              <Instagram class="w-5 h-5 text-white group-hover:text-[#0F2A5F]" />
            </a>
            <a
              href="https://facebook.com/frozenfresh"
              target="_blank"
              class="w-10 h-10 bg-white/10 hover:bg-[#FFB83D] rounded-lg flex items-center justify-center transition group"
            >
              <Facebook class="w-5 h-5 text-white group-hover:text-[#0F2A5F]" />
            </a>
            <a
              href="tel:+6282254355447"
              class="w-10 h-10 bg-white/10 hover:bg-[#FFB83D] rounded-lg flex items-center justify-center transition group"
            >
              <Phone class="w-5 h-5 text-white group-hover:text-[#0F2A5F]" />
            </a>
          </div>
        </div>

        <!-- MENU CEPAT -->
        <div>
          <h3 class="text-[#FFB83D] text-lg font-bold mb-4">Menu Cepat</h3>
          <ul class="space-y-3">
            <li>
              <router-link
                to="/"
                class="text-blue-200 hover:text-[#FFB83D] transition flex items-center gap-2"
              >
                <ChevronRight class="w-4 h-4" />
                Home
              </router-link>
            </li>
            <li>
              <router-link
                to="/products"
                class="text-blue-200 hover:text-[#FFB83D] transition flex items-center gap-2"
              >
                <ChevronRight class="w-4 h-4" />
                Product
              </router-link>
            </li>
            <li>
              <router-link
                to="/about"
                class="text-blue-200 hover:text-[#FFB83D] transition flex items-center gap-2"
              >
                <ChevronRight class="w-4 h-4" />
                About
              </router-link>
            </li>
            <li>
              <router-link
                to="/contact"
                class="text-blue-200 hover:text-[#FFB83D] transition flex items-center gap-2"
              >
                <ChevronRight class="w-4 h-4" />
                Contact
              </router-link>
            </li>
            <li>
              <router-link
                to="/faq"
                class="text-blue-200 hover:text-[#FFB83D] transition flex items-center gap-2"
              >
                <ChevronRight class="w-4 h-4" />
                FaQ
              </router-link>
            </li>
            <li>
              <router-link
                to="/orders"
                class="text-blue-200 hover:text-[#FFB83D] transition flex items-center gap-2"
              >
                <ChevronRight class="w-4 h-4" />
                Orders
              </router-link>
            </li>
          </ul>
        </div>

        <!-- HUBUNGI KAMI -->
        <div>
          <h3 class="text-[#FFB83D] text-lg font-bold mb-4">Hubungi Kami</h3>
          <ul class="space-y-4">
            <li class="flex items-start gap-3 text-blue-200">
              <Phone class="w-5 h-5 text-[#FFB83D] mt-0.5 flex-shrink-0" />
              <div>
                <p class="font-semibold text-white">+62 822-5435-5447</p>
                <p class="text-sm">+62 823-5436-5448</p>
              </div>
            </li>
            <li class="flex items-start gap-3 text-blue-200">
              <Mail class="w-5 h-5 text-[#FFB83D] mt-0.5 flex-shrink-0" />
              <div>
                <p class="font-semibold text-white">info@frozenfresh.co.id</p>
                <p class="text-sm">support@frozenfresh.co.id</p>
              </div>
            </li>
            <li class="flex items-start gap-3 text-blue-200">
              <MapPin class="w-5 h-5 text-[#FFB83D] mt-0.5 flex-shrink-0" />
              <div>
                <p class="font-semibold text-white">Jl. Mulawarman Gg. Wonorame</p>
                <p class="text-sm">Wonorame Balicandra</p>
              </div>
            </li>
          </ul>
        </div>

        <!-- IKUTI KAMI -->
        <div>
          <h3 class="text-[#FFB83D] text-lg font-bold mb-4">Ikuti Kami</h3>

          <div class="space-y-3 mb-6">
            <a
              href="https://instagram.com/frozenfresh.id"
              target="_blank"
              class="flex items-center gap-3 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition"
            >
              <Instagram class="w-5 h-5 text-[#FFB83D]" />
              <div class="text-sm">
                <p class="font-semibold text-white">Instagram</p>
                <p class="text-blue-200">@frozenfresh.id</p>
              </div>
            </a>

            <a
              href="https://facebook.com/frozenfresh"
              target="_blank"
              class="flex items-center gap-3 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition"
            >
              <Facebook class="w-5 h-5 text-[#FFB83D]" />
              <div class="text-sm">
                <p class="font-semibold text-white">Facebook</p>
                <p class="text-blue-200">FrozenFresh Indonesia</p>
              </div>
            </a>

            <a
              href="https://wa.me/6282254355447"
              target="_blank"
              class="flex items-center gap-3 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition"
            >
              <Phone class="w-5 h-5 text-[#FFB83D]" />
              <div class="text-sm">
                <p class="font-semibold text-white">WhatsApp</p>
                <p class="text-blue-200">+62 822-5435-5447</p>
              </div>
            </a>
          </div>
        </div>
      </div>

      <div class="border-t border-white/20 mt-10 pt-6 text-center text-blue-200 text-sm">
        © 2025 FrozenFresh. All rights reserved.
      </div>
    </div>
  </footer>
</template>

<script setup>
import { Snowflake, Facebook, Instagram, Phone, Mail, MapPin, ChevronRight } from 'lucide-vue-next'
</script>
