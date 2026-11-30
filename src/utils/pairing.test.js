import { describe, expect, it } from 'vitest'
import { dishes, dishesById } from '../data/menuData'
import { suggestPairings } from './pairing'

function line(id) {
  return { dishId: id, dish: dishesById[id] }
}

describe('suggestPairings', () => {
  it('returns nothing for an empty cart', () => {
    expect(suggestPairings([])).toEqual([])
  })

  it('suggests one drink and one dessert when both are missing', () => {
    const picks = suggestPairings([line('ember-double')])

    expect(picks).toHaveLength(2)
    expect(picks.map((dish) => dish.category)).toEqual(['drinks', 'desserts'])
    expect(picks.every((dish) => Boolean(dish.pairingNote.en && dish.pairingNote.ar))).toBe(
      true,
    )
  })

  it('only suggests a dessert when the cart already has a drink', () => {
    const picks = suggestPairings([
      line('ember-double'),
      line('maple-cold-brew'),
    ])

    expect(picks).toHaveLength(1)
    expect(picks[0].category).toBe('desserts')
  })

  it('only suggests a drink when the cart already has a dessert', () => {
    const picks = suggestPairings([line('ember-double'), line('basque-cheesecake')])

    expect(picks).toHaveLength(1)
    expect(picks[0].id).toBe('pomegranate-spritz')
  })

  it('suggests nothing once the meal is complete', () => {
    expect(
      suggestPairings([
        line('ember-double'),
        line('pomegranate-spritz'),
        line('basque-cheesecake'),
      ]),
    ).toEqual([])
  })

  it('prefers cooling picks for a spicy cart', () => {
    const [drink, dessert] = suggestPairings([line('harissa-chicken')])

    expect(drink.id).toBe('pomegranate-spritz')
    expect(dessert.id).toBe('pistachio-semifreddo')
  })

  it('respects the limit and does not mutate menu data', () => {
    const before = dishes.map((dish) => dish.id)

    expect(suggestPairings([line('ember-double')], 1)).toHaveLength(1)
    expect(suggestPairings([line('ember-double')], 0)).toEqual([])
    expect(dishes.map((dish) => dish.id)).toEqual(before)
  })

  it('skips malformed lines and dishes already in the cart', () => {
    const picks = suggestPairings([
      null,
      { dishId: 'pomegranate-spritz' },
      line('basque-cheesecake'),
    ])

    expect(picks).toHaveLength(1)
    expect(picks[0].id).toBe('maple-cold-brew')
  })
})
