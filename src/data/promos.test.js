import { describe, expect, it } from 'vitest'
import { findPromo } from './promos'

describe('findPromo', () => {
  it('matches codes case-insensitively and trims whitespace', () => {
    expect(findPromo(' dash10 ')).toMatchObject({
      code: 'DASH10',
      type: 'percent',
      value: 10,
    })
    expect(findPromo('freeship')).toMatchObject({
      code: 'FREESHIP',
      type: 'shipping',
    })
    expect(findPromo('welcome20')).toMatchObject({
      code: 'WELCOME20',
      type: 'percent',
      value: 20,
    })
  })

  it('returns null for unknown or empty codes', () => {
    expect(findPromo('NOPE')).toBeNull()
    expect(findPromo('')).toBeNull()
    expect(findPromo(null)).toBeNull()
  })
})
