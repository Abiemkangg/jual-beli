<template>
  <div class="animate-pulse">
    <!-- Product Card Skeleton -->
    <div
      v-if="type === 'product-card'"
      class="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-100"
    >
      <div class="bg-gray-200 h-48 w-full"></div>
      <div class="p-5 space-y-3">
        <div class="h-6 bg-gray-200 rounded w-3/4"></div>
        <div class="h-4 bg-gray-200 rounded w-1/2"></div>
        <div class="h-10 bg-gray-200 rounded-full"></div>
      </div>
    </div>

    <!-- Product Detail Skeleton -->
    <div
      v-else-if="type === 'product-detail'"
      class="bg-white shadow-lg rounded-2xl overflow-hidden"
    >
      <div class="grid md:grid-cols-2 gap-8">
        <div class="bg-gray-200 h-96 md:h-full"></div>
        <div class="p-8 space-y-4">
          <div class="h-8 bg-gray-200 rounded w-3/4"></div>
          <div class="h-6 bg-gray-200 rounded w-1/2"></div>
          <div class="space-y-2">
            <div class="h-4 bg-gray-200 rounded"></div>
            <div class="h-4 bg-gray-200 rounded"></div>
            <div class="h-4 bg-gray-200 rounded w-5/6"></div>
          </div>
          <div class="h-12 bg-gray-200 rounded-full"></div>
        </div>
      </div>
    </div>

    <!-- List Skeleton -->
    <div v-else-if="type === 'list'" class="space-y-4">
      <div v-for="i in count" :key="i" class="bg-white rounded-xl p-6 shadow-md">
        <div class="flex gap-4">
          <div class="bg-gray-200 h-24 w-24 rounded-lg flex-shrink-0"></div>
          <div class="flex-1 space-y-3">
            <div class="h-5 bg-gray-200 rounded w-3/4"></div>
            <div class="h-4 bg-gray-200 rounded w-1/2"></div>
            <div class="h-4 bg-gray-200 rounded w-1/3"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Text Skeleton -->
    <div v-else-if="type === 'text'" class="space-y-2">
      <div
        v-for="i in count"
        :key="i"
        class="h-4 bg-gray-200 rounded"
        :class="[i === count ? 'w-5/6' : 'w-full']"
      ></div>
    </div>

    <!-- Default Skeleton -->
    <div v-else class="h-32 bg-gray-200 rounded-lg"></div>
  </div>
</template>

<script setup>
defineProps({
  type: {
    type: String,
    default: 'default',
    validator: (value) =>
      ['product-card', 'product-detail', 'list', 'text', 'default'].includes(value),
  },
  count: {
    type: Number,
    default: 3,
  },
})
</script>

<style scoped>
@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style>
