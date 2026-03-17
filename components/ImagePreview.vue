<template>
  <div class="card">
    <h2 class="text-xl font-semibold mb-4">处理结果</h2>

    <div v-if="isProcessing" class="flex items-center justify-center py-12">
      <el-icon class="is-loading text-4xl text-primary-600">
        <Loading />
      </el-icon>
      <span class="ml-2 text-gray-600">处理中...</span>
    </div>

    <div v-else-if="error" class="text-center py-12">
      <el-icon class="text-5xl text-red-500 mb-4"><WarningFilled /></el-icon>
      <p class="text-red-600">{{ error }}</p>
    </div>

    <div v-else-if="resultUrl" class="space-y-4">
      <div class="border border-gray-200 rounded-lg overflow-hidden">
        <img :src="resultUrl" alt="处理结果" class="max-w-full h-auto" />
      </div>
      
      <div class="flex gap-4 flex-wrap">
        <el-button type="primary" @click="downloadImage">
          <el-icon class="mr-1"><Download /></el-icon>
          下载图片
        </el-button>
        <el-button @click="openInNewTab">
          <el-icon class="mr-1"><View /></el-icon>
          新窗口打开
        </el-button>
        <el-button @click="copyUrl">
          <el-icon class="mr-1"><CopyDocument /></el-icon>
          复制链接
        </el-button>
      </div>

      <div class="bg-gray-50 p-3 rounded-lg">
        <p class="text-xs text-gray-500 mb-1">处理链接:</p>
        <code class="text-xs break-all">{{ resultUrl }}</code>
      </div>
    </div>

    <div v-else class="text-center text-gray-400 py-12">
      请先选择图片并添加处理操作
    </div>
  </div>
</template>

<script setup lang="ts">
import { Loading, WarningFilled, Download, CopyDocument, View } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const props = defineProps<{
  isProcessing: boolean
  error: string | null
  resultUrl: string | null
}>()

const openInNewTab = () => {
  if (!props.resultUrl) return
  window.open(props.resultUrl, '_blank')
}

const downloadImage = async () => {
  if (!props.resultUrl) return
  
  try {
    const response = await fetch(props.resultUrl, { mode: 'cors' })
    if (!response.ok) throw new Error('下载失败')
    
    const blob = await response.blob()
    const url = URL.createObjectURL(blob)
    
    const a = document.createElement('a')
    a.href = url
    a.download = `processed-image-${Date.now()}.webp`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    ElMessage.success('下载成功')
  } catch (e) {
    window.open(props.resultUrl, '_blank')
    ElMessage.info('已在新窗口打开图片，请右键保存')
  }
}

const copyUrl = async () => {
  if (!props.resultUrl) return
  
  try {
    await navigator.clipboard.writeText(props.resultUrl)
    ElMessage.success('链接已复制')
  } catch (e) {
    ElMessage.error('复制失败')
  }
}
</script>