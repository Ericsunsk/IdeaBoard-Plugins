import { definePlugin, type PluginOutput } from '@ideaboard/sdk'
import { currentImage, photoActions } from './image.js'

export default definePlugin((input): PluginOutput => {
  const { action, parameters } = input
  const media = currentImage(input)
  const image = media ? [media] : []
  if (action === undefined) return { image }

  const service = action === 'generation' || action === 'inpaint' || action === 'outpaint'
    ? action
    : photoActions.find(({ id }) => id === action)?.id
  if (!service || (service !== 'generation' && !media)) throw new Error('No image for operation')

  const quantity = parameters['output-count']
  const resolution = parameters['output-resolution']
  const prompt = parameters.prompt
  const strength = service === 'variations'
    ? parameters['variation-strength']
    : service === 'upscale'
      ? parameters['upscale-scale']
      : undefined
  return {
    image,
    'model-service': [service],
    'model-assets': image,
    'model-prompt': [typeof prompt === 'string' ? prompt : ''],
    'model-quantity': [typeof quantity === 'number' ? quantity : 1],
    'model-resolution': [typeof resolution === 'string' ? resolution : '1k'],
    ...(typeof strength === 'number' ? { 'model-strength': [strength] } : {}),
  }
})
