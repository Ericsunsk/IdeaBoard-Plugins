import { definePlugin } from '@ideaboard/sdk'
import { computeFusionBlendWeights } from './blend'

export default definePlugin(({ inputs, parameters }) => {
  const references = inputs.references ?? []
  const prompt = String(parameters.prompt).trim() || String(inputs.prompt?.[0] ?? '').trim()
  const weights = computeFusionBlendWeights(
    references.length,
    { x: parameters['blend-x'], y: parameters['blend-y'] },
    Number(parameters['blend-width']),
  )

  return {
    'model-service': ['fusion'],
    'model-prompt': [prompt ? '[fusion] ' + prompt : '[fusion]'],
    'model-quantity': [Number(parameters.quantity)],
    'model-resolution': [String(parameters.resolution)],
    'model-aspect-ratio': [String(parameters['aspect-ratio'])],
    'model-assets': references,
    'model-input-weights': weights,
    'model-images': [],
  }
})
