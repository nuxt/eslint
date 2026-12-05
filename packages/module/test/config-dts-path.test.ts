import { describe, expect, it } from 'vitest'
import { getConfigDtsPath } from '../src/modules/config/utils'

describe('getConfigDtsPath', () => {
  it('maps the config file extension to a matching declaration file', () => {
    expect(getConfigDtsPath('/project/.nuxt/eslint.config.mjs')).toBe('/project/.nuxt/eslint.config.d.mts')
    expect(getConfigDtsPath('/project/eslint.nuxt.config.js')).toBe('/project/eslint.nuxt.config.d.ts')
    expect(getConfigDtsPath('/project/eslint.nuxt.config.cjs')).toBe('/project/eslint.nuxt.config.d.cts')
  })

  it('never returns the config file itself', () => {
    expect(getConfigDtsPath('/project/eslint.nuxt.config.ts')).toBeUndefined()
    expect(getConfigDtsPath('/project/eslint.nuxt.config.mts')).toBeUndefined()
  })
})
