<template>
  <Teleport to="body">
    <Transition name="toast">
      <div
        v-if="visible"
        class="fixed top-24 right-6 z-50 bg-white shadow-2xl rounded-2xl p-6 max-w-sm border-l-4 border-green-500 animate-slide-in"
      >
        <div class="flex items-start gap-4">
          <div
            class="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0"
          >
            <CheckCircle class="w-6 h-6 text-white" />
          </div>

          <div class="flex-1">
            <h4 class="font-bold text-[#0F2A5F] mb-1">{{ title }}</h4>
            <p class="text-gray-600 text-sm">{{ message }}</p>
          </div>

          <button @click="close" class="text-gray-400 hover:text-gray-600 transition">
            <X class="w-5 h-5" />
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, watch } from 'vue'
import { CheckCircle, X } from 'lucide-vue-next'

const props = defineProps({
  title: {
    type: String,
    default: 'Berhasil!',
  },
  message: {
    type: String,
    default: 'Operasi berhasil dilakukan.',
  },
  duration: {
    type: Number,
    default: 3000,
  },
  show: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close'])

const visible = ref(props.show)
let timeout = null

watch(
  () => props.show,
  (newVal) => {
    visible.value = newVal

    if (newVal) {
      clearTimeout(timeout)
      timeout = setTimeout(() => {
        close()
      }, props.duration)
    }
  },
)

function close() {
  visible.value = false
  emit('close')
}
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

@keyframes slide-in {
  from {
    opacity: 0;
    transform: translateX(100%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-slide-in {
  animation: slide-in 0.3s ease-out;
}
</style>
