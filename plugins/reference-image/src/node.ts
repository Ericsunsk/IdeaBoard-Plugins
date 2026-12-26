import { definePlugin } from '@ideaboard/sdk'

export default definePlugin(({ inputs }) => ({ image: inputs.photo ?? [] }))
