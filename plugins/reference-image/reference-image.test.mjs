import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { admitPluginPackage } from '@ideaboard/sdk/package'
import { executePluginProgram } from '@ideaboard/sdk/sandbox'

test('Reference Image publishes the uploaded asset and clears the output when no image remains', async () => {
  const artifact = await readFile(new URL('./reference-image.plugin.json', import.meta.url))
  const plugin = await admitPluginPackage(Uint8Array.from(artifact), {
    hostVersion: '1.0.0',
    capabilities: [],
  })
  const image = { assetId: 'fixture-image', label: 'Product' }
  assert.deepEqual(await executePluginProgram(plugin, { inputs: { photo: [image] }, parameters: {} }), {
    image: [image],
  })
  assert.deepEqual(await executePluginProgram(plugin, { inputs: { photo: [] }, parameters: {} }), {
    image: [],
  })
})
