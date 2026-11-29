import { describe, expect, it } from 'vitest'
import { isValidPhone } from './validation'

describe('isValidPhone', () => {
  it('accepts common local and international formats', () => {
    expect(isValidPhone('5550142210')).toBe(true)
    expect(isValidPhone('+1 555 014 2210')).toBe(true)
    expect(isValidPhone('(555) 014-2210')).toBe(true)
  })

  it('rejects empty, malformed, and out-of-range numbers', () => {
    expect(isValidPhone('')).toBe(false)
    expect(isValidPhone('call me')).toBe(false)
    expect(isValidPhone('12345')).toBe(false)
    expect(isValidPhone('+1 555 014 2210 ext 9')).toBe(false)
    expect(isValidPhone('1234567890123456')).toBe(false)
  })
})
