export type ImageFormat = 'jpeg' | 'png' | 'webp' | 'bmp' | 'ico' | 'tiff'

export type OutputFormat = 'jpeg' | 'png' | 'webp'

export interface ImageOperation {
  type: string
  params?: Record<string, any>
}

export interface ProcessOptions {
  url: string
  operations: ImageOperation[]
  outputFormat: OutputFormat
}

export interface ProcessResult {
  success: boolean
  url?: string
  error?: string
}

export interface OperationOption {
  label: string
  type: string
  params?: Record<string, any>
  icon?: string
  category?: string
}

export const SUPPORTED_INPUT_FORMATS: ImageFormat[] = ['png', 'jpeg', 'bmp', 'ico', 'tiff']

export const SUPPORTED_OUTPUT_FORMATS: OutputFormat[] = ['webp', 'jpeg', 'png']

export const DEFAULT_OUTPUT_FORMAT: OutputFormat = 'webp'

export const EFFECTS_OPERATIONS: OperationOption[] = [
  { label: '灰度', type: 'filter', params: { name: 'grayscale' }, icon: 'Picture' },
  { label: '反色', type: 'invert', icon: 'RefreshRight' },
  { label: '模糊', type: 'blur', params: { radius: 10 }, icon: 'View' },
  { label: '锐化', type: 'sharpen', icon: 'Aim' },
  { label: '浮雕', type: 'emboss', icon: 'Postcard' },
  { label: '边缘检测', type: 'edge_detection', icon: 'Grid' },
  { label: '复古', type: 'filter', params: { name: 'sepia' }, icon: 'Camera' },
]

export const ADJUST_OPERATIONS: OperationOption[] = [
  { label: '亮度', type: 'brightness', params: { value: 0 }, icon: 'Sunny' },
  { label: '对比度', type: 'contrast', params: { value: 1.0 }, icon: 'Sunrise' },
  { label: '饱和度', type: 'saturation', params: { value: 1.0 }, icon: 'PieChart' },
  { label: '色相', type: 'hue_rotate', params: { value: 0 }, icon: 'MagicStick' },
]

export const TRANSFORM_OPERATIONS: OperationOption[] = [
  { label: '水平翻转', type: 'fliph', icon: 'Back' },
  { label: '垂直翻转', type: 'flipv', icon: 'Bottom' },
]

export const PRESET_FILTERS: OperationOption[] = [
  { label: '黑曜石', type: 'filter', params: { name: 'obsidian' } },
  { label: '时光', type: 'filter', params: { name: 'chrono' } },
  { label: '金色', type: 'filter', params: { name: 'golden' } },
  { label: '液态', type: 'filter', params: { name: 'liquid' } },
  { label: '香水', type: 'filter', params: { name: 'perfume' } },
  { label: '玫瑰金', type: 'filter', params: { name: 'rosegold' } },
  { label: '锈蚀', type: 'filter', params: { name: 'rust' } },
  { label: '冷色调', type: 'filter', params: { name: 'cool' } },
  { label: '暖色调', type: 'filter', params: { name: 'warm' } },
  { label: '戏剧', type: 'filter', params: { name: 'drama' } },
  { label: '火焰', type: 'filter', params: { name: 'fire' } },
  { label: '天空', type: 'filter', params: { name: 'sky' } },
  { label: '海洋', type: 'filter', params: { name: 'ocean' } },
  { label: '岛屿', type: 'filter', params: { name: 'islands' } },
  { label: '粉彩粉', type: 'filter', params: { name: 'pastel_pink' } },
  { label: '粉彩绿', type: 'filter', params: { name: 'pastel_green' } },
  { label: '粉彩蓝', type: 'filter', params: { name: 'pastel_blue' } },
  { label: '粉彩黄', type: 'filter', params: { name: 'pastel_yellow' } },
  { label: '粉彩紫', type: 'filter', params: { name: 'pastel_purple' } },
]

export const SAMPLING_FILTERS = [
  { label: 'Triangle (默认)', value: 2 },
  { label: 'Nearest', value: 1 },
  { label: 'CatmullRom', value: 3 },
  { label: 'Gaussian', value: 4 },
  { label: 'Lanczos3', value: 5 },
]