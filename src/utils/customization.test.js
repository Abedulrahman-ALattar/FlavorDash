import { describe, expect, it } from 'vitest'
import { dishesById } from '../data/menuData'
import {
  lineIdFor,
  normalizeOptions,
  optionDelta,
  unitPriceFor,
} from './customization'

describe('customization', () => {
  it('normalizes unknown sizes and duplicate extras', () => {
    expect(
      normalizeOptions({ size: 'huge', extras: ['avocado', 'avocado', 'unknown'] }),
    ).toEqual({ size: 'regular', extras: ['avocado'] })
  })

  it('keeps legacy line ids for default options', () => {
    expect(lineIdFor('ember-double', 'No onions')).toBe(
      'ember-double::no onions',
    )
    expect(lineIdFor('ember-double', '', { size: 'regular', extras: [] })).toBe(
      'ember-double',
    )
  })

  it('includes customizations in line ids', () => {
    expect(
      lineIdFor('ember-double', 'No onions', {
        size: 'large',
        extras: ['avocado', 'extra-cheese'],
      }),
    ).toBe('ember-double::large--avocado+extra-cheese::no onions')
  })

  it('adds size and extras to the unit price', () => {
    expect(optionDelta({ size: 'large', extras: ['avocado', 'extra-sauce'] })).toBe(
      5.75,
    )
    expect(
      unitPriceFor(dishesById['ember-double'], {
        size: 'large',
        extras: ['avocado'],
      }),
    ).toBe(21.5)
  })
})
