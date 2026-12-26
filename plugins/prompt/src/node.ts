import { definePlugin } from '@ideaboard/sdk'

export default definePlugin(({ inputs, parameters }) => ({
  'model-service': ['generation'],
  'model-prompt': [String(parameters.prompt)],
  'model-quantity': [Number(parameters.quantity)],
  'model-resolution': [String(parameters.resolution)],
  'model-aspect-ratio': [String(parameters["aspect-ratio"])],
  'model-assets': inputs.references ?? [],
  'model-images': [],
  prompt: [String(parameters.prompt)],
}))
