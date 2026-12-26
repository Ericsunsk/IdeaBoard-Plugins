import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { admitPluginPackage } from '@ideaboard/sdk/package'
import { executePluginProgram } from '@ideaboard/sdk/sandbox'

test('Prompt requests generation using saved settings and reference order', async () => {
  const artifact = await readFile(new URL('./prompt.plugin.json', import.meta.url))
  const plugin = await admitPluginPackage(Uint8Array.from(artifact), {
    hostVersion: '1.0.0',
    capabilities: ['image-generation'],
  })
  const references = [{ assetId: 'reference-2', label: 'First' }, { assetId: 'reference-1', label: 'Second' }]
  const output = await executePluginProgram(plugin, {
    inputs: { references },
    parameters: { prompt: 'A lighthouse on the coast', quantity: 2, resolution: '2k', "aspect-ratio": '3:2' },
  })
  assert.deepEqual(output, {
    'model-service': ['generation'],
    'model-prompt': ['A lighthouse on the coast'],
    'model-quantity': [2],
    'model-resolution': ['2k'],
    'model-aspect-ratio': ['3:2'],
    'model-assets': references,
    'model-images': [],
    prompt: ['A lighthouse on the coast'],
  })
})
