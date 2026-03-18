<template>
  <div class="card">
    <h2 class="text-xl font-semibold mb-4">图片处理</h2>

    <el-tabs v-model="activeTab" class="mb-4">
      <el-tab-pane label="基础操作" name="basic">
        <div class="space-y-6">
          <div>
            <h3 class="text-sm font-medium text-gray-700 mb-3">缩放</h3>
            <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label class="text-xs text-gray-600">宽度 (px)</label>
                <el-input-number v-model="resizeWidth" :min="1" :max="10000" size="small" class="w-full" placeholder="宽度" />
              </div>
              <div>
                <label class="text-xs text-gray-600">高度 (px)</label>
                <el-input-number v-model="resizeHeight" :min="1" :max="10000" size="small" class="w-full" placeholder="高度" />
              </div>
              <div>
                <label class="text-xs text-gray-600">采样方式</label>
                <el-select v-model="resizeSampling" size="small" class="w-full">
                  <el-option
                    v-for="item in SAMPLING_FILTERS"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </div>
            </div>
            <el-button @click="applyResize" :disabled="!resizeWidth && !resizeHeight" size="small" class="mt-2">
              应用缩放
            </el-button>
          </div>

          <div>
            <h3 class="text-sm font-medium text-gray-700 mb-3">旋转</h3>
            <div class="flex items-end gap-4">
              <div class="flex-1">
                <label class="text-xs text-gray-600">角度 (0-360°)</label>
                <el-slider v-model="rotateAngle" :min="0" :max="360" :step="15" show-input />
              </div>
              <el-button @click="applyRotate" :disabled="!rotateAngle" size="small">
                应用旋转
              </el-button>
            </div>
          </div>

          <div>
            <h3 class="text-sm font-medium text-gray-700 mb-3">剪裁</h3>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label class="text-xs text-gray-600">X 起点</label>
                <el-input-number v-model="cropX" :min="0" size="small" class="w-full" />
              </div>
              <div>
                <label class="text-xs text-gray-600">Y 起点</label>
                <el-input-number v-model="cropY" :min="0" size="small" class="w-full" />
              </div>
              <div>
                <label class="text-xs text-gray-600">宽度</label>
                <el-input-number v-model="cropWidth" :min="1" size="small" class="w-full" />
              </div>
              <div>
                <label class="text-xs text-gray-600">高度</label>
                <el-input-number v-model="cropHeight" :min="1" size="small" class="w-full" />
              </div>
            </div>
            <el-button @click="applyCrop" :disabled="!cropWidth || !cropHeight" size="small" class="mt-2">
              应用剪裁
            </el-button>
          </div>

          <div>
            <h3 class="text-sm font-medium text-gray-700 mb-3">翻转</h3>
            <el-button-group>
              <el-button @click="applyFlipH" size="small">水平翻转</el-button>
              <el-button @click="applyFlipV" size="small">垂直翻转</el-button>
            </el-button-group>
          </div>
        </div>
      </el-tab-pane>

      <el-tab-pane label="滤镜效果" name="filters">
        <div class="space-y-4">
          <div>
            <h3 class="text-sm font-medium text-gray-700 mb-3">基础滤镜</h3>
            <div class="flex flex-wrap gap-2">
              <el-button
                v-for="effect in EFFECTS_OPERATIONS"
                :key="effect.type + JSON.stringify(effect.params)"
                @click="applyEffect(effect)"
                :type="isOperationActive(effect) ? 'primary' : 'default'"
                size="small"
              >
                {{ effect.label }}
              </el-button>
            </div>
          </div>

          <div>
            <h3 class="text-sm font-medium text-gray-700 mb-3">预设滤镜</h3>
            <div class="flex flex-wrap gap-2">
              <el-button
                v-for="filter in PRESET_FILTERS"
                :key="filter.params?.name"
                @click="applyEffect(filter)"
                :type="isOperationActive(filter) ? 'primary' : 'default'"
                size="small"
              >
                {{ filter.label }}
              </el-button>
            </div>
          </div>
        </div>
      </el-tab-pane>

      <el-tab-pane label="图片调整" name="adjust">
        <div class="space-y-6">
          <div>
            <label class="text-xs text-gray-600">亮度 (-255 到 255)</label>
            <el-slider v-model="adjustBrightness" :min="-255" :max="255" @change="applyBrightness" />
          </div>

          <div>
            <label class="text-xs text-gray-600">对比度 (0.0 到 2.0，默认 1.0)</label>
            <el-slider v-model="adjustContrast" :min="0" :max="200" :step="5" :format-tooltip="formatContrast" @change="applyContrast" />
          </div>

          <div>
            <label class="text-xs text-gray-600">饱和度 (0.0 到 2.0，默认 1.0)</label>
            <el-slider v-model="adjustSaturation" :min="0" :max="200" :step="5" :format-tooltip="formatSaturation" @change="applySaturation" />
          </div>

          <div>
            <label class="text-xs text-gray-600">色相旋转 (0° 到 360°)</label>
            <el-slider v-model="adjustHue" :min="0" :max="360" @change="applyHueRotate" />
          </div>
        </div>
      </el-tab-pane>

      <el-tab-pane label="水印" name="watermark">
        <div class="space-y-6">
          <div>
            <h3 class="text-sm font-medium text-gray-700 mb-3">文字水印</h3>
            <div class="space-y-2">
              <el-input v-model="watermarkText" placeholder="输入水印文字" size="small" />
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="text-xs text-gray-600">X 坐标</label>
                  <el-input-number v-model="watermarkX" :min="0" size="small" class="w-full" />
                </div>
                <div>
                  <label class="text-xs text-gray-600">Y 坐标</label>
                  <el-input-number v-model="watermarkY" :min="0" size="small" class="w-full" />
                </div>
              </div>
              <el-button @click="applyTextWatermark" :disabled="!watermarkText" size="small">
                添加文字水印
              </el-button>
            </div>
          </div>

          <div>
            <h3 class="text-sm font-medium text-gray-700 mb-3">图片水印</h3>
            <div class="space-y-2">
              <el-input v-model="watermarkImageUrl" placeholder="输入水印图片URL" size="small" />
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="text-xs text-gray-600">X 坐标</label>
                  <el-input-number v-model="watermarkImageX" :min="0" size="small" class="w-full" />
                </div>
                <div>
                  <label class="text-xs text-gray-600">Y 坐标</label>
                  <el-input-number v-model="watermarkImageY" :min="0" size="small" class="w-full" />
                </div>
              </div>
              <el-button @click="applyImageWatermark" :disabled="!watermarkImageUrl" size="small">
                添加图片水印
              </el-button>
            </div>
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>

    <div class="border-t pt-4 mt-4">
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-sm font-medium text-gray-700">输出格式</h3>
        <el-radio-group v-model="outputFormat" size="small">
          <el-radio-button v-for="format in SUPPORTED_OUTPUT_FORMATS" :key="format" :value="format">
            {{ format.toUpperCase() }}
          </el-radio-button>
        </el-radio-group>
      </div>

      <div>
        <div class="flex items-center justify-between mb-2">
          <h3 class="text-sm font-medium text-gray-700">处理管道 ({{ operations.length }} 个操作)</h3>
          <el-button v-if="operations.length > 0" @click="clearOperations" type="danger" size="small" text>
            清除全部
          </el-button>
        </div>
        <div v-if="operations.length === 0" class="text-gray-400 text-sm py-2">
          暂无操作，请添加图片处理操作
        </div>
        <div v-else class="space-y-1 max-h-48 overflow-y-auto">
          <div
            v-for="(op, index) in operations"
            :key="index"
            class="flex items-center justify-between bg-gray-50 px-3 py-2 rounded text-sm"
          >
            <span class="flex-1 truncate">{{ getOperationLabel(op) }}</span>
            <el-button type="danger" size="small" text @click="removeOperation(index)">
              删除
            </el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { 
  DEFAULT_OUTPUT_FORMAT,
  EFFECTS_OPERATIONS, 
  PRESET_FILTERS, 
  SAMPLING_FILTERS,
  SUPPORTED_OUTPUT_FORMATS, 
  type ImageOperation, 
  type OutputFormat, 
  type OperationOption 
} from '~/types/image'

const { operations, addOperation, removeOperation, clearOperations } = useImageProcessor()

const outputFormat = defineModel<OutputFormat>('outputFormat', { default: DEFAULT_OUTPUT_FORMAT })

const activeTab = ref('basic')

const resizeWidth = ref<number | undefined>()
const resizeHeight = ref<number | undefined>()
const resizeSampling = ref(2)

const rotateAngle = ref(0)

const cropX = ref(0)
const cropY = ref(0)
const cropWidth = ref<number | undefined>()
const cropHeight = ref<number | undefined>()

const adjustBrightness = ref(0)
const adjustContrast = ref(100)
const adjustSaturation = ref(100)
const adjustHue = ref(0)

const watermarkText = ref('')
const watermarkX = ref(20)
const watermarkY = ref(20)

const watermarkImageUrl = ref('')
const watermarkImageX = ref(20)
const watermarkImageY = ref(20)

const isOperationActive = (op: OperationOption): boolean => {
  return operations.value.some(existing => {
    if (existing.type !== op.type) return false
    if (op.type === 'filter' && op.params?.name) {
      return existing.params?.name === op.params.name
    }
    return JSON.stringify(existing.params) === JSON.stringify(op.params)
  })
}

const applyEffect = (effect: OperationOption) => {
  const existingIndex = operations.value.findIndex(existing => {
    if (existing.type !== effect.type) return false
    if (effect.type === 'filter' && effect.params?.name) {
      return existing.params?.name === effect.params.name
    }
    return JSON.stringify(existing.params) === JSON.stringify(effect.params)
  })
  
  if (existingIndex > -1) {
    removeOperation(existingIndex)
  } else {
    addOperation({
      type: effect.type,
      params: effect.params ? { ...effect.params } : undefined,
    })
  }
}

const applyResize = () => {
  const params: Record<string, any> = {}
  if (resizeWidth.value) params.width = resizeWidth.value
  if (resizeHeight.value) params.height = resizeHeight.value
  params.sampling = resizeSampling.value
  
  addOperation({ type: 'resize', params })
}

const applyRotate = () => {
  if (rotateAngle.value) {
    addOperation({ type: 'rotate', params: { angle: rotateAngle.value } })
  }
}

const applyCrop = () => {
  if (cropWidth.value && cropHeight.value) {
    addOperation({ 
      type: 'crop', 
      params: { 
        x: cropX.value, 
        y: cropY.value, 
        width: cropWidth.value, 
        height: cropHeight.value 
      } 
    })
  }
}

const applyFlipH = () => {
  addOperation({ type: 'fliph' })
}

const applyFlipV = () => {
  addOperation({ type: 'flipv' })
}

const applyBrightness = () => {
  if (adjustBrightness.value === 0) return
  
  const existingIndex = operations.value.findIndex(op => op.type === 'brightness')
  if (existingIndex > -1) {
    operations.value[existingIndex].params = { value: adjustBrightness.value }
  } else {
    addOperation({ type: 'brightness', params: { value: adjustBrightness.value } })
  }
}

const applyContrast = () => {
  const value = adjustContrast.value / 100
  if (value === 1.0) return
  
  const existingIndex = operations.value.findIndex(op => op.type === 'contrast')
  if (existingIndex > -1) {
    operations.value[existingIndex].params = { value }
  } else {
    addOperation({ type: 'contrast', params: { value } })
  }
}

const applySaturation = () => {
  const value = adjustSaturation.value / 100
  if (value === 1.0) return
  
  const existingIndex = operations.value.findIndex(op => op.type === 'saturation')
  if (existingIndex > -1) {
    operations.value[existingIndex].params = { value }
  } else {
    addOperation({ type: 'saturation', params: { value } })
  }
}

const applyHueRotate = () => {
  if (adjustHue.value === 0) return
  
  const existingIndex = operations.value.findIndex(op => op.type === 'hue_rotate')
  if (existingIndex > -1) {
    operations.value[existingIndex].params = { value: adjustHue.value }
  } else {
    addOperation({ type: 'hue_rotate', params: { value: adjustHue.value } })
  }
}

const applyTextWatermark = () => {
  if (!watermarkText.value) return
  addOperation({ 
    type: 'draw_text', 
    params: { 
      text: watermarkText.value, 
      x: watermarkX.value, 
      y: watermarkY.value 
    } 
  })
  watermarkText.value = ''
}

const applyImageWatermark = () => {
  if (!watermarkImageUrl.value) return
  addOperation({ 
    type: 'watermark', 
    params: { 
      url: watermarkImageUrl.value, 
      x: watermarkImageX.value, 
      y: watermarkImageY.value 
    } 
  })
  watermarkImageUrl.value = ''
}

const formatContrast = (val: number) => (val / 100).toFixed(2)
const formatSaturation = (val: number) => (val / 100).toFixed(2)

const getOperationLabel = (op: ImageOperation): string => {
  const effect = [...EFFECTS_OPERATIONS, ...PRESET_FILTERS].find(e => {
    if (op.type === 'filter') {
      return e.type === 'filter' && e.params?.name === op.params?.name
    }
    return e.type === op.type
  })
  
  if (effect) return effect.label
  
  switch (op.type) {
    case 'resize':
      return `缩放 ${op.params?.width || 'auto'}×${op.params?.height || 'auto'}`
    case 'rotate':
      return `旋转 ${op.params?.angle}°`
    case 'crop':
      return `剪裁 ${op.params?.width}×${op.params?.height} (${op.params?.x}, ${op.params?.y})`
    case 'fliph':
      return '水平翻转'
    case 'flipv':
      return '垂直翻转'
    case 'brightness':
      return `亮度 ${op.params?.value > 0 ? '+' : ''}${op.params?.value}`
    case 'contrast':
      return `对比度 ${op.params?.value}`
    case 'saturation':
      return `饱和度 ${op.params?.value}`
    case 'hue_rotate':
      return `色相 ${op.params?.value}°`
    case 'draw_text':
      return `文字水印 "${op.params?.text}"`
    case 'watermark':
      return '图片水印'
    default:
      return op.type
  }
}
</script>