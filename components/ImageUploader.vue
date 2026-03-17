<template>
  <div class="card">
    <h2 class="text-xl font-semibold mb-4">上传图片</h2>
    
    <div class="space-y-4">
      <div class="flex gap-4">
        <el-radio-group v-model="inputType" class="mb-4">
          <el-radio-button value="upload">上传文件</el-radio-button>
          <el-radio-button value="url">图片URL</el-radio-button>
        </el-radio-group>
      </div>

      <div v-if="inputType === 'upload'">
        <el-upload
          ref="uploadRef"
          :auto-upload="false"
          :show-file-list="false"
          :on-change="handleFileChange"
          accept="image/png,image/jpeg,image/bmp,image/x-icon,image/tiff"
          drag
          class="w-full"
        >
          <div class="el-upload__text">
            <el-icon class="el-icon--upload"><upload-filled /></el-icon>
            <div class="text-gray-600">
              拖拽图片到此处或 <em>点击上传</em>
            </div>
            <div class="text-sm text-gray-400 mt-2">
              支持 PNG, JPEG, BMP, ICO, TIFF 格式
            </div>
          </div>
        </el-upload>
      </div>

      <div v-else>
        <el-input
          v-model="imageUrl"
          placeholder="请输入图片URL地址"
          size="large"
          clearable
        >
          <template #prefix>
            <el-icon><Link /></el-icon>
          </template>
        </el-input>
      </div>

      <div v-if="previewUrl" class="mt-4">
        <img :src="previewUrl" alt="预览图片" class="max-w-full h-auto rounded-lg border border-gray-200" />
      </div>

      <div class="flex gap-4">
        <el-button type="primary" @click="handleConfirm" :disabled="!hasInput">
          确认图片
        </el-button>
        <el-button @click="handleClear">清除</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { UploadFilled, Link } from '@element-plus/icons-vue'

const emit = defineEmits<{
  confirm: [file?: File, url?: string]
}>()

const inputType = ref<'upload' | 'url'>('upload')
const imageUrl = ref('')
const selectedFile = ref<File | null>(null)
const previewUrl = ref<string | null>(null)
const uploadRef = ref()

const hasInput = computed(() => {
  return inputType.value === 'upload' ? !!selectedFile.value : !!imageUrl.value
})

const handleFileChange = (uploadFile: any) => {
  selectedFile.value = uploadFile.raw
  
  const reader = new FileReader()
  reader.onload = (e) => {
    previewUrl.value = e.target?.result as string
  }
  reader.readAsDataURL(uploadFile.raw)
}

const handleConfirm = () => {
  if (inputType.value === 'upload' && selectedFile.value) {
    emit('confirm', selectedFile.value, undefined)
  } else if (inputType.value === 'url' && imageUrl.value) {
    emit('confirm', undefined, imageUrl.value)
  }
}

const handleClear = () => {
  imageUrl.value = ''
  selectedFile.value = null
  previewUrl.value = null
  uploadRef.value?.clearFiles()
}
</script>