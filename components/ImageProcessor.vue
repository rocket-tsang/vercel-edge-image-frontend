<template>
  <div class="card">
    <h2 class="text-xl font-semibold mb-4">图片处理</h2>

    <div class="space-y-6">
      <div>
        <h3 class="text-sm font-medium text-gray-700 mb-3">滤镜效果</h3>
        <div class="grid grid-cols-3 md:grid-cols-6 gap-2">
          <el-button
            v-for="filter in FILTER_OPERATIONS"
            :key="filter.type"
            @click="applyFilter(filter)"
            :type="isActive(filter.type) ? 'primary' : 'default'"
            size="small"
          >
            {{ filter.label }}
          </el-button>
        </div>
      </div>

      <div>
        <h3 class="text-sm font-medium text-gray-700 mb-3">图片调整</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div v-for="adjust in ADJUST_OPERATIONS" :key="adjust.type">
            <label class="text-xs text-gray-600">{{ adjust.label }}</label>
            <el-slider
              v-model="adjustValues[adjust.type]"
              :min="-100"
              :max="100"
              @change="() => applyAdjustment(adjust)"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 class="text-sm font-medium text-gray-700 mb-3">图片操作</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label class="text-xs text-gray-600">宽度</label>
            <el-input-number v-model="resizeWidth" :min="1" :max="10000" size="small" class="w-full" />
          </div>
          <div>
            <label class="text-xs text-gray-600">高度</label>
            <el-input-number v-model="resizeHeight" :min="1" :max="10000" size="small" class="w-full" />
          </div>
          <div>
            <label class="text-xs text-gray-600">旋转角度</label>
            <el-input-number v-model="rotateAngle" :min="0" :max="360" size="small" class="w-full" />
          </div>
          <div>
            <label class="text-xs text-gray-600">质量 (%)</label>
            <el-input-number v-model="quality" :min="1" :max="100" size="small" class="w-full" />
          </div>
        </div>
        <div class="flex gap-2 mt-4">
          <el-button @click="applyResize" :disabled="!resizeWidth && !resizeHeight" size="small">
            应用调整大小
          </el-button>
          <el-button @click="applyRotate" :disabled="!rotateAngle" size="small">
            应用旋转
          </el-button>
        </div>
      </div>

      <div>
        <h3 class="text-sm font-medium text-gray-700 mb-3">输出格式</h3>
        <el-radio-group v-model="outputFormat">
          <el-radio-button v-for="format in SUPPORTED_OUTPUT_FORMATS" :key="format" :value="format">
            {{ format.toUpperCase() }}
          </el-radio-button>
        </el-radio-group>
      </div>

      <div>
        <h3 class="text-sm font-medium text-gray-700 mb-3">已添加的操作 (管道)</h3>
        <div v-if="operations.length === 0" class="text-gray-400 text-sm">
          暂无操作
        </div>
        <div v-else class="space-y-2">
          <div
            v-for="(op, index) in operations"
            :key="index"
            class="flex items-center justify-between bg-gray-50 p-2 rounded"
          >
            <span class="text-sm">{{ getOperationLabel(op) }}</span>
            <el-button type="danger" size="small" @click="removeOperation(index)">
              删除
            </el-button>
          </div>
        </div>
      </div>

      <div class="flex gap-4">
        <el-button @click="clearOperations">清除所有操作</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { FILTER_OPERATIONS, ADJUST_OPERATIONS, SUPPORTED_OUTPUT_FORMATS, type ImageOperation, type OutputFormat, type FilterOperation } from '~/types/image'

const { operations, addOperation, removeOperation, clearOperations } = useImageProcessor()

const outputFormat = defineModel<OutputFormat>('outputFormat', { default: 'webp' })
const quality = defineModel<number>('quality', { default: 80 })

const resizeWidth = ref<number | undefined>()
const resizeHeight = ref<number | undefined>()
const rotateAngle = ref<number | undefined>()
const adjustValues = ref<Record<string, number>>({
  brightness: 0,
  contrast: 0,
  saturation: 0,
  hue: 0,
})

const isActive = (type: string) => {
  return operations.value.some(op => op.type === type)
}

const applyFilter = (filter: FilterOperation) => {
  const existingIndex = operations.value.findIndex(op => op.type === filter.type)
  
  if (existingIndex > -1) {
    removeOperation(existingIndex)
  } else {
    addOperation({
      type: filter.type,
      params: filter.params || {},
    })
  }
}

const applyAdjustment = (adjust: FilterOperation) => {
  const value = adjustValues.value[adjust.type]
  if (value === 0) return

  const existingIndex = operations.value.findIndex(op => op.type === adjust.type)
  
  if (existingIndex > -1) {
    if (value === 0) {
      removeOperation(existingIndex)
    } else {
      operations.value[existingIndex].params = { value }
    }
  } else {
    addOperation({
      type: adjust.type,
      params: { value },
    })
  }
}

const applyResize = () => {
  const params: Record<string, number> = {}
  if (resizeWidth.value) params.width = resizeWidth.value
  if (resizeHeight.value) params.height = resizeHeight.value
  
  if (Object.keys(params).length > 0) {
    addOperation({ type: 'resize', params })
  }
}

const applyRotate = () => {
  if (rotateAngle.value) {
    addOperation({ type: 'rotate', params: { angle: rotateAngle.value } })
  }
}

const getOperationLabel = (op: ImageOperation): string => {
  const filter = FILTER_OPERATIONS.find(f => f.type === op.type)
  const adjust = ADJUST_OPERATIONS.find(a => a.type === op.type)
  
  if (filter) return filter.label
  if (adjust) return `${adjust.label}: ${op.params?.value || 0}`
  
  switch (op.type) {
    case 'resize':
      return `调整大小: ${op.params?.width || 'auto'}x${op.params?.height || 'auto'}`
    case 'rotate':
      return `旋转: ${op.params?.angle}°`
    default:
      return op.type
  }
}
</script>