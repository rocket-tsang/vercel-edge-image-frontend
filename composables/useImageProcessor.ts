import type { ProcessOptions, ProcessResult, ImageOperation } from '~/types/image'

const API_BASE_URL = 'https://img.gzsoon.com'

export const useImageProcessor = () => {
  const operations = useState<ImageOperation[]>('image-operations', () => [])
  const isProcessing = useState('is-processing', () => false)
  const error = useState<string | null>('process-error', () => null)

  const addOperation = (operation: ImageOperation) => {
    operations.value.push(operation)
  }

  const removeOperation = (index: number) => {
    operations.value.splice(index, 1)
  }

  const clearOperations = () => {
    operations.value = []
  }

  const buildActionString = (op: ImageOperation): string => {
    if (!op.params || Object.keys(op.params).length === 0) {
      return op.type
    }

    if (op.type === 'filter' && op.params.name) {
      return `filter!${op.params.name}`
    }

    const paramsList: any[] = []
    
    switch (op.type) {
      case 'resize':
        if (op.params.width) paramsList.push(op.params.width)
        if (op.params.height) paramsList.push(op.params.height)
        if (op.params.sampling) paramsList.push(op.params.sampling)
        break
      case 'crop':
        paramsList.push(op.params.x, op.params.y, op.params.width, op.params.height)
        break
      case 'watermark':
        paramsList.push(op.params.url, op.params.x, op.params.y)
        break
      case 'draw_text':
        paramsList.push(op.params.text, op.params.x, op.params.y)
        break
      case 'blur':
        paramsList.push(op.params.radius)
        break
      case 'rotate':
        paramsList.push(op.params.angle)
        break
      case 'brightness':
      case 'contrast':
      case 'saturation':
        paramsList.push(op.params.value)
        break
      case 'hue_rotate':
        paramsList.push(op.params.value)
        break
      default:
        Object.values(op.params).forEach(v => paramsList.push(v))
    }

    return paramsList.length > 0 ? `${op.type}!${paramsList.join(',')}` : op.type
  }

  const buildPipelineUrl = (imageUrl: string, ops: ImageOperation[], outputFormat: string): string => {
    let resultUrl = `${API_BASE_URL}/?url=${encodeURIComponent(imageUrl)}`
    
    if (ops.length > 0) {
      const actions = ops.map(buildActionString)
      resultUrl += `&action=${encodeURIComponent(actions.join('|'))}`
    }
    
    if (outputFormat && outputFormat !== 'webp') {
      resultUrl += `&format=${outputFormat}`
    }
    
    return resultUrl
  }

  const processImage = async (options: ProcessOptions): Promise<ProcessResult> => {
    isProcessing.value = true
    error.value = null

    try {
      if (!options.url) {
        throw new Error('请提供图片URL')
      }

      const resultUrl = buildPipelineUrl(options.url, options.operations, options.outputFormat)

      return {
        success: true,
        url: resultUrl,
      }
    } catch (e: any) {
      error.value = e.message || '处理失败'
      return {
        success: false,
        error: error.value,
      }
    } finally {
      isProcessing.value = false
    }
  }

  return {
    operations,
    isProcessing,
    error,
    addOperation,
    removeOperation,
    clearOperations,
    processImage,
    buildPipelineUrl,
  }
}