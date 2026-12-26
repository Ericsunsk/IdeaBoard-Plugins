import type { MediaInput, PluginInput } from '@ideaboard/sdk'

export const photoActions = [
  { id: 'cutout', label: 'Remove background' },
  { id: 'render', label: 'Render' },
  { id: 'variations', label: 'Variations' },
  { id: 'upscale', label: 'Upscale' },
] as const

export function currentImage({ inputs, savedMedia }: PluginInput): MediaInput | undefined {
  const input = savedMedia?.image?.at(-1) ?? savedMedia?.['model-images']?.at(-1) ?? inputs.photo?.[0] ?? inputs.reference?.[0]
  return input != null && typeof input === 'object' ? input : undefined
}
