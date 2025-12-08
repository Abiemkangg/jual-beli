<template>
  <div
    v-if="show"
    class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
  >
    <div class="bg-white w-full max-w-md p-6 rounded-2xl shadow-xl">

      <!-- TITLE -->
      <h2 class="text-2xl font-bold text-[#0F2A5F] mb-4 text-center">
        {{ title }}
      </h2>

      <!-- CONTENT -->
      <p class="text-gray-600 mb-6 text-center">
        {{ message }}
      </p>

      <!-- BUTTONS -->
      <div class="flex justify-center gap-4">
        <button
          class="px-6 py-2 bg-gray-300 rounded-full hover:bg-gray-400 transition"
          @click="emit('close')"
        >
          Tutup
        </button>

        <button
          v-if="confirmText"
          class="px-6 py-2 bg-[#FFB83D] text-[#0F2A5F] rounded-full hover:bg-[#e6a832] transition"
          @click="emit('confirm')"
        >
          {{ confirmText }}
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  show: Boolean,
  title: String,
  message: String,
  confirmText: {
    type: String,
    default: null
  }
})

const emit = defineEmits(["close", "confirm"])
</script>
