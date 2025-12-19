<template>
  <nav class="bg-[#0F2A5F] shadow-md sticky top-0 z-50">
    <div class="container mx-auto px-4 md:px-6 flex items-center justify-between h-16 md:h-20">
      <!-- LOGO -->
      <router-link to="/" class="flex items-center gap-2 md:gap-4 group">
        <div
          class="bg-[#FFB83D] p-2 md:p-3 rounded-lg md:rounded-xl shadow-lg group-hover:scale-110 transition-transform"
        >
          <Snowflake class="w-5 h-5 md:w-8 md:h-8 text-[#0F2A5F]" />
        </div>

        <div class="flex flex-col">
          <span class="text-lg md:text-2xl lg:text-3xl font-bold text-white leading-none">
            Frozen<span class="text-[#FFB83D]">Fresh</span>
          </span>
          <span class="text-xs md:text-sm text-blue-200 hidden sm:block"> Premium Frozen Food </span>
        </div>
      </router-link>

      <!-- DESKTOP MENU -->
      <div class="hidden lg:flex items-center gap-6">
        <router-link
          v-for="link in navLinks"
          :key="link.name"
          :to="link.path"
          class="relative text-white text-base hover:text-[#FFB83D] transition font-medium pb-1"
          :class="{ 'text-[#FFB83D]': $route.path === link.path }"
        >
          {{ link.name }}
          <span
            class="absolute bottom-0 left-0 w-full h-0.5 bg-[#FFB83D] transform transition-transform duration-300"
            :class="$route.path === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'"
          ></span>
        </router-link>

        <!-- SEARCH BAR -->
        <div class="relative">
          <input
            v-model="searchQuery"
            @keyup.enter="handleSearch"
            type="text"
            placeholder="Search Products..."
            class="pl-10 pr-4 py-2 rounded-full bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:bg-white/20 focus:border-[#FFB83D] transition w-48"
          />
          <Search class="w-4 h-4 text-blue-200 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>

        <!-- CART BUTTON WITH BADGE -->
        <router-link
          to="/cart"
          class="relative bg-[#FFB83D] hover:bg-[#e7a62f] text-[#0F2A5F] font-semibold px-6 py-2 rounded-full shadow-md transition flex items-center gap-2"
        >
          <ShoppingCart class="w-5 h-5" />
          Keranjang
          <span
            v-if="cartCount > 0"
            class="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
          >
            {{ cartCount }}
          </span>
        </router-link>
      </div>

      <!-- MOBILE MENU BUTTON -->
      <button class="lg:hidden text-white p-2" @click="isOpen = !isOpen">
        <Menu v-if="!isOpen" class="w-6 h-6" />
        <X v-else class="w-6 h-6" />
      </button>
    </div>

    <!-- MOBILE MENU -->
    <div v-if="isOpen" class="lg:hidden bg-[#0F2A5F] px-6 pb-4 space-y-3 border-t border-white/10">
      <!-- MOBILE SEARCH -->
      <div class="relative py-3">
        <input
          v-model="searchQuery"
          @keyup.enter="handleSearch"
          type="text"
          placeholder="Search Products..."
          class="w-full pl-10 pr-4 py-2 rounded-full bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:bg-white/20"
        />
        <Search class="w-4 h-4 text-blue-200 absolute left-3 top-1/2 -translate-y-1/2" />
      </div>

      <router-link
        v-for="link in navLinks"
        :key="link.name"
        :to="link.path"
        @click="isOpen = false"
        class="block text-white text-lg py-2 border-b border-white/10 hover:text-[#FFB83D] transition"
        :class="{ 'text-[#FFB83D] font-semibold': $route.path === link.path }"
      >
        {{ link.name }}
      </router-link>

      <router-link
        to="/cart"
        @click="isOpen = false"
        class="relative flex items-center justify-center gap-2 w-full py-3 bg-[#FFB83D] text-[#0F2A5F] rounded-full font-semibold shadow"
      >
        <ShoppingCart class="w-5 h-5" />
        Keranjang
        <span
          v-if="cartCount > 0"
          class="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full"
        >
          {{ cartCount }}
        </span>
      </router-link>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Snowflake, ShoppingCart, Search, Menu, X } from 'lucide-vue-next'
import { getCartCount } from '@/data/cart.js'

const router = useRouter()
const route = useRoute()
const isOpen = ref(false)
const searchQuery = ref('')
const cartCount = ref(0)

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Product', path: '/products' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
  { name: 'FaQ', path: '/faq' },
  { name: 'Orders', path: '/orders' },
]

// Update cart count
function updateCartCount() {
  cartCount.value = getCartCount()
}

// Handle search
function handleSearch() {
  if (searchQuery.value.trim()) {
    router.push({
      path: '/products',
      query: { search: searchQuery.value },
    })
    isOpen.value = false
    searchQuery.value = ''
  }
}

// Update cart count on mount and route change
onMounted(() => {
  updateCartCount()
})

watch(
  () => route.path,
  () => {
    updateCartCount()
  },
)

// Poll cart count every second to keep it updated
setInterval(() => {
  updateCartCount()
}, 1000)
</script>
