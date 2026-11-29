import { describe, expect, it } from 'vitest'
import { translations } from './translations'

function leafPaths(value, prefix = '') {
  return Object.entries(value).flatMap(([key, child]) => {
    const path = prefix ? `${prefix}.${key}` : key
    if (child && typeof child === 'object' && !Array.isArray(child)) {
      return leafPaths(child, path)
    }
    return [path]
  })
}

function resolve(value, path) {
  return path.split('.').reduce((current, key) => current[key], value)
}

function placeholders(value) {
  return [...String(value).matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort()
}

describe('translations', () => {
  it('keeps English and Arabic key sets identical', () => {
    const english = leafPaths(translations.en).sort()
    const arabic = leafPaths(translations.ar).sort()
    expect(arabic).toEqual(english)
  })

  it('keeps interpolation placeholders in sync', () => {
    for (const path of leafPaths(translations.en)) {
      const english = resolve(translations.en, path)
      const arabic = resolve(translations.ar, path)
      expect(String(english).trim()).not.toBe('')
      expect(String(arabic).trim()).not.toBe('')
      expect(placeholders(arabic)).toEqual(placeholders(english))
    }
  })
})
