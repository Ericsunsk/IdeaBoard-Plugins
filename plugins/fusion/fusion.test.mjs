import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { admitPluginPackage } from '@ideaboard/sdk/package'
import { executePluginProgram } from '@ideaboard/sdk/sandbox'

const settings = {
  prompt: '',
  quantity: 2,
  resolution: '2k',
  'aspect-ratio': '3:2',
  'blend-x': 0.5,
  'blend-y': 0.5,
  'blend-width': 286,
}
const assets = ['asset_first', 'asset_second', 'asset_third', 'asset_fourth'].map((assetId) => ({
  assetId,
  label: 'Reference image',
}))

async function admit() {
  const artifact = await readFile(new URL('./fusion.plugin.json', import.meta.url))
  return admitPluginPackage(Uint8Array.from(artifact), {
    hostVersion: '1.0.0',
    capabilities: ['image-fusion'],
  })
}

test('Fusion applies blend, selected settings and linked prompt to the ordered inputs', async () => {
  const plugin = await admit()
  const references = [assets[2], assets[0]]
  const output = await executePluginProgram(plugin, {
    inputs: { references, prompt: ['A coastal scene'] },
    parameters: settings,
  })
  assert.deepEqual(output, {
    'model-service': ['fusion'],
    'model-prompt': ['[fusion] A coastal scene'],
    'model-quantity': [2],
    'model-resolution': ['2k'],
    'model-aspect-ratio': ['3:2'],
    'model-assets': references,
    'model-input-weights': [0.5, 0.5],
    'model-images': [],
  })
})

test('Fusion gives the first visual slot full weight at its corner', async () => {
  const plugin = await admit()
  const output = await executePluginProgram(plugin, {
    inputs: { references: assets, prompt: ['Linked text'] },
    parameters: { ...settings, prompt: 'Own text', 'blend-x': 0, 'blend-y': 0 },
  })
  assert.deepEqual(output['model-input-weights'], [1, 0, 0, 0])
  assert.deepEqual(output['model-prompt'], ['[fusion] Own text'])
})

test('Fusion requires two to four usable images', async () => {
  const plugin = await admit()
  for (const references of [assets.slice(0, 1), [...assets, assets[0]]]) {
    await assert.rejects(executePluginProgram(plugin, {
      inputs: { references },
      parameters: settings,
    }))
  }
})
