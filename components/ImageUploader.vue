<template>
  <div class="card">
    <h2 class="text-xl font-semibold mb-4">输入图片URL</h2>
    
    <div class="space-y-4">
      <el-input
        v-model="imageUrl"
        placeholder="请输入图片URL地址，支持 PNG、JPEG、BMP、ICO、TIFF 格式"
        size="large"
        clearable
        @input="handleInputChange"
      >
        <template #prefix>
          <el-icon><Link /></el-icon>
        </template>
      </el-input>

      <div v-if="previewUrl" class="mt-4">
        <p class="text-sm text-gray-500 mb-2">预览：</p>
        <img :src="previewUrl" alt="预览图片" class="max-w-full h-auto max-h-64 rounded-lg border border-gray-200" @error="handlePreviewError" />
      </div>

      <div class="flex gap-4">
        <el-button type="primary" @click="handleConfirm" :disabled="!imageUrl">
          确认图片
        </el-button>
        <el-button @click="handleClear">清除</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Link } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const emit = defineEmits<{
  confirm: [url: string]
}>()

const imageUrl = ref('')
const previewUrl = ref<string | null>(null)

const handleInputChange = () => {
  if (imageUrl.value && isValidUrl(imageUrl.value)) {
    previewUrl.value = imageUrl.value
  } else {
    previewUrl.value = null
  }
}

const isValidUrl = (url: string): boolean => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

const handleConfirm = () => {
  if (!imageUrl.value) {
    ElMessage.warning('请输入图片URL')
    return
  }
  
  if (!isValidUrl(imageUrl.value)) {
    ElMessage.error('请输入有效的URL地址')
    return
  }
  
  emit('confirm', imageUrl.value)
}

const handleClear = () => {
  imageUrl.value = ''
  previewUrl.value = null
}

const handlePreviewError = () => {
  ElMessage.error('图片加载失败，请检查URL是否正确')
  previewUrl.value = null
}
</script>