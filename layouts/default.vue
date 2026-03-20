<template>
  <div class="min-h-screen flex flex-col">
    <header class="bg-white shadow-sm">
      <nav class="container mx-auto px-4 py-4 flex items-center justify-between">
        <NuxtLink to="/" class="text-2xl font-bold text-primary-600">
          Vercel Edge Image
        </NuxtLink>
        <div class="flex items-center gap-6">
          <NuxtLink to="/" class="text-gray-600 hover:text-primary-600 transition-colors">
            首页
          </NuxtLink>
          <a href="https://github.com/rocket-tsang/vercel-edge-image-frontend" target="_blank" rel="noopener" class="text-gray-600 hover:text-primary-600 transition-colors">
            GitHub
          </a>
        </div>
      </nav>
    </header>

    <main class="flex-1 container mx-auto px-4 py-8">
      <slot />
    </main>

    <footer class="bg-white border-t border-gray-200 py-6">
      <div class="container mx-auto px-4 text-center text-gray-600">
        <p>&copy; {{ new Date().getFullYear() }} Vercel Edge Image. All rights reserved.</p>
        <p class="mt-2">
          <a href="https://blog.gzsoon.com" target="_blank" rel="noopener" class="text-primary-600 hover:text-primary-700">
            作者博客
          </a>
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
useHead({
  htmlAttrs: {
    lang: 'zh-CN',
  },
})
</script>