import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { admitPluginPackage } from '@ideaboard/sdk/package'
import { executePluginProgram, renderPluginUI } from '@ideaboard/sdk/sandbox'

const artifact = new Uint8Array(await readFile(new URL('./image.plugin.json', import.meta.url)))
const capabilities = [
  'media-edit',
  'image-generation',
  'image-inpaint',
  'image-cutout',
  'image-render',
  'image-variations',
  'image-upscale',
  'image-outpaint',
]
const pkg = await admitPluginPackage(artifact, { hostVersion: '0.0.1', capabilities })
const original = { assetId: 'asset_photo', label: 'Uploaded image' }
const result = { assetId: 'asset_result', label: 'Result' }
const input = {
  inputs: { photo: [original] },
  parameters: {},
  savedMedia: { 'model-images': [result] },
}

test('Image displays the saved result and offers local editing without proposing a paid call', async () => {
  const editor = await renderPluginUI(pkg, input)
  assert.deepEqual(editor.mediaEditor, {
    assetId: 'asset_result',
    outputPort: 'image',
    tools: ['crop', 'retouch', 'mask', 'compare', 'outpaint'],
  })
  assert.deepEqual((await executePluginProgram(pkg, input)).image, [result])
  assert.deepEqual((await executePluginProgram(pkg, input))['model-service'], [])
})

test('the selected workflow proposes only the chosen service with the current asset', async () => {
  const editor = await renderPluginUI(pkg, input)
  assert.ok(editor.modelActions.some(({ id }) => id === 'variations'))
  const proposal = await executePluginProgram(pkg, {
    ...input,
    action: 'variations',
    parameters: { 'output-count': 2, 'output-resolution': '2k', 'variation-strength': 65 },
  })
  assert.deepEqual(proposal['model-service'], ['variations'])
  assert.deepEqual(proposal['model-assets'], [result])
  assert.deepEqual(proposal['model-strength'], [65])
  assert.deepEqual(proposal['model-quantity'], [2])
  assert.deepEqual(proposal['model-resolution'], ['2k'])
})

test('a blank Image can start generation and rejects media tools until it has a photo', async () => {
  const blank = { inputs: {}, parameters: { prompt: 'New image' } }
  const editor = await renderPluginUI(pkg, blank)
  assert.equal(editor.mediaEditor, undefined)
  assert.deepEqual(editor.modelActions.map(({ id }) => id), ['generation'])
  const proposal = await executePluginProgram(pkg, { ...blank, action: 'generation' })
  assert.deepEqual(proposal['model-prompt'], ['New image'])
  assert.deepEqual(proposal['model-assets'], [])
  await assert.rejects(executePluginProgram(pkg, { ...blank, action: 'variations' }), /sandbox/)
})
