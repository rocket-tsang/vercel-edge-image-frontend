export type ImageFormat = 'jpeg' | 'png' | 'webp' | 'bmp' | 'ico' | 'tiff'

export type OutputFormat = 'jpeg' | 'png' | 'webp'

export interface ImageOperation {
  type: string
  params: Record<string, any>
}

export interface ProcessOptions {
  url?: string
  file?: File
  operations: ImageOperation[]
  outputFormat: OutputFormat
  quality?: number
}

export interface ProcessResult {
  success: boolean
  url?: string
  error?: string
}

export interface FilterOperation {
  label: string
  type: string
  params?: Record<string, any>
  icon?: string
}

export const SUPPORTED_INPUT_FORMATS: ImageFormat[] = ['png', 'jpeg', 'bmp', 'ico', 'tiff']

export const SUPPORTED_OUTPUT_FORMATS: OutputFormat[] = ['jpeg', 'png', 'webp']

export const DEFAULT_OUTPUT_FORMAT: OutputFormat = 'webp'

export const FILTER_OPERATIONS: FilterOperation[] = [
  { label: '灰度', type: 'grayscale', icon: 'Picture' },
  { label: '反色', type: 'invert', icon: 'RefreshRight' },
  { label: '模糊', type: 'blur', params: { radius: 10 }, icon: 'View' },
  { label: '锐化', type: 'sharpen', icon: 'Aim' },
  { label: '浮雕', type: 'emboss', icon: 'Postcard' },
  { label: '复古', type: 'sepia', icon: 'Camera' },
]

export const ADJUST_OPERATIONS: FilterOperation[] = [
  { label: '亮度', type: 'brightness', params: { value: 0 }, icon: 'Sunny' },
  { label: '对比度', type: 'contrast', params: { value: 0 }, icon: 'Sunrise' },
  { label: '饱和度', type: 'saturation', params: { value: 0 }, icon: 'PieChart' },
  { label: '色相', type: 'hue', params: { value: 0 }, icon: 'MagicStick' },
]