<template>
  <div class="space-y-8">
    <div class="text-center mb-8">
      <h1 class="text-4xl font-bold text-gray-900 mb-4">
        Vercel Edge Image 图片处理服务
      </h1>
      <p class="text-lg text-gray-600 max-w-2xl mx-auto">
        在线图片处理服务，支持多种图片格式转换、滤镜效果、图片调整等功能。
        支持 PNG、JPEG、BMP、ICO、TIFF 格式输入，可输出 JPEG、PNG、WEBP 格式。
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div class="space-y-6">
        <ImageUploader @confirm="handleImageConfirm" />
        
        <ImageProcessor 
          v-model:outputFormat="outputFormat" 
          v-model:quality="quality"
        />

        <div class="card">
          <el-button
            type="primary"
            size="large"
            :loading="isProcessing"
            :disabled="!currentImage"
            @click="handleProcess"
            class="w-full"
          >
            开始处理
          </el-button>
        </div>
      </div>

      <div>
        <ImagePreview
          :is-processing="isProcessing"
          :error="error"
          :result-url="resultUrl"
        />
      </div>
    </div>

    <div class="card">
      <h2 class="text-xl font-semibold mb-4">使用说明</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="space-y-2">
          <h3 class="font-medium text-primary-600">1. 选择图片</h3>
          <p class="text-sm text-gray-600">
            上传本地图片文件或提供图片URL地址，支持多种常见图片格式。
          </p>
        </div>
        <div class="space-y-2">
          <h3 class="font-medium text-primary-600">2. 添加处理操作</h3>
          <p class="text-sm text-gray-600">
            选择滤镜效果、调整图片参数、设置输出格式。所有操作按顺序执行。
          </p>
        </div>
        <div class="space-y-2">
          <h3 class="font-medium text-primary-600">3. 获取结果</h3>
          <p class="text-sm text-gray-600">
            点击处理按钮，系统将生成处理后的图片。可下载或复制链接。
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { OutputFormat } from '~/types/image'

useHead({
  title: 'Vercel Edge Image - 在线图片处理服务',
  meta: [
    { name: 'description', content: '在线图片处理服务，支持多种图片格式转换、滤镜效果、图片调整等功能。基于 Vercel Edge 构建的高性能图片处理服务。' },
    { name: 'keywords', content: '图片处理,图片转换,图片压缩,图片滤镜,Vercel Edge,在线图片处理' },
  ],
})

const { operations, isProcessing, error, processImage, clearOperations } = useImageProcessor()

const currentImage = ref<{ file?: File; url?: string } | null>(null)
const outputFormat = ref<OutputFormat>('webp')
const quality = ref(80)
const resultUrl = ref<string | null>(null)

const handleImageConfirm = (file?: File, url?: string) => {
  currentImage.value = { file, url }
  resultUrl.value = null
  clearOperations()
}

const handleProcess = async () => {
  if (!currentImage.value) return

  const result = await processImage({
    file: currentImage.value.file,
    url: currentImage.value.url,
    operations: operations.value,
    outputFormat: outputFormat.value,
    quality: quality.value,
  })

  if (result.success && result.url) {
    resultUrl.value = result.url
  }
}
</script>