<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="text-center">
      <h1 class="text-6xl font-bold text-primary-600 mb-4">{{ error?.statusCode || 500 }}</h1>
      <p class="text-xl text-gray-600 mb-8">{{ error?.message || '服务器错误' }}</p>
      <button @click="handleError" class="btn-primary">
        返回首页
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const handleError = () => clearError({ redirect: '/' })
</script>