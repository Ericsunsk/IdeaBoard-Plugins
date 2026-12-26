import { definePluginUI } from '@ideaboard/sdk'
import { currentImage, photoActions } from './image.js'

export default definePluginUI((input) => {
  const image = currentImage(input)
  return {
    title: 'Image',
    ranges: [
      { parameter: 'output-count', label: 'Images', min: 1, max: 4, step: 1 },
      ...(image ? [
        { parameter: 'variation-strength', label: 'Variation strength', min: 0, max: 100, step: 1 },
        { parameter: 'upscale-scale', label: 'Upscale factor', min: 1, max: 4, step: 0.1 },
      ] : []),
    ],
    modelActions: [
      { id: 'generation', label: 'Generate' },
      ...(image ? photoActions : []),
    ],
    ...(image ? {
      mediaEditor: {
        assetId: image.assetId,
        outputPort: 'image',
        tools: ['crop', 'retouch', 'mask', 'compare', 'outpaint'],
      },
    } : {}),
  }
})
