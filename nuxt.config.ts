// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  
  modules: [
    '@nuxtjs/tailwindcss',
  ],

  css: [
    'element-plus/dist/index.css',
    '@/assets/css/main.css',
  ],

  app: {
    head: {
      title: 'Vercel Edge Image - 图片处理服务',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: '在线图片处理服务，支持多种图片格式转换、滤镜效果、图片调整等功能' },
        { name: 'keywords', content: '图片处理,图片转换,图片压缩,图片滤镜,Vercel Edge' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/'],
    },
  },

  compatibilityDate: '2024-11-01',
})