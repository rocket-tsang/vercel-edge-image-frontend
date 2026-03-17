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

  const buildPipelineUrl = (imageUrl: string, ops: ImageOperation[], outputFormat: string): string => {
    let resultUrl = `${API_BASE_URL}/?url=${encodeURIComponent(imageUrl)}`
    
    const actions: string[] = []
    
    ops.forEach(op => {
      const params = Object.values(op.params || {}).join(',')
      if (params) {
        actions.push(`${op.type}!${params}`)
      } else {
        actions.push(op.type)
      }
    })
    
    if (actions.length > 0) {
      resultUrl += `&action=${encodeURIComponent(actions.join(','))}`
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
      let imageUrl = options.url

      if (!imageUrl && options.file) {
        const formData = new FormData()
        formData.append('file', options.file)
        
        const uploadResponse = await fetch(`${API_BASE_URL}/upload`, {
          method: 'POST',
          body: formData,
        })

        if (!uploadResponse.ok) {
          throw new Error('图片上传失败')
        }

        const uploadResult = await uploadResponse.json()
        imageUrl = uploadResult.url
      }

      if (!imageUrl) {
        throw new Error('请提供图片URL或上传图片文件')
      }

      const resultUrl = buildPipelineUrl(imageUrl, options.operations, options.outputFormat)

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